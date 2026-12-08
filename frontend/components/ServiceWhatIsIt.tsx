import Reveal from "./Reveal";
import type { Service } from "@/lib/services";

export default function ServiceWhatIsIt({ service }: { service: Service }) {
  return (
    <section className="border-y border-line bg-bg-soft py-20">
      <Reveal className="mx-auto max-w-[760px] px-8">
        <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
          What is it?
        </span>
        <h2 className="mt-3.5 font-display text-2xl font-medium text-teal-deep">
          {service.whatIsItHeading}
        </h2>
        <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">
          {service.whatIsIt}
        </p>
      </Reveal>
    </section>
  );
}
