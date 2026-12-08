import Image from "next/image";
import Reveal from "./Reveal";
import { getContent } from "@/lib/content";


export default async function AboutIntro() {
  const { intro } = await getContent("about");
  return (
    <section className="relative overflow-hidden pb-16 pt-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent, transparent 39px, #DCE3DD 40px)",
          maskImage: "linear-gradient(to bottom, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-14 px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            {intro.eyebrow}
          </span>
          <h1 className="mt-4 font-display text-[clamp(32px,4.4vw,50px)] font-medium leading-[1.12] text-teal-deep">
            {intro.title}
          </h1>
          <p className="mt-6 max-w-[560px] text-lg text-ink-soft">
            {intro.text}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {intro.chips.map((chip, i) => (
              <span
                key={i}
                className="rounded-full border border-line bg-paper px-4 py-2 font-mono text-[12px] uppercase tracking-[0.06em] text-ink-soft"
              >
                {chip}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal
          className="relative aspect-[10/7] overflow-hidden rounded-sm border border-line shadow-soft"
          style={{ transitionDelay: "150ms" }}
        >
          {intro.image && <Image
            src={intro.image}
            alt="RCM Bharat — trusted partnerships in revenue cycle management"
            fill
            priority
            className="object-cover"
          />}
        </Reveal>
      </div>
    </section>
  );
}
