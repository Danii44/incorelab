import { notFound } from "next/navigation";
import Link from "next/link";
import { guides } from "@/data/guides";
import { Breadcrumbs, Schema } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { origin, pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

async function findGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(guide => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const guide = await findGuide(props);
  const meta = pageMeta("/blog/" + guide.slug, guide.title, guide.summary, guide.image);
  return { ...meta, openGraph: { ...meta.openGraph, type: "article" as const } };
}

export default async function Guide(props: Props) {
  const guide = await findGuide(props);
  const path = "/blog/" + guide.slug;
  return (
    <article className="mx-auto max-w-3xl px-6 pt-32 pb-24 sm:pt-40">
      <Breadcrumbs section="Store guides" sectionPath="/blog" name={guide.title} path={path} />
      <Schema data={{
        "@type": "Article", headline: guide.title, description: guide.summary,
        image: origin + guide.image, mainEntityOfPage: origin + path,
        author: { "@id": origin + "/#organization" },
      }} />
      <Link href="/blog" className="studio-index">← Store guides / {guide.category}</Link>
      <h1 className="mt-8 font-display text-5xl sm:text-7xl font-semibold tracking-tight text-balance">{guide.title}</h1>
      <p className="mt-6 text-xl leading-relaxed">{guide.summary}</p>
      <p className="mt-6 studio-index">By Incorelab</p>
      {guide.sections.map(([heading, text], i) => (
        <section key={heading} className="mt-10 border-t border-border pt-6">
          <div className="studio-index mb-3"><span>0{i + 1} /</span></div>
          <h2 className="text-3xl font-semibold tracking-tight font-display">{heading}</h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">{text}</p>
        </section>
      ))}
      <div className="mt-12 flex flex-wrap items-center gap-6">
        <Button variant="pill" withArrow href={guide.href}>{guide.action}</Button>
        <Link className="studio-link" href="/shopify/free-shipping-calculator">Calculate free shipping ↗</Link>
      </div>
    </article>
  );
}
