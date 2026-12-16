"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Container } from "@/components/ui/Container";
import { statsData, StatItem } from "@/data/stats";

function CounterStat({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible || reduced) return;
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min(Math.max(0, now - start) / 1300, 1);
      setValue(Math.round(stat.number * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced, stat.number]);

  return (
    <div ref={ref}>
      <dt>{stat.label}</dt>
      <dd>
        <span aria-hidden>{reduced ? stat.number : value}<span className="text-ink-accent">{stat.suffix}</span></span>
        <span className="sr-only">{stat.number}{stat.suffix}</span>
      </dd>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="studio-section">
      <Container size="fluid">
        <div className="studio-intro">
          <div className="studio-story">
            <div className="studio-index"><span>01 /</span> Who we are</div>
            <h2 className="studio-title">Design and code, side by side<span>.</span></h2>
            <p>Incorelab is an independent design and development studio working with businesses in the UAE, UK, US and worldwide. You work directly with the designers and engineers building your website or app.</p>
            <p>From the first prototype to launch, you can try each version on your own device. You keep the designs, source code and account access.</p>
            <Link href="/about" className="studio-link">About the studio <ArrowUpRight size={18} /></Link>
          </div>
          <div className="studio-photo">
            <Image src="/images/previews/studio.webp" alt="A website design review with printed layouts beside a monitor" fill sizes="(min-width: 900px) 46vw, 100vw" className="object-cover" />
          </div>
        </div>
        <dl className="studio-stats">
          {statsData.map(stat => <CounterStat key={stat.id} stat={stat} />)}
        </dl>
      </Container>
    </section>
  );
}
