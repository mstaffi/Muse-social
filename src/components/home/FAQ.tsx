"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad surface-grain">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="mb-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--blush)]">
            FAQ
          </p>
          <h2 className="font-display text-[clamp(2.1rem,5vw,3.6rem)] leading-[1] text-[var(--pearl)]">
            Everything you need before the night begins.
          </h2>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 40}>
                <div className="metal-edge rounded-2xl">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="text-sm font-medium text-[var(--pearl)] md:text-base">
                      {item.q}
                    </span>
                    <span className="text-[var(--silver)]">{isOpen ? "-" : "+"}</span>
                  </button>
                  {isOpen ? (
                    <p className="border-t border-[var(--line)] px-5 py-4 text-sm leading-relaxed text-[var(--muted)]">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}