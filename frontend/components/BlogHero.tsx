import Reveal from "./Reveal";

import { getContent } from "@/lib/content";

export default async function BlogHero() {
  const content = await getContent("blog-page");
  return (
    <section className="relative overflow-hidden border-b border-line bg-bg pb-16 pt-32 md:pb-20 md:pt-36">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(203,213,225,0.28) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(203,213,225,0.28) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 50%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 50%, transparent 100%)",
        }}
      />

      {/* Soft blue glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-sky-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-[1180px] px-8 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-teal-mid before:h-px before:w-6 before:bg-gold before:content-[''] after:h-px after:w-6 after:bg-gold after:content-['']">
            {content.eyebrow}
          </span>

          <h1 className="mx-auto mt-5 max-w-[850px] font-display text-[clamp(42px,6vw,76px)] font-medium leading-[0.98] tracking-[-0.035em] text-teal-deep">
            {content.title}
            <span className="block text-teal-mid">
              {content.highlight}
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-[690px] text-[17px] leading-8 text-ink-soft md:text-[18px]">
            {content.description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}