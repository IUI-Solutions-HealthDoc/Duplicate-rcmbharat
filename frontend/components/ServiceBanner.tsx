import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import type { Service } from "@/lib/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export default function ServiceBanner({ service }: { service: Service }) {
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
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-teal-mid transition-colors duration-200 hover:text-teal-deep"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 stroke-current transition-transform duration-300 group-hover:-translate-x-1"
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            All services
          </Link>

          <h1 className="mt-6 font-display text-[clamp(30px,4vw,46px)] font-medium leading-[1.14] text-teal-deep">
            {service.bannerHeadline}
          </h1>
          <p className="mt-5 max-w-[560px] text-lg text-ink-soft">
            {service.bannerSubheadline}
          </p>

          <a
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-sm bg-teal-deep px-5 py-3 text-sm font-semibold text-[#F3F6F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-mid hover:shadow-[0_14px_26px_-14px_rgba(14,59,54,0.55)]"
          >
            Talk to an expert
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
        </Reveal>

        <Reveal
          className="relative aspect-[10/7] overflow-hidden rounded-sm border border-line shadow-soft"
          style={{ transitionDelay: "150ms" }}
        >
          {service.image && <Image
            src={service.image}
            alt={service.title}
            fill
            priority
            className="object-cover"
          />}
          <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-teal-mid shadow-soft">
            <ServiceIcon name={service.iconName} className="h-5 w-5" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
