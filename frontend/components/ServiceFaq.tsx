"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import type { Service } from "@/lib/services";

export default function ServiceFaq({ service }: { service: Service }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!service.faqs || service.faqs.length === 0) return null;

  return (
    <section className="py-20 border-t border-line-soft bg-bg-soft">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-12 max-w-[640px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(26px,3vw,34px)] font-semibold text-teal-deep">
            Questions About {service.title}
          </h2>
        </Reveal>

        <Reveal className="divide-y divide-line border-y border-line bg-paper px-6 rounded-md shadow-sm">
          {service.faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="py-5">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 text-left font-display text-lg font-medium text-teal-deep transition-colors hover:text-[#0080DF]"
                >
                  <span>{faq.q}</span>
                  <span
                    className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line bg-bg-soft transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-[#0080DF]" : "text-ink-soft"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft pr-8">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
