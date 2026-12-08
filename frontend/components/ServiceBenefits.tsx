import Reveal from "./Reveal";
import { CheckCircleIcon } from "./icons";
import type { Service } from "@/lib/services";

export default function ServiceBenefits({ service }: { service: Service }) {
  return (
    <section className="border-y border-line bg-bg-soft py-20">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-12 max-w-[640px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            Key Benefits
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(26px,3vw,34px)] font-medium text-teal-deep">
            What you gain
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2">
            {service.benefits.map((b, i) => (
              <div key={i} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-teal-deep text-[#EAF1EE]">
                  <CheckCircleIcon className="h-3.5 w-3.5" />
                </span>
                <p className="text-[15px] leading-relaxed text-ink-soft">{b}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
