"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { campaign, measurePage, preferenceKey, track } from "@/lib/measurement";

const enabled = process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_VERCEL_ENV !== "preview";

function excludeQuery(event: BeforeSendEvent) {
  const url = new URL(event.url, window.location.origin);
  return { ...event, url: url.origin + url.pathname };
}

export function Measurement() {
  const path = usePathname();
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    function readChoice() {
      try {
        const previous = localStorage.getItem("incorelab_measurement");
        setChoice(localStorage.getItem(preferenceKey) || (previous === "no" ? "no" : "ask"));
      }
      catch { setChoice("no"); }
    }
    function settings() { setChoice("ask"); }
    readChoice();
    window.addEventListener("measurement-settings", settings);
    return () => window.removeEventListener("measurement-settings", settings);
  }, []);

  useEffect(() => {
    if (choice !== "yes") return;
    measurePage(path);
    const tag = campaign();
    if (tag) {
      try { sessionStorage.setItem("incorelab_campaign", tag); } catch {}
    }
    function click(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href^="https://wa.me/"]')) {
        track("whatsapp_click", path);
      }
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [choice, path]);

  function choose(value: "yes" | "no") {
    try {
      const revoke = localStorage.getItem(preferenceKey) === "yes" && value === "no";
      localStorage.setItem(preferenceKey, value);
      if (value === "no") sessionStorage.removeItem("incorelab_campaign");
      if (revoke) window.location.reload();
      setChoice(value);
    } catch { setChoice("no"); }
  }

  if (!enabled || choice === null || choice === "no") return null;
  if (choice === "yes") {
    return <Analytics beforeSend={excludeQuery} />;
  }
  return (
    <aside aria-label="Analytics preferences" className="fixed bottom-4 left-4 right-4 z-[9999] rounded-2xl border border-border bg-surface p-5 text-sm shadow-xl sm:max-w-md">
      <p>Allow Google Analytics and Vercel Analytics to measure visits and enquiry actions? Google uses cookies. <Link className="underline" href="/privacy">Privacy details</Link></p>
      <div className="mt-3 flex gap-3">
        <button className="rounded-full border border-border min-h-11 px-5" onClick={() => choose("no")}>Decline</button>
        <button className="rounded-full border border-border min-h-11 px-5" onClick={() => choose("yes")}>Allow</button>
      </div>
    </aside>
  );
}

export function MeasurementSettings() {
  return enabled ? (
    <button className="studio-link" onClick={() => window.dispatchEvent(new Event("measurement-settings"))}>Analytics settings</button>
  ) : null;
}
