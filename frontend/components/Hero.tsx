"use client";

import { Fragment, useEffect, useRef } from "react";
import type { Content } from "@/lib/content";

const GRAPH_D =
  "M0,195 C60,180 100,145 140,160 C180,175 230,125 280,115 C340,100 400,60 460,50 C520,40 560,25 600,18";
const GRAPH_FILL_D = `${GRAPH_D} L600,240 L0,240 Z`;

const GRAPH_SECONDARY =
  "M0,215 C70,205 120,180 170,185 C220,190 290,155 350,140 C410,125 490,90 600,60";

export default function Hero({ content }: { content: Content["home"]["hero"] }) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    const raf = requestAnimationFrame(() => {
      path.style.transition = "stroke-dashoffset 1.8s cubic-bezier(.22,.68,.35,1) .3s";
      path.style.strokeDashoffset = "0";
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative overflow-hidden pb-16 pt-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent, transparent 39px, #DCE3DD 40px)",
          maskImage: "linear-gradient(to bottom, black, transparent 75%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-14 px-8 md:grid-cols-[1fr_1fr]">
        <div className="animate-rise" style={{ animationDelay: "100ms" }}>
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            {content.eyebrow}
          </span>
          <h1 className="mt-4 font-display text-[clamp(34px,4.6vw,54px)] font-medium leading-[1.1] text-teal-deep">
            {content.headline}{" "}
            <em className="not-italic italic font-medium text-gold">
              {content.highlight}
            </em>
          </h1>
          <p className="mt-6 max-w-[460px] text-lg text-ink-soft">
            {content.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href={content.primary.href}
              className="group inline-flex items-center gap-2 rounded-sm bg-teal-deep px-5 py-3 text-sm font-semibold text-[#F3F6F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-mid hover:shadow-[0_14px_26px_-14px_rgba(14,59,54,0.55)]"
            >
              {content.primary.label}
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 stroke-current transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href={content.secondary.href}
              className="inline-flex items-center rounded-sm border border-line px-5 py-3 text-sm font-semibold text-teal-deep transition-all duration-300 hover:border-teal-mid hover:bg-bg-soft"
            >
              {content.secondary.label}
            </a>
          </div>
        </div>

        <div
          className="animate-rise relative rounded-sm border border-line bg-paper p-7 pb-6 shadow-soft"
          style={{ animationDelay: "300ms" }}
        >
          {/* Header Stats Bar */}
          <div className="mb-4 flex items-center justify-between border-b border-line-soft pb-4">
            <div>
              <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-ink-soft">
                {content.chartLabel}
              </span>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-display text-2xl font-semibold text-teal-deep">
                  {content.chartValue}
                </span>
                <span className="font-mono text-xs font-medium text-teal-mid">
                  {content.chartUnit}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 font-mono text-xs font-semibold text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                {content.badge}
              </span>
            </div>
          </div>

          {/* SVG Multi-Layer Chart */}
          <div className="relative">
            <svg
              viewBox="0 0 600 240"
              preserveAspectRatio="none"
              className="h-[210px] w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroGraphGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0080DF" stopOpacity={0.35} />
                  <stop offset="60%" stopColor="#0080DF" stopOpacity={0.08} />
                  <stop offset="100%" stopColor="#0080DF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="heroGoldGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0A2540" />
                  <stop offset="60%" stopColor="#0080DF" />
                  <stop offset="100%" stopColor="#DC2626" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Grid lines */}
              <line x1="0" y1="60" x2="600" y2="60" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="0" y1="120" x2="600" y2="120" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="0" y1="180" x2="600" y2="180" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />

              {/* Secondary smooth baseline curve */}
              <path
                d={GRAPH_SECONDARY}
                fill="none"
                stroke="#94A3B8"
                strokeWidth={1.5}
                strokeDasharray="6 6"
              />

              {/* Area Fill */}
              <path d={GRAPH_FILL_D} fill="url(#heroGraphGradient)" />

              {/* Main Rising Path */}
              <path
                id="hero-pulse-path"
                ref={pathRef}
                d={GRAPH_D}
                fill="none"
                stroke="url(#heroGoldGradient)"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
              />

              {/* Data Nodes */}
              <circle cx="140" cy="160" r={4} fill="#0080DF" className="animate-ping opacity-40" />
              <circle cx="140" cy="160" r={3.5} fill="#0080DF" />

              <circle cx="280" cy="115" r={4} fill="#0080DF" className="animate-ping opacity-40" />
              <circle cx="280" cy="115" r={3.5} fill="#0080DF" />

              <circle cx="460" cy="50" r={4} fill="#DC2626" className="animate-ping opacity-40" />
              <circle cx="460" cy="50" r={4} fill="#DC2626" />

              <circle cx="600" cy="18" r={5} fill="#DC2626" />

              {/* Animated Motion Pulsing Ball */}
              <circle r={6} fill="#DC2626" filter="url(#glow)">
                <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#hero-pulse-path" />
                </animateMotion>
              </circle>
            </svg>

            {/* Peak Milestone Badge */}
            <div className="pointer-events-none absolute right-4 top-2 rounded border border-gold/30 bg-paper/95 px-2.5 py-1 shadow-sm backdrop-blur-sm">
              <span className="font-mono text-[10.5px] font-semibold tracking-wide text-teal-deep">
                {content.peak}
              </span>
            </div>
          </div>

          {/* Footer Steps Timeline */}
          <div className="mt-4 flex items-center justify-between border-t border-dashed border-line pt-3 font-mono text-[11px] text-ink-soft">
            <div className="flex items-center gap-1.5 sm:gap-2">
              {content.steps.map((step, i) => {
                const last = i === content.steps.length - 1;
                return (
                  <Fragment key={i}>
                    <span className={last ? "font-semibold text-gold" : "font-medium text-teal-deep"}>{step}</span>
                    {!last && <span className="text-line">→</span>}
                  </Fragment>
                );
              })}
            </div>
            <span className="hidden font-mono text-[10.5px] text-teal-mid sm:inline">{content.footnote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
