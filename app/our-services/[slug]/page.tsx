import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { offerings } from "@/data/offerings";
import { servicesData } from "@/data/services";
import { pageMeta } from "@/lib/site";
import { FaqSchema, ServiceSchema, Breadcrumbs } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => offerings.map(({ slug }) => ({ slug }));

async function getOffering({ params }: Props) {
  const { slug } = await params;
  const item = offerings.find(entry => entry.slug === slug);
  const group = servicesData.find(entry => entry.id === item?.group);
  if (!item || !group) notFound();
  return { item, group, path: "/our-services/" + slug };
}

export async function generateMetadata(props: Props) {
  const { item, group, path } = await getOffering(props);
  return pageMeta(path, item.name, item.summary, group.image);
}

export default async function Offering(props: Props) {
  const { item, group, path } = await getOffering(props);
  const commerce = group.id === "ecommerce-engineering";
  const security = group.id === "cyber-security";
  const contact = security ? "/contact?service=cyber-security" : "/contact";
  return (
    <Container size="fluid" className="pt-32 pb-24 sm:pt-40">
      <ServiceSchema path={path} name={item.name} description={item.summary} />
      <Breadcrumbs section="Services" sectionPath="/services" name={item.name} path={path} />
      <FaqSchema items={item.questions} />
      <Link className="studio-index" href={`/services#${group.id}`}>← Services / {group.title}</Link>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="studio-title">{item.name}<span>.</span></h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{item.summary}</p>
          <div className="flex flex-wrap items-center gap-5 mt-8">
            <Button href={commerce ? "/shopify" : contact} variant="pill" withArrow>
              {commerce ? "Plan a Shopify store" : security ? "Request a security review" : "Discuss a project"}
            </Button>
            {commerce && <Link className="studio-link" href="/shopify/review">Free store review</Link>}
          </div>
        </div>
        <div className="relative aspect-[1.6] overflow-hidden rounded-2xl">
          <Image fill loading="eager" sizes="(min-width:1024px) 45vw, 95vw" className="object-cover" src={group.image} alt="" />
        </div>
      </div>
      <ol className="mt-16 grid gap-8 md:grid-cols-3">
        {item.steps.map(([name, text], index) => (
          <li key={name} className="border-t border-border pt-6">
            <span className="studio-index">0{index + 1} /</span>
            <h2 className="font-display text-2xl font-semibold tracking-tight">{name}</h2>
            <p className="mt-3 text-muted leading-relaxed">{text}</p>
          </li>
        ))}
      </ol>
      <section className="mt-20 border-t border-border pt-10 grid gap-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold tracking-tight">Before we start<span className="text-accent">.</span></h2>
          {item.example && <Link className="studio-link mt-6" href={"/work/" + item.example.slug}>{item.example.label} ↗</Link>}
        </div>
        <div className="space-y-8">
          {item.questions.map(({ question, answer }) => (
            <div key={question}>
              <h3 className="font-display text-xl font-semibold">{question}</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-muted">{answer}</p>
            </div>
          ))}
          <Link className="studio-link" href={contact}>{security ? "Request a security review" : "Ask about your project"} ↗</Link>
        </div>
      </section>
    </Container>
  );
}
