import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { guides } from "@/data/guides";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/blog", "Shopify and WordPress guides",
  "Plan a store budget, compare Shopify with WooCommerce and test a mobile shopping flow with guides from Incorelab.", guides[0].image);

export default function Guides() {
  return (
    <Container size="fluid" className="pt-32 pb-24 sm:pt-40">
      <div className="studio-index mb-5">Incorelab / Field notes</div>
      <h1 className="studio-title">Store guides<span>.</span></h1>
      <Link className="studio-link mt-6" href="/shopify/free-shipping-calculator">Calculate your free shipping threshold <ArrowUpRight size={18} /></Link>
      <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6">
        {guides.map(({ slug, category, title, summary, image }, i) => (
          <Link className="group" href={"/blog/" + slug} key={slug}>
            <div className="relative aspect-[1.65] overflow-hidden rounded-2xl">
              <Image src={image} alt="" fill loading={i ? "lazy" : "eager"} className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
            </div>
            <div className="studio-index my-5"><span>0{i + 1} /</span> {category}</div>
            <h2 className="flex justify-between gap-4 text-2xl font-semibold tracking-tight font-display">{title}<ArrowUpRight className="shrink-0" /></h2>
            <p className="mt-3 text-muted leading-relaxed">{summary}</p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
