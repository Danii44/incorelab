"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { processData } from "@/data/process";

const total = processData.length;

export function ProcessSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const start = useRef<{ x: number; y: number } | null>(null);

  function move(by: number) {
    setActive(index => (index + by + total) % total);
  }

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: (index + total - 1) % total,
      ArrowRight: (index + 1) % total,
      Home: 0,
      End: total - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="process" aria-labelledby="process-title" className="studio-section" dir="ltr">
      <Container size="fluid">
        <div className="studio-heading">
          <div>
            <div className="studio-index"><span>04 /</span> How we work</div>
            <h2 className="studio-title" id="process-title">Our process<span>.</span></h2>
          </div>
          <div className="process-controls">
            <button type="button" aria-label="Previous step" onClick={() => move(-1)}><ArrowLeft /></button>
            <button type="button" aria-label="Next step" onClick={() => move(1)}><ArrowRight /></button>
          </div>
        </div>
        <div className="process-tabs" role="tablist" aria-label="Project stages">
          {processData.map(({ stage }, i) => (
            <button key={stage} type="button" role="tab" id={"process-tab-" + i}
              aria-controls={"process-panel-" + i} aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              ref={node => { tabs.current[i] = node; }}
              onClick={() => setActive(i)} onKeyDown={event => navigateTabs(event, i)}>
              <span aria-hidden="true">0{i + 1}</span>{stage}
            </button>
          ))}
          <i aria-hidden="true" style={{ transform: "translateX(" + active * 100 + "%)" }} />
        </div>
        <div className="process-gallery" aria-live="polite">
          {processData.map((step, i) => (
            <div key={step.stage} className="process-panel" role="tabpanel" id={"process-panel-" + i}
              aria-labelledby={"process-tab-" + i} aria-hidden={active !== i}
              tabIndex={active === i ? 0 : -1} inert={active !== i}>
              <div className="process-photo"
                onTouchStart={event => {
                  const touch = event.touches[0];
                  start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
                }}
                onTouchCancel={() => { start.current = null; }}
                onTouchEnd={event => {
                  if (!start.current) return;
                  const touch = event.changedTouches[0];
                  const dx = touch.clientX - start.current.x;
                  const dy = touch.clientY - start.current.y;
                  start.current = null;
                  if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
                }}>
                <Image src={step.image} alt={step.alt} width={1536} height={1024} draggable={false} />
              </div>
              <div className="process-copy">
                <div className="process-time">{step.duration}<span>AURA 01 concept store</span></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <ul aria-label="What you get">
                  {step.deliverables.map(item => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
