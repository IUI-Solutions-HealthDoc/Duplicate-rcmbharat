"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import type { Content } from "@/lib/content";

/**
 * Logo badge for each accreditation body.
 *
 * If the logo fails to load, initials are displayed
 * so the card layout never breaks.
 */
function LogoBadge({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [errored, setErrored] = useState(false);

  const initials = alt
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-line bg-paper p-1.5">
      {!errored ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-contain"
          onError={() => setErrored(true)}
        />
      ) : (
        <span className="font-mono text-[10px] font-semibold tracking-wide text-ink-soft">
          {initials}
        </span>
      )}
    </div>
  );
}

export default function QualityAccreditation({ content }: { content: Content["home"]["quality"] }) {
  const number = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <section
      id="quality"
      className="border-y border-line bg-paper py-24"
    >
      <div className="mx-auto max-w-[1180px] px-8">

        {/* =========================================================
            SECTION HEADER
        ========================================================= */}

        <Reveal className="max-w-[820px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#288DCD] before:h-px before:w-5 before:bg-[#DC2626] before:content-['']">
            {content.eyebrow}
          </span>

          <h2 className="mt-3.5 font-display text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.15] text-teal-deep">
            {content.title}{" "}
            <em className="not-italic italic text-[#DC2626]">{content.highlight}</em>{" "}
            {content.titleAfter}
          </h2>

          <p className="mt-5 max-w-[700px] text-lg leading-relaxed text-ink-soft">
            {content.description}
          </p>
        </Reveal>

        {/* =========================================================
            ACCREDITATION CARDS
        ========================================================= */}

        <Reveal className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {content.cards.map((service, index) => (
            <article
              key={index}
              className={`
                group relative overflow-hidden rounded-md
                border border-line bg-bg-soft p-7
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#288DCD]
                hover:bg-paper
                hover:shadow-soft

                lg:col-span-2

                ${
                  index === 3
                    ? "lg:col-start-2"
                    : ""
                }
              `}
            >
              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-0.5 w-0 bg-gradient-to-r from-[#288DCD] to-[#DC2626] transition-all duration-500 group-hover:w-full" />

              {/* Left Accent */}
              <div className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-[#288DCD] to-[#DC2626] opacity-50 transition-all duration-300 group-hover:w-1 group-hover:opacity-100" />

              {/* Card Header */}
              <div className="flex items-start justify-between gap-5">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#DC2626]">
                  {number(index)}
                </span>

                <div className="flex flex-col items-end gap-2.5">
                  <LogoBadge
                    key={service.logo}
                    src={service.logo}
                    alt={service.title}
                  />

                  <span className="rounded-full border border-line bg-paper px-3 py-1 text-center font-mono text-[9px] font-semibold tracking-[0.08em] text-ink-soft">
                    {service.tag}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="mt-5 max-w-[300px] font-display text-xl font-semibold leading-tight text-teal-deep transition-colors duration-200 group-hover:text-[#288DCD]">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                {service.description}
              </p>

              {/* Expertise */}
              <div className="mt-6 border-t border-line-soft pt-5">
                <div className="grid grid-cols-1 gap-2">
                  {service.points.map((point, pointIndex) => (
                    <div
                      key={pointIndex}
                      className="flex items-center gap-2 text-xs text-ink-soft"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#288DCD] transition-transform duration-300 group-hover:scale-125" />

                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="mt-6 flex items-center gap-2 border-t border-line-soft pt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#288DCD] opacity-70 transition-all duration-300 group-hover:gap-3 group-hover:opacity-100">
                <span>Explore quality service</span>

                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 stroke-current"
                  fill="none"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            </article>
          ))}
        </Reveal>

        {/* =========================================================
            QUALITY ENHANCEMENT / PROCESS
        ========================================================= */}

        <Reveal className="mt-20 overflow-hidden rounded-md border border-line bg-teal-deep text-[#F3F6F3] shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr]">

            {/* LEFT CONTENT */}

            <div className="relative p-8 md:p-10">
              <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-px bg-white/10 md:block" />

              <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#7DD3C7] before:h-px before:w-5 before:bg-[#DC2626] before:content-['']">
                {content.panelEyebrow}
              </span>

              <h3 className="mt-4 font-display text-[clamp(25px,3vw,34px)] font-medium leading-tight">
                {content.panelTitle}{" "}
                <span className="italic text-[#DC2626]">{content.panelHighlight}</span>
                <br />
                {content.panelTitleAfter}
              </h3>

              <p className="mt-5 max-w-[430px] text-[15px] leading-relaxed text-white/70">
                {content.panelText}
              </p>

              {/* Mini Metrics */}

              <div className="mt-8 grid max-w-[420px] grid-cols-2 gap-3">
                {content.metrics.map((metric, i) => (
                  <div key={i} className="rounded border border-white/10 bg-white/[0.04] p-4">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-white/45">{metric.label}</span>
                    <span className="mt-1 block text-sm font-semibold text-white">{metric.value}</span>
                  </div>
                ))}
              </div>


              {/* CTA */}

              <a
                href={content.button.href}
                className="group mt-8 inline-flex items-center gap-2 border-b border-[#DC2626] pb-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-[#DC2626] transition-all duration-300 hover:gap-3"
              >
                {content.button.label}

                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 stroke-current"
                  fill="none"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>

            {/* RIGHT PROCESS */}

            <div className="p-8 md:p-10">
              <div className="mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                  {content.stepsEyebrow}
                </span>

                <h4 className="mt-2 font-display text-xl font-medium text-white">
                  {content.stepsTitle}
                </h4>
              </div>

              <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
                {content.steps.map((step, index) => (
                  <div
                    key={index}
                    className={`
                      group/step p-5
                      transition-colors duration-300
                      hover:bg-white/[0.03]

                      ${
                        index < 4
                          ? "border-b border-white/10"
                          : ""
                      }

                      ${
                        index % 2 === 0
                          ? "sm:border-r sm:border-white/10"
                          : ""
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#DC2626]">
                        {number(index)}
                      </span>

                      <h4 className="font-display text-base font-semibold text-white">
                        {step.title}
                      </h4>
                    </div>

                    <p className="mt-2 pl-7 text-xs leading-relaxed text-white/55">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* =========================================================
            BOTTOM TRUST STATEMENT
        ========================================================= */}

        <Reveal className="mt-14 text-center">
          <p className="mx-auto max-w-[720px] font-display text-xl leading-relaxed text-teal-deep">
            {content.closing.split(/(assessment|implementation|continuous improvement)/).map((part, i) =>
              i === 1 || i === 3 ? <span key={i} className="text-[#288DCD]">{part}</span> : part,
            )}
          </p>
        </Reveal>

      </div>
    </section>
  );
}