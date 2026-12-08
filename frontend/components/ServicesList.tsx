"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import type { Content } from "@/lib/content";
import type { Service } from "@/lib/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export default function ServicesList({ page, services }: { page: Content["services-page"]; services: Service[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-[1180px] px-8">
        {/* Banner Section */}
        <div className="mb-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
              {page.list.eyebrow}
            </span>
            <h1 className="mt-3.5 font-display text-[clamp(32px,3.8vw,46px)] font-semibold text-teal-deep">
              {page.list.title}
            </h1>
            <p className="mt-4 max-w-[560px] text-lg text-ink-soft">
              {page.list.description}
            </p>
          </Reveal>

          <Reveal
            className="relative aspect-[10/7] overflow-hidden rounded-md border border-line shadow-soft"
            style={{ transitionDelay: "150ms" }}
          >
            {page.list.image && <Image
              src={page.list.image}
              alt={page.list.title}
              fill
              priority
              className="object-cover"
            />}
          </Reveal>
        </div>

        {/* 3-Column Service Card Boxes */}
        <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7">
          {services.map((s) => {
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-line bg-paper p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0080DF] hover:shadow-soft"
              >
                {/* Top Accent Line */}
                <div className="absolute inset-x-0 top-0 h-0.5 w-0 bg-gradient-to-r from-[#0080DF] to-[#DC2626] transition-all duration-500 group-hover:w-full" />

                <div>
                  {/* Icon Badge */}
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0080DF]/10 text-[#0080DF] transition-colors duration-300 group-hover:bg-[#0080DF] group-hover:text-white">
                      <ServiceIcon name={s.iconName} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft group-hover:text-[#0080DF]">
                      RCM Service
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-teal-deep transition-colors duration-200 group-hover:text-[#0080DF]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">
                    {s.teaser}
                  </p>
                </div>

                {/* Card Footer Link */}
                <div className="mt-8 flex items-center gap-2 border-t border-line-soft pt-4 font-mono text-xs font-semibold text-[#0080DF] transition-colors duration-200 group-hover:text-teal-deep">
                  <span>Read more</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 stroke-current transition-transform duration-300 group-hover:translate-x-1.5"
                    fill="none"
                    strokeWidth={2}
                    strokeLinecap="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </Reveal>

        {/* FAQs Section */}
        <div className="mt-24 border-t border-line-soft pt-16">
          <Reveal className="mb-10 max-w-[640px]">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
              {page.faqEyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-teal-deep">
              {page.faqTitle}
            </h2>
          </Reveal>

          <Reveal className="divide-y divide-line border-y border-line">
            {page.faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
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
      </div>
    </section>
  );
}
