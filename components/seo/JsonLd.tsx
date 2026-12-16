import { contactInfo } from "@/data/navigation";
import { markets, origin } from "@/lib/site";

export function Schema({ data }: { data: object }) {
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export function JsonLd() {
  return <Schema data={{
    "@graph": [
      {
        "@type": "Organization", "@id": origin + "/#organization",
        name: "Incorelab", url: origin, logo: origin + "/logo/incorelab-logo.png",
        email: contactInfo.email, telephone: contactInfo.phone, areaServed: markets,
        contactPoint: {
          "@type": "ContactPoint", contactType: "Sales",
          email: contactInfo.email, telephone: contactInfo.phone, url: origin + "/contact",
        },
      },
      {
        "@type": "WebSite", "@id": origin + "/#website",
        url: origin, name: "Incorelab", inLanguage: "en",
        publisher: { "@id": origin + "/#organization" },
      },
    ],
  }} />;
}

export function ServiceSchema({ path, name, description }: { path: string; name: string; description: string }) {
  return <Schema data={{
    "@type": "Service", name, description, url: origin + path, areaServed: markets,
    provider: { "@id": origin + "/#organization" },
  }} />;
}

export function FaqSchema({ items }: { items: { question: string; answer: string }[] }) {
  return <Schema data={{
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }} />;
}
