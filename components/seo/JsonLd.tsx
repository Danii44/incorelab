import { contactInfo, socialLinks } from "@/data/navigation";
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
        sameAs: socialLinks.filter(link => ["Facebook", "Instagram"].includes(link.label)).map(link => link.href),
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

export function Breadcrumbs({ section, sectionPath, name, path }: {
  section: string; sectionPath: string; name: string; path: string;
}) {
  return <Schema data={{
    "@type": "BreadcrumbList",
    itemListElement: [["Incorelab", "/"], [section, sectionPath], [name, path]].map(([label, url], i) => ({
      "@type": "ListItem", position: i + 1, name: label, item: origin + url,
    })),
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
