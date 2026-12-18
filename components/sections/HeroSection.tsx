"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Pause, Play } from "lucide-react";
import { useLenis } from "@/components/layout/SmoothScrollProvider";
import { HeroWebGL } from "@/components/ui/HeroWebGL";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./hero-reel.css";
const projects = [
  ["urban-noise", "Urban Noise"],
  ["forma-studio", "Forma Studio"],
  ["sungrid", "SunGrid"],
  ["lumiere-skin-studio", "Lumière Skin Studio"],
  ["octo-smm", "Octo SMM"],
  ["oak-and-grain", "Oak & Grain"],
  ["serenelle", "Serenelle"],
  ["aqua-resort", "Aqua Resort"],
];

const covers = projects.map(([slug]) => `/images/previews/${slug}.webp`);

export function HeroSection() {
  const { scrollTo } = useLenis();
  const [position, setPosition] = useState(0);
  const index = ((position % projects.length) + projects.length) % projects.length;
  const [slug, name] = projects[index];
  const href = `/work/${slug}`;
  const touch = useRef<number | null>(null);
  const swiped = useRef(false);

  const gallery = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const playing = inView && !paused && !reduceMotion;

  useEffect(() => {
    const region = gallery.current;
    if (!region) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: .5 },
    );
    observer.observe(region);
    return () => observer.disconnect();
  }, []);

  function step(delta: number) {
    setPaused(true);
    setPosition(current => current + delta);
  }

  return (
    <section className="reel-hero" aria-labelledby="home-heading">
      <div className="reel-layout">
        <div className="reel-copy">
          <h1 id="home-heading">We build <br />what’s next<span>.</span></h1>
          <p>We design and build custom websites, Shopify stores and mobile apps.</p>
          <div className="reel-actions">
            <a
              href="#work"
              className="reel-primary"
              onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                scrollTo("#work", { offset: -48 });
              }}
            >
              Explore work <ArrowDown size={19} aria-hidden />
            </a>
            <Link href="/services" className="reel-secondary">
              Our services <ArrowUpRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
        <div
          ref={gallery}
          className="reel-gallery"
          onFocus={event => {
            if (event.target.matches(":focus-visible") && !event.target.closest(".reel-play")) setPaused(true);
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured websites"
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              step(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          <div className="reel-stage">
            <HeroWebGL sources={covers} position={position} />
            <Link
              href={href}
              prefetch={false}
              className="reel-preview"
              draggable={false}
              aria-label={`View ${name}`}
              data-cursor-view="VIEW"
              onPointerDown={event => {
                touch.current = event.clientX;
                swiped.current = false;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerCancel={() => { touch.current = null; }}
              onPointerUp={event => {
                if (touch.current === null) return;
                const distance = event.clientX - touch.current;
                if (Math.abs(distance) > 38) {
                  swiped.current = true;
                  step(distance < 0 ? 1 : -1);
                }
                touch.current = null;
              }}
              onClick={event => {
                if (swiped.current && event.detail) event.preventDefault();
                swiped.current = false;
              }}
            />
          </div>
          <div className="reel-controls">
            <div className="reel-caption" aria-live={playing ? "off" : "polite"} aria-atomic="true">
              <span className="reel-count">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
              <Link href={href} prefetch={false}>{name}<ArrowUpRight size={16} aria-hidden /></Link>
            </div>
            {!reduceMotion && (
              <button
                type="button"
                className="reel-play"
                aria-label={paused ? "Play reel" : "Pause reel"}
                onClick={() => setPaused(value => !value)}
              >
                {paused ? <Play size={15} fill="currentColor" aria-hidden /> : <Pause size={15} fill="currentColor" aria-hidden />}
                {playing && (
                  <svg className="reel-timer" key={position} viewBox="0 0 48 48" aria-hidden>
                    <circle
                      cx="24" cy="24" r="23" pathLength="1"
                      onAnimationEnd={() => setPosition(current => current + 1)}
                    />
                  </svg>
                )}
              </button>
            )}
            <button type="button" onClick={() => step(-1)} aria-label="Previous project"><ArrowUp size={19} aria-hidden /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next project"><ArrowDown size={19} aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
