import Link from "next/link";
import { connection } from "next/server";
import { ArrowUpRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FaqSchema, ServiceSchema, Breadcrumbs } from "@/components/seo/JsonLd";
import { getSmtpConfig } from "@/lib/contact-smtp";
import { contactInfo } from "@/data/navigation";
import { pageMeta } from "@/lib/site";
import type { Intent } from "@/lib/shopify";
import { offers } from "./offers";
import { StoreDemo } from "./StoreDemo";
import { StoreForm } from "./StoreForm";
import "./shop.css";

export function storeMeta(intent: Intent) {
  const { path, title, summary } = offers[intent];
  return pageMeta(path, title, summary, "/images/service-ecommerce.webp");
}

export async function StorePage({ intent }: { intent: Intent }) {
  await connection();
  const offer = offers[intent];
  const questions = offer.questions.map(([question, answer]) => ({ question, answer }));
  const alternate = intent === "review" ? offers.redesign : offers.review;
  return (
    <Container size="fluid" className="shop-page">
      <ServiceSchema path={offer.path} name={offer.title} description={offer.summary} />
      <FaqSchema items={questions} />
      {intent !== "build" && <Breadcrumbs section="Shopify" sectionPath="/shopify" name={offer.title} path={offer.path} />}
      <section className="shop-hero">
        <div>
          <nav className="shop-nav" aria-label="Shopify services">
            {Object.values(offers).map(item => (
              <Link key={item.path} href={item.path} aria-current={item === offer ? "page" : undefined}>{item.label}</Link>
            ))}
          </nav>
          <h1>{offer.headline} <span>{offer.accent}</span></h1>
          <p>{offer.summary}</p>
          <div className="shop-actions">
            <a className="shop-cta" href="#request">{offer.action} <ArrowUpRight size={19} /></a>
            <Link href={alternate.path} className="studio-link">{intent === "review" ? "Explore redesigns" : "Free store review"}</Link>
          </div>
        </div>
        <StoreDemo showFilm={intent !== "build"} />
      </section>
      <section className="shop-part">
        <div className="studio-index"><span>01 /</span> {offer.title}</div>
        <h2>{offer.section}<span>.</span></h2>
        <div className="shop-grid">
          {offer.details.map(([title, text], i) => (
            <article key={title}>
              <div className="shop-rule" aria-hidden="true">0{i + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="shop-proof">
          <div>
            <h3>{intent === "review" ? "Example review note" : "Inside the Urban Noise demo"}</h3>
            <p>{intent === "review"
              ? "The cart shows the shoe but leaves out its size. A shopper has to go back to confirm their choice. Show the selected size beside the product name and let them edit it in the cart."
              : "We kept the size guide next to the size options. The bag repeats the selected size and shows the delivery estimate before a shopper checks out."}</p>
          </div>
          <Link className="studio-link" href="/work/urban-noise">View design demo <ArrowUpRight size={18} /></Link>
        </div>
      </section>
      <section className="shop-part shop-split" id="request">
        <div>
          <div className="studio-index"><span>02 /</span> {offer.label}</div>
          <h2>{offer.action}<span>.</span></h2>
          <p>{intent === "review" ? "We’ll use your store link for the walkthrough and your email for the findings. No account access needed." : "Tell us about your store. We’ll reply with next steps and confirm the scope before quoting."}</p>
          <p>We work with teams in the UAE, UK, US and worldwide.</p>
          <a className="studio-link" href={contactInfo.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight size={18} /></a>
        </div>
        <StoreForm enabled={Boolean(getSmtpConfig())} intent={intent} />
      </section>
      <section className="shop-part shop-split">
        <div>
          <div className="studio-index"><span>03 /</span> FAQ</div>
          <h2>Common questions<span>.</span></h2>
          <Link className="studio-link mt-6" href={intent === "build" ? "/blog/shopify-store-cost" : "/blog/shopify-redesign-checklist"}>
            {intent === "build" ? "Compare store budgets" : "Mobile redesign checklist"} <ArrowUpRight size={18} />
          </Link>
          <div><Link href="/shopify/free-shipping-calculator" className="studio-link mt-4">Free shipping calculator <ArrowUpRight size={18} /></Link></div>
        </div>
        <div>
          {questions.map(({ question, answer }, i) => (
            <details key={question} open={i === 0}>
              <summary>{question}<Plus size={19} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </Container>
  );
}
