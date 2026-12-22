"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useLenis } from "@/components/layout/SmoothScrollProvider";
import { ServiceMotion } from "./ServiceMotion";
import { Container } from "@/components/ui/Container";
import { servicesData, type ServiceItem } from "@/data/services";

const summaries: Record<string, [string, string]> = {
  "web-development": ["Web", "We build marketing sites and web apps in Next.js and React. Your team can update pages, publish articles and manage content from a CMS."],
  "ecommerce-engineering": ["Commerce", "We design Shopify stores around how people shop, from finding the right product to choosing a variant and checking out on a phone."],
  "mobile-development": ["Mobile", "We design, build and test iOS and Android apps. You can try the core screens on your phone before development starts."],
  "game-development-webgl": ["3D & games", "We build interactive product demos, 3D configurators and games that run in the browser."],
  "branding-ui-ux": ["Design", "We turn the way your brand looks and sounds into reusable layouts, interface components and a design system your team can use."],
  "ai-automation": ["AI", "We connect AI tools to your existing software to handle repetitive work like sorting requests and searching internal documents."],
  "growth-marketing": ["SEO", "We review how people find your site, which pages bring in leads and where visitors drop off. Then we fix the issues and measure the results."],
  "cloud-devops": ["Cloud", "We set up hosting, automated deployments and monitoring so your team can release updates and spot problems early."],
  "cyber-security": ["Security", "We check staff access, set up two-step sign-in, review software updates and test a backup without touching the live site."],
};

function SubServices({ service }: { service: ServiceItem }) {
  return (
    <ul className="subservices" aria-label={`${service.title} sub-services`}>
      {service.subServices.map((sub, i) => (
        <li className="subservice" key={sub.id}>
          <div className="subservice-label">
            <span aria-hidden="true">{service.number}.{String(i + 1).padStart(2, "0")}</span>
            {sub.badge}
          </div>
          <h4>{sub.title}</h4>
          <p>{sub.description}</p>
          <ul>
            {sub.features.map(feature => <li key={feature}>{feature}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export function ServicesSection() {
  const section = useRef<HTMLElement>(null);
  const nearby = useInView(section, { once: true, margin: "700px 0px" });
  const { scrollTo } = useLenis();
  const pendingHeading = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState<string | null>(servicesData[0].id);

  // Closing a long panel above the selected heading can move it out of view.
  useLayoutEffect(() => {
    const heading = pendingHeading.current;
    pendingHeading.current = null;
    if (!heading) return;
    const top = heading.getBoundingClientRect().top;
    if (top < 96 || top > window.innerHeight / 2) {
      scrollTo(heading, {
        immediate: top < 96 || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    }
  }, [open, scrollTo]);

  function select(id: string) {
    setActive(id);
    setOpen(id || servicesData[0].id);
  }

  return (
    <section ref={section} id="services" className="studio-section">
      <Container size="fluid">
        <div className="studio-heading">
          <div>
            <div className="studio-index"><span>02 /</span> Services</div>
            <h2 className="studio-title">What we build<span>.</span></h2>
          </div>
          <Link className="studio-link" href="/services">All services <ArrowUpRight size={18} /></Link>
        </div>
        <div role="group" aria-label="Filter services" className="service-filter">
          {["", ...servicesData.map(service => service.id)].map(id => (
            <button key={id} type="button" aria-pressed={active === id}
              onClick={event => {
                select(id);
                const chip = event.currentTarget;
                const row = chip.parentElement;
                if (row) row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
              }}>
              {id ? summaries[id][0] : "All"}
            </button>
          ))}
        </div>
        {servicesData.filter(service => !active || service.id === active).map(service => {
          const expanded = service.id === open;
          const panel = "detail-" + service.id;
          return (
            <article key={service.id} className="service-entry">
              <h3>
                <button type="button" onClick={event => {
                  pendingHeading.current = expanded ? null : event.currentTarget;
                  setOpen(expanded ? null : service.id);
                }}
                  aria-expanded={expanded} aria-controls={panel}>
                  <span className="service-index" aria-hidden="true">{service.number}</span>
                  <span className="service-name">
                    {service.title}
                    <span className="service-count">{service.subServices.length} sub-services</span>
                  </span>
                  <span className="service-thumb">
                    {nearby && !expanded && <Image src={service.image.replace("/images/", "/images/previews/")} fill alt="" sizes="168px" />}
                  </span>
                  <span className="service-toggle">{expanded ? <Minus /> : <Plus />}</span>
                </button>
              </h3>
              <div className="service-reveal" id={panel} hidden={!expanded}>
                <div className="service-detail">
                  <div className="service-image">
                    {nearby && expanded && <Image src={service.image} fill alt="" sizes="(min-width: 800px) 45vw, 100vw" />}
                    {expanded && <ServiceMotion id={service.id} />}
                  </div>
                  <div>
                    <p>{summaries[service.id][1]}</p>
                    <ul>{service.techStack.slice(0, 5).map(tech => <li key={tech}>{tech}</li>)}</ul>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                      {service.id === "ecommerce-engineering" && (
                        <Link className="studio-link text-ink-accent" href="/shopify">Shopify stores <ArrowUpRight size={18} /></Link>
                      )}
                      <Link className="studio-link" href={service.id === "cyber-security" ? "/our-services/cyber-security" : `/services#${service.id}`}>View service details <ArrowUpRight size={18} /></Link>
                    </div>
                  </div>
                </div>
                {expanded && <SubServices service={service} />}
              </div>
            </article>
          );
        })}
      </Container>
    </section>
  );
}
