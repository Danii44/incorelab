import { guides } from "@/data/guides";
import { origin } from "@/lib/site";

export const dynamic = "force-static";

function xml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const items = guides.map(({ title, slug, summary }) => {
    const url = origin + "/blog/" + slug;
    return `<item><title>${xml(title)}</title><link>${url}</link><guid>${url}</guid><description>${xml(summary)}</description></item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Incorelab store guides</title>
<link>${origin}/blog</link>
<description>Shopify and WordPress guides from Incorelab.</description>
${items.join("\n")}
</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
