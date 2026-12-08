import Reveal from "./Reveal";
import ContentIcon from "./ContentIcon";
import { getContent } from "@/lib/content";

export default async function CoreValues() {
  const { values } = await getContent("about");
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-14 max-w-[640px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            {values.eyebrow}
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(28px,3.2vw,38px)] font-medium text-teal-deep">
            {values.title}
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.items.map((v, i) => {
              return (
                <div
                  key={i}
                  className="group border border-line bg-paper p-7 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-teal-mid hover:shadow-soft"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg-soft text-teal-mid transition-colors duration-300 group-hover:border-teal-deep group-hover:bg-teal-deep group-hover:text-[#EAF1EE]">
                    <ContentIcon name={v.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-medium text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
