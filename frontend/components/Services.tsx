import Link from "next/link";
import Reveal from "./Reveal";
import { getContent } from "@/lib/content";
import { ServiceIcon } from "@/components/ServiceIcon";

export default async function Services() {
  const { items: services } = await getContent("services");
  return (
    <section id="services" className="border-y border-line bg-[#F4F8FD] py-24">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-16 max-w-[760px]">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            Our Services
          </span>
          <h2 className="mt-3.5 font-display text-[clamp(30px,3.8vw,44px)] font-semibold leading-[1.15] text-teal-deep">
            Comprehensive RCM services, built for healthcare providers
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Multiple services, one coordinated revenue cycle. Select any service box below to explore details.
          </p>
        </Reveal>

        {/* 3-Column Light Box Grid */}
        <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7">
          {services.map((s) => {
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-md border border-line bg-paper p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0080DF] hover:shadow-soft"
              >
                {/* Top Accent Line */}
                <div className="absolute inset-x-0 top-0 h-0.5 w-0 bg-gradient-to-r from-[#0080DF] to-[#DC2626] transition-all duration-500 group-hover:w-full" />

                <div>
                  {/* Icon Badge */}
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-[#0080DF]/10 text-[#0080DF] transition-colors duration-300 group-hover:bg-[#0080DF] group-hover:text-white">
                      <ServiceIcon name={s.iconName} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft group-hover:text-[#0080DF]">
                      RCM Service
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-teal-deep transition-colors duration-200 group-hover:text-[#0080DF]">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">
                    {s.teaser}
                  </p>
                </div>

                {/* Card Footer Link */}
                <div className="mt-8 flex items-center gap-2 border-t border-line-soft pt-4 font-mono text-xs font-semibold text-[#0080DF] transition-colors duration-200 group-hover:text-teal-deep">
                  <span>Explore service</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 stroke-current transition-transform duration-300 group-hover:translate-x-1.5"
                    fill="none"
                    strokeWidth={2}
                    strokeLinecap="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
