import { MeasurementSettings } from "@/components/Measurement";
import { contactInfo } from "@/data/navigation";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/privacy", "Enquiries and privacy", "How Incorelab handles project briefs, store review requests and optional campaign measurement.");

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-36 pb-24 space-y-6 text-lg leading-relaxed">
      <h1 className="studio-title">Enquiries and privacy<span>.</span></h1>
      <h2 className="text-2xl font-semibold">Project enquiries</h2>
      <p>When you submit a form, we use your contact details and brief to answer the request, prepare an estimate or arrange a call. Our hosting and email providers process the message. An enquiry can include a campaign label that identifies the ad you followed.</p>
      <p>For store reviews, share a public link only. Leave out passwords, private preview links, customer data and payment details. The review covers the pages shoppers can see.</p>
      <h2 className="text-2xl font-semibold">WhatsApp and copied briefs</h2>
      <p>Copying a brief puts it on your clipboard. To send it, paste it into a conversation and send the message yourself. If you use WhatsApp, its own privacy terms also apply.</p>
      <h2 className="text-2xl font-semibold">Site preferences and measurement</h2>
      <p>We store your language, theme and analytics choices in your browser. If you allow analytics, Vercel Web Analytics measures page visits. We remove query strings and fragments from the page URLs we send to Vercel.</p>
      <p>On www.incorelab.com, Google Analytics uses cookies after you allow analytics. We measure page views, campaign labels, WhatsApp clicks, copied briefs, call requests and successful form submissions. Our events exclude names, email addresses, enquiry references and message text. You can change your choice below.</p>
      <MeasurementSettings />
      <h2 className="text-2xl font-semibold">Your information</h2>
      <p>For questions about a message or to request a copy, correction or deletion, email <a className="underline" href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>. Include your reference if you have one.</p>
    </article>
  );
}
