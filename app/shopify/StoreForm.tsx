"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { contactInfo } from "@/data/navigation";
import { shopifySchema, shopifyBrief, type Intent } from "@/lib/shopify";
import { campaign, track } from "@/lib/measurement";
import { offers } from "./offers";

export function StoreForm({ intent, enabled }: { intent: Intent; enabled: boolean }) {
  const confirmation = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [call, setCall] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (reference) confirmation.current?.focus();
  }, [reference]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setError("");
    const result = shopifySchema.safeParse({
      ...Object.fromEntries(values), intent, call, store: values.get("store") ?? "",
    });
    if (!result.success) {
      const issue = result.error.issues[0];
      setError(issue.message);
      form.querySelector<HTMLElement>(`[name="${String(issue.path[0])}"]`)?.focus();
      return;
    }
    if (values.get("fax")) return;
    setBusy(true);
    setCopied(false);
    setDraft("");
    try {
      if (!enabled) {
        const brief = shopifyBrief(result.data);
        setDraft(brief);
        try {
          await navigator.clipboard.writeText(brief);
          setCopied(true);
          track("brief_copied", intent);
        } catch { setCopied(false); }
        return;
      }
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.data, campaign: campaign(), fax: values.get("fax") }),
      });
      const responseData = await response.json();
      const id = responseData.data?.referenceId;
      if (!response.ok || !responseData.success || !id) throw new Error("Unconfirmed");
      track("generate_lead", intent, id);
      if (call) track("booking_request", intent, id);
      setReference(id);
    } catch {
      setDraft(shopifyBrief(result.data));
      setError("We couldn’t confirm email delivery. You can send the same request on WhatsApp.");
    } finally { setBusy(false); }
  }

  if (reference) return (
    <div ref={confirmation} tabIndex={-1} className="shop-form" role="status">
      <Check className="text-ink-accent" />
      <h3>Request sent</h3>
      <p>Keep reference {reference}. {call ? "We’ll confirm a call time by email." : "We’ll reply by email."}</p>
    </div>
  );

  return (
    <form className="shop-form" onSubmit={submit} onChange={() => { setDraft(""); setError(""); }}>
      {!enabled && <p>Fill in your request, then copy it and send it to us on WhatsApp.</p>}
      <input type="text" name="fax" tabIndex={-1} autoComplete="off" hidden />
      <div className="shop-fields">
        <label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={120} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      {intent !== "build" && <label>Public store URL<input name="store" inputMode="url" placeholder="yourstore.com" maxLength={500} required /></label>}
      <label>{intent === "build" ? "What do you sell?" : "What should we look at? (optional)"}
        <textarea name="message" rows={3} required={intent === "build"} maxLength={1800}
          placeholder={intent === "build" ? "Products, catalogue size and budget, if known" : "A page or step you’d like us to check"} />
      </label>
      <label className="shop-check"><input type="checkbox" name="call" checked={call} onChange={event => setCall(event.target.checked)} /> Request a call</label>
      <label>{call ? "Preferred time and time zone" : "Target date (optional)"}
        <input name="timing" key={String(call)} maxLength={150} required={call} placeholder={call ? "Tuesday, 3 pm London time" : "Flexible"} />
      </label>
      <p>We use your details to reply. Don’t share passwords. <Link href="/privacy">Privacy details</Link></p>
      {error && <p role="alert">{error}</p>}
      <button className="shop-cta" disabled={busy}>
        {busy ? "Preparing…" : enabled ? offers[intent].action : "Copy request"} <ArrowUpRight size={18} />
      </button>
      {draft && <div role="status">
        <p>{copied ? "Copied. Paste your request into WhatsApp and press Send." : "Select and copy this text, then paste it into WhatsApp and press Send."}</p>
        {!copied && <textarea aria-label="Your request" readOnly rows={5} value={draft} onFocus={event => event.target.select()} />}
        <a className="studio-link" target="_blank" rel="noopener noreferrer" href={contactInfo.whatsappUrl}>Open WhatsApp ↗</a>
      </div>}
    </form>
  );
}
