import { connection } from "next/server";
import { getSmtpConfig } from "@/lib/contact-smtp";
import ContactPage from "./ContactPage";

import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/contact", "Contact Incorelab for a project quote",
  "Tell us about your website, Shopify store or app. Share your brief, request a quote or talk to the team on WhatsApp.");

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  await connection();
  const { service } = await searchParams;
  const initialService = typeof service === "string" ? service : undefined;
  return <ContactPage key={initialService} initialService={initialService} emailEnabled={Boolean(getSmtpConfig())} />;
}
