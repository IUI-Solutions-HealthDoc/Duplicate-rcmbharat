import Reveal from "./Reveal";
import ContentIcon from "./ContentIcon";
import { getContent } from "@/lib/content";

export default async function WhyChooseUs() {
  const { why } = await getContent("about");
  return (
    <section className="border-y border-line bg-[#F4F8FD] py-24">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-14 max-w-[720px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            {why.eyebrow}
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(28px,3.2vw,38px)] font-semibold text-teal-deep">
            {why.title}
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">
            {why.description}
          </p>
        </Reveal>

        {/* Feature Cards Grid (Boxes Style) */}
        <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((r, i) => {
            return (
              <div
                key={i}
                className="group relative flex flex-col justify-between rounded-md border border-line bg-paper p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0080DF] hover:shadow-soft"
              >
                <div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#0080DF]/10 text-[#0080DF] transition-colors duration-300 group-hover:bg-[#0080DF] group-hover:text-white">
                    <ContentIcon name={r.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="text-[17px] font-semibold text-teal-deep transition-colors duration-200 group-hover:text-[#0080DF]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {r.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Clean Closing Paragraph */}
        <Reveal className="mt-14 border-t border-line-soft pt-10">
          <p className="max-w-[840px] text-[15.5px] leading-relaxed text-ink-soft">
            {why.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
