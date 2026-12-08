import Reveal from "./Reveal";

import { getContent } from "@/lib/content";

export default async function CtaBand() {
  const { cta } = await getContent("site");
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0A2540] text-white py-16 sm:py-20 border-t border-white/10">
      <div className="pointer-events-none absolute right-[-10%] top-1/2 h-[260px] w-[70%] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,128,223,0.25),transparent_70%)]" />

      <Reveal className="relative mx-auto max-w-[640px] px-8 text-center">
        <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#38BDF8] before:h-px before:w-5 before:bg-[#0080DF] before:content-['']">
          {cta.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-[clamp(28px,3.5vw,40px)] font-semibold text-white">
          {cta.title}
        </h2>
        <p className="mt-2.5 text-base text-slate-300">
          {cta.text}
        </p>
        <a
          href={cta.button.href}
          className="group mt-7 inline-flex items-center gap-2 rounded bg-[#0080DF] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0066B3] hover:shadow-cyan-500/25"
        >
          {cta.button.label}
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 stroke-current transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            strokeWidth={2}
            strokeLinecap="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </Reveal>
    </section>
  );
}
