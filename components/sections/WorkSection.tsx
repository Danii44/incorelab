"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useInView, useMotionValue, useMotionValueEvent } from "framer-motion";
import { projectReveal } from "./projectReveal";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { useLenis } from "@/components/layout/SmoothScrollProvider";

const picks = [
  ["aqua-resort", "cover"],
  ["serenelle", "browser"],
  ["sungrid", "cover"],
  ["urban-noise", "screen"],
  ["forma-studio", "browser"],
  ["octo-smm", "cover"],
  ["velvet-and-co", "screen"],
  ["hotelio", "cover"],
].map(([slug, format]) => ({
  project: projectsData.find(project => project.slug === slug)!,
  format,
}));

export function WorkSection() {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const nearby = useInView(section, { once: true, margin: "900px 0px" });
  const { scrollTo } = useLenis();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  const reveal = useRef<ReturnType<typeof projectReveal>>(undefined);
  const progress = useMotionValue(0);
  const [edge, setEdge] = useState<"start" | "end" | null>("start");

  function move(direction: number) {
    const row = strip.current;
    const parent = section.current;
    if (!row || !parent) return;
    const width = row.scrollWidth - row.clientWidth;
    const inset = parseFloat(getComputedStyle(row).paddingLeft);
    const offsets = Array.from(row.children, child => (child as HTMLElement).offsetLeft - inset);
    const next = direction > 0
      ? offsets.find(offset => offset > row.scrollLeft + 3) ?? width
      : offsets.reverse().find(offset => offset < row.scrollLeft - 3) ?? 0;
    const left = Math.max(0, Math.min(width, next));
    if (width > 0 && getComputedStyle(row).overflowX === "hidden") {
      scrollTo(parent, { offset: left / width * (parent.offsetHeight - innerHeight), duration: .65 });
    } else {
      row.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  function sync(progress: number) {
    const element = strip.current;
    if (element && getComputedStyle(element).overflowX === "hidden") {
      element.scrollLeft = progress * (element.scrollWidth - element.clientWidth);
    }
  }

  useMotionValueEvent(scrollYProgress, "change", sync);
  useEffect(() => {
    const row = strip.current!;
    function update() {
      const distance = row.scrollWidth - row.clientWidth;
      progress.set(distance > 0 ? row.scrollLeft / distance : 0);
      setEdge(row.scrollLeft < 2 ? "start" : row.scrollLeft >= distance - 2 ? "end" : null);
    }
    const observer = new ResizeObserver(() => {
      sync(scrollYProgress.get());
      update();
    });
    row.addEventListener("scroll", update, { passive: true });
    observer.observe(row);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
      reveal.current?.dispose();
      reveal.current = undefined;
    };
  }, [scrollYProgress, progress]);

  return (
    <section id="work" ref={section} aria-labelledby="work-heading">
      <div className="portfolio-frame">
        <div className="studio-heading">
          <div>
            <div className="studio-index"><span>03 /</span> Portfolio</div>
            <h2 id="work-heading" className="studio-title">Selected work<span>.</span></h2>
          </div>
          <Link className="studio-link" href="/work">All {projectsData.length} projects <ArrowUpRight size={18} /></Link>
        </div>
        <div dir="ltr" className="portfolio-strip" ref={strip} onFocus={event => {
          if (!event.target.matches(":focus-visible")) return;
          const row = event.currentTarget;
          const card = event.target.closest("article");
          const parent = section.current;
          if (!parent || !card || getComputedStyle(row).overflowX !== "hidden") return;
          const fraction = Math.min(1, (card.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft)) / (row.scrollWidth - row.clientWidth));
          scrollTo(parent, { offset: fraction * (parent.offsetHeight - innerHeight), immediate: true });
        }}>
          {picks.map(({ project, format }) => {
            const screenshot = `/images/previews/${project.slug}.webp`;
            return (
              <article key={project.slug}>
                <Link href={`/work/${project.slug}`} prefetch={false} data-cursor-view="VIEW">
                  <div className={`project-shot shot-${format}`}
                    onPointerEnter={event => {
                      if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
                      const host = event.currentTarget;
                      const rect = host.getBoundingClientRect();
                      const variant = format === "cover" ? "website" : "cover";
                      reveal.current ??= projectReveal();
                      reveal.current?.show(host, `/images/projects/${project.slug}-${variant}.webp`,
                        (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
                    }}
                    onPointerLeave={() => reveal.current?.hide()}>
                    {nearby && <Image fill alt="" className="project-cover" src={format === "cover" ? `/images/previews/${project.slug}-cover.webp` : screenshot}
                      sizes="(max-width: 767px) 85vw, 43vw" />}
                    {nearby && format === "browser" && (
                      <div className="browser-window"><Image fill alt="" src={screenshot} sizes="42vw" /></div>
                    )}
                  </div>
                  <div className="project-title">
                    <h3>{project.name}</h3><ArrowUpRight aria-hidden />
                  </div>
                </Link>
                <div className="project-meta">
                  <span>{project.category}</span>
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open demo <ArrowUpRight size={15} /></a>}
                </div>
              </article>
            );
          })}
          <article className="work-archive">
            <Link href="/work">
              <ArrowUpRight size={48} strokeWidth={1.4} />
              <span>View all {projectsData.length} projects</span>
            </Link>
          </article>
        </div>
        <div dir="ltr" className="portfolio-progress">
          <button type="button" aria-label="Previous project" disabled={edge === "start"} onClick={() => move(-1)}><ArrowLeft size={19} /></button>
          <div><motion.div style={{ scaleX: progress }} /></div>
          <button type="button" aria-label="Next project" disabled={edge === "end"} onClick={() => move(1)}><ArrowRight size={19} /></button>
        </div>
      </div>
    </section>
  );
}
