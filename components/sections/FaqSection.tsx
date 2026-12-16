"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { faqData } from "@/data/faq";
import { Plus, Minus } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Section id="faq" className="studio-section">
      <Container size="fluid">
        <div className="studio-heading">
          <div>
            <div className="studio-index"><span>06 /</span> FAQ</div>
            <h2 className="studio-title">Common questions<span>.</span></h2>
          </div>
        </div>

        {/* Accordion Questions List */}
        <div className="flex flex-col border-t border-border">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border-b border-border transition-colors ${
                  isOpen ? "bg-surface/50" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className="flex w-full items-center justify-between py-5 sm:py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  data-cursor-pointer
                >
                  <div className="flex items-start sm:items-baseline gap-4 sm:gap-8 pr-4">
                    <span className="font-mono-custom text-xs text-accent font-semibold flex-shrink-0 mt-1 sm:mt-0">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>
                    <div>
                      <span className="font-mono-custom text-xs text-muted uppercase tracking-wider block mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-text hover:text-accent transition-colors">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border bg-surface text-text flex-shrink-0 transition-all">
                    {isOpen ? (
                      <Minus className="h-4 w-4 stroke-[2]" />
                    ) : (
                      <Plus className="h-4 w-4 stroke-[1.5]" />
                    )}
                  </div>
                </button>

                <motion.div
                  id={`faq-answer-${idx}`}
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.28 }}
                  className="overflow-hidden"
                >
                  <p className="pb-8 pt-2 pl-8 sm:pl-12 pr-4 sm:pr-12 font-body text-base sm:text-lg text-text/85 leading-relaxed max-w-4xl">
                    {item.answer}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
