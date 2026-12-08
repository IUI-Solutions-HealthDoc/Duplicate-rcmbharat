import Reveal from "./Reveal";

import { getContent } from "@/lib/content";

export default async function About() {
  const { whatIs } = await getContent("about");
  return (
    <section id="about" className="border-y border-line bg-bg-soft py-24">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-16 px-8 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            {whatIs.eyebrow}
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(26px,3vw,34px)] font-medium text-teal-deep">
            {whatIs.title}
          </h2>
          <div className="mt-4 space-y-4 text-[16.5px] text-ink-soft">
            {whatIs.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="border border-line bg-paper p-7 shadow-soft">
          <h3 className="mb-5 font-mono text-sm uppercase tracking-[0.04em] text-ink-soft">
            {whatIs.stepsTitle}
          </h3>
          {whatIs.steps.map((s, i) => (
            <div
              key={i}
              className={`flex gap-4 py-4 ${
                i !== 0 ? "border-t border-line-soft" : "pt-0"
              }`}
            >
              <span className="min-w-[24px] pt-0.5 font-mono text-[13px] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h4 className="mb-0.5 text-[15.5px] font-semibold text-ink">
                  {s.title}
                </h4>
                <p className="text-sm text-ink-soft">{s.desc}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
