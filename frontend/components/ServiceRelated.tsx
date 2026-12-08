import Link from "next/link";
import Reveal from "./Reveal";
import type { Service } from "@/lib/services";
import { getContent } from "@/lib/content";
import { ServiceIcon } from "@/components/ServiceIcon";

export default async function ServiceRelated({ current }: { current: Service }) {
  const { items: services } = await getContent("services");
  const related = services.filter((s) => s.slug !== current.slug).slice(0, 3);

  return (
    <section className="border-t border-line py-20">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal className="mb-10">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            Explore more
          </span>
          <h2 className="mt-3.5 font-display text-2xl font-medium text-teal-deep">
            Other services you might need
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {related.map((s) => {
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group border border-line bg-paper p-6 transition-all duration-300 ease-brand hover:-translate-y-1 hover:border-teal-mid hover:shadow-soft"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg-soft text-teal-mid transition-colors duration-300 group-hover:border-teal-deep group-hover:bg-teal-deep group-hover:text-[#EAF1EE]">
                    <ServiceIcon name={s.iconName} className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-semibold text-ink transition-colors duration-200 group-hover:text-teal-deep">
                    {s.title}
                  </h3>
                  <span className="mt-1 block text-sm text-ink-soft">
                    {s.teaser}
                  </span>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
