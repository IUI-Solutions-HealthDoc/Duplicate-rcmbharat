import Reveal from "./Reveal";
import type { Service } from "@/lib/services";

export default function ServiceExpertise({ service }: { service: Service }) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-12 max-w-[640px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            Our Expertise Includes
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(26px,3vw,34px)] font-medium text-teal-deep">
            Where we add the most value
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {service.expertise.map((item, i) => (
              <div
                key={i}
                className="border border-line bg-paper p-7 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-teal-mid hover:shadow-soft"
              >
                <span className="font-mono text-[12px] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-lg font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
