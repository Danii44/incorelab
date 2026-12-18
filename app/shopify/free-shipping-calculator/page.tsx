import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs, FaqSchema, Schema } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { origin, pageMeta } from "@/lib/site";
import { Calculator } from "./Calculator";
import "./shipping.css";

const path = "/shopify/free-shipping-calculator";
const title = "Free shipping threshold calculator for Shopify";
const description = "Estimate the minimum order value for free shipping using your margin, delivery cost and target contribution. Try USD, GBP and AED examples without signing in.";
export const metadata = pageMeta(path, title, description, "/images/shipping-calculator.jpg");

const questions = [
  { question: "How do I calculate a free shipping threshold?", answer: "Add shipping, other flat costs and the amount you want left. Divide that total by your margin as a decimal. For a $10 cost and $20 target at a 40% margin, divide $30 by 0.40 to get $75. We round up to the next cent, penny or fils when needed." },
  { question: "Which margin should I use?", answer: "Use the subtotal after discounts and before tax. Subtract product costs and percentage fees, then divide the remainder by that subtotal. If a £50 basket costs £30 in products and percentage fees, the margin is 40%. Count each cost once." },
  { question: "What if shipping costs vary by region?", answer: "Run the calculation again for each delivery zone. With a 40% margin, an extra AED 10 in courier costs requires another AED 25 in the basket to keep the same amount. Test a heavier parcel too." },
  { question: "Does this change my Shopify store?", answer: "No. The inputs stay in your browser. This estimates contribution on one order before overhead. It does not predict demand, returns or net profit. Test the threshold at checkout with a basket just below it, one at it and one above it." },
];

export default async function ShippingPage({ searchParams }: {
  searchParams: Promise<{ utm_campaign?: string | string[] }>;
}) {
  const tag = (await searchParams).utm_campaign;
  const initial = tag === "shopify_uk_shipping" ? "uk" : tag === "shopify_uae_shipping" ? "uae" : "us";
  return (
    <Container className="freight pt-32 pb-20 sm:pt-40">
      <Breadcrumbs section="Shopify" sectionPath="/shopify" name={title} path={path} />
      <Schema data={{ "@type": "WebApplication", name: title, url: origin + path, description,
        applicationCategory: "BusinessApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        publisher: { "@id": origin + "/#organization" } }} />
      <FaqSchema items={questions} />
      <Link href="/shopify" className="studio-index">← Shopify / Store tools</Link>
      <h1 className="studio-title">Free shipping threshold <span>calculator.</span></h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">How large should a basket be to cover free delivery? Start with a sample or enter your own costs. No signup or store access needed.</p>
      <Calculator initial={initial} key={initial} />
      <section className="freight-guide">
        <div>
          <h2>Check your numbers.</h2>
          <a className="studio-link mt-5" href="https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates">Shopify’s shipping guide <ArrowUpRight size={18} /></a>
        </div>
        <div>{questions.map(({ question, answer }) => (
          <div key={question} className="mb-8">
            <h3 className="text-xl font-semibold">{question}</h3>
            <p className="mt-2 text-muted leading-relaxed">{answer}</p>
          </div>
        ))}</div>
      </section>
      <section className="freight-end">
        <h2>Can shoppers see when delivery is free?</h2>
        <p className="my-5 max-w-xl">Send your public Shopify link. We’ll check the mobile shopping flow and email three to five changes to consider.</p>
        <Link href="/shopify/review" className="studio-link">Get a free store review <ArrowUpRight size={19} /></Link>
      </section>
    </Container>
  );
}
