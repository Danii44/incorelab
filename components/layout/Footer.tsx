"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useLenis } from "@/components/layout/SmoothScrollProvider";
import { socialLinks, navLinks, contactInfo } from "@/data/navigation";
import { Copy, Check, ArrowUp, ArrowUpRight, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  const { scrollTo } = useLenis();
  const [copied, setCopied] = useState(false);

  const email = contactInfo.email;
  const phone = contactInfo.phone;
  const whatsappUrl = contactInfo.whatsappUrl;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleScrollToTop = () => {
    scrollTo(0);
  };

  return (
    <footer className="relative border-t border-border bg-surface/30 pt-16 sm:pt-24 pb-10 overflow-hidden">
      <Container size="fluid">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-12 sm:pb-16">
          <div>
            <h2 className="font-display text-[clamp(2.45rem,12.4vw,9rem)] sm:text-[clamp(4.25rem,9vw,9rem)] leading-none font-semibold">
              Let&apos;s talk<span className="text-ink-accent">.</span>
            </h2>
            <Link href="/work" className="mt-5 inline-flex min-h-11 items-center gap-2 text-base underline">
              See our work <ArrowUpRight size={17} />
            </Link>
          </div>
          <Button href="/contact" variant="circle" magneticStrength={0.24} className="max-sm:w-28 max-[355px]:w-24">
            <span className="flex flex-col items-center gap-1 font-display font-semibold text-lg sm:text-2xl tracking-tight normal-case leading-none">
              <ArrowUpRight className="mb-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              Start a<br />project
            </span>
          </Button>
        </div>

        {/* Middle Footer Details */}
        <div className="grid grid-cols-2 lg:grid-cols-[1.45fr_1.1fr_.65fr_.8fr] gap-8 py-12 border-b border-border">
          {/* Email & Phone with Direct Links */}
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-4">
            <span className="font-mono-custom text-xs text-muted tracking-widest uppercase font-semibold">
              Direct Contact
            </span>

            <div>
              <div className="flex items-center gap-1">
                <a href={`mailto:${email}`} className="font-display text-xl xl:text-2xl font-semibold hover:underline">{email}</a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex h-10 w-10 items-center justify-center hover:text-accent"
                  data-cursor-pointer
                  aria-label={`Copy ${email}`}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface text-muted group-hover:border-accent group-hover:text-accent transition-colors flex-shrink-0">
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-accent stroke-[2.5]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 stroke-[2]" />
                    )}
                  </span>
                </button>
              </div>
              <span role="status" className="text-sm text-ink-accent">{copied && "Email copied"}</span>
            </div>

            {/* Direct Phone & WhatsApp Link */}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 font-mono-custom text-xs text-text hover:text-accent transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-accent" />
                <span>{contactInfo.phoneFormatted}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono-custom text-xs text-accent font-semibold hover:bg-accent hover:text-[#0E0E10] transition-colors w-fit"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Studio Location & Local Time */}
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
            <span className="font-mono-custom text-xs text-muted tracking-widest uppercase font-semibold">
              Markets we serve
            </span>
            <div className="font-display text-lg font-medium text-text">
              UAE · UK · US · Worldwide
            </div>
            <p className="font-body text-sm text-muted leading-relaxed">
              We work across European, Gulf and US time zones.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col gap-3">
            <span className="font-mono-custom text-xs text-muted tracking-widest uppercase font-semibold">
              Index
            </span>
            <ul className="flex flex-col gap-2 font-mono-custom text-xs">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted hover:text-text transition-colors flex items-center gap-2"
                  >
                    <span className="text-accent">{link.number}</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li><Link href="/shopify/review">Free store review</Link></li>
              <li><Link href="/blog">Store guides</Link></li>
            </ul>
          </div>

          {/* Social Links with Direct Instagram, Facebook, WhatsApp */}
          <div className="flex flex-col gap-3">
            <span className="font-mono-custom text-xs text-muted tracking-widest uppercase font-semibold">
              Official Channels
            </span>
            <ul className="flex flex-col gap-2.5 font-mono-custom text-xs">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-accent transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3 stroke-[1.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link href="/" aria-label="Incorelab home" className="footer-signature">
          Inc<span className="signature-orb">o<Image src="/icon-512x512.png" alt="" fill sizes="16vw" /></span>relab
        </Link>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 font-mono-custom text-xs text-muted">
          <div>
            © {new Date().getFullYear()} Incorelab
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy">Privacy</Link>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="group flex items-center gap-2 text-text hover:text-accent transition-colors focus-visible:outline-none"
              data-cursor-pointer
            >
              <span>BACK TO TOP</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface group-hover:border-accent group-hover:text-accent transition-colors">
                <ArrowUp className="h-3.5 w-3.5 stroke-[2] transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
