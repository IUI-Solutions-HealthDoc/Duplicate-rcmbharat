import Image from "next/image";
import type { Blog } from "@/lib/blog";

export default function BlogArticle({ blog }: { blog: Blog }) {
  return (
    <article>
      {/* Article hero */}
      <section className="relative overflow-hidden border-b border-line pb-16 pt-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent, transparent 39px, #DCE3DD 40px)",
            maskImage: "linear-gradient(to bottom, black, transparent 80%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 80%)",
          }}
        />

        <div className="relative mx-auto max-w-[1180px] px-8">
          <div className="max-w-[900px]">
            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-gold">{blog.number}</span>
              <span className="h-px w-8 bg-line" />
              <span className="text-teal-mid">
                RCM Bharat Insights
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(38px,5.8vw,68px)] font-medium leading-[1.06] tracking-[-0.025em] text-teal-deep">
              {blog.title}
            </h1>

            <p className="mt-7 max-w-[760px] text-lg leading-8 text-ink-soft">
              {blog.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article image */}
      <section className="border-b border-line bg-bg-soft py-12">
        <div className="mx-auto max-w-[1180px] px-8">
          <div className="relative aspect-[16/7] overflow-hidden border border-line bg-paper shadow-soft">
            {blog.image ? (
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-mono text-[100px] font-medium leading-none text-teal-mid/10">
                    {blog.number}
                  </div>

                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-teal-mid">
                    RCM Bharat
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Article content */}
      <section className="py-20">
        <div className="mx-auto max-w-[1180px] px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[220px_minmax(0,760px)]">
            {/* Side rail */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 border-t border-line pt-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                  Article
                </span>

                <div className="mt-3 font-mono text-xs leading-6 text-teal-mid">
                  {blog.number} / RCM
                </div>

                <div className="mt-7 h-px w-10 bg-gold" />

                <p className="mt-5 text-sm leading-6 text-ink-soft">
                  Revenue Cycle Management
                  <br />
                  Healthcare
                  <br />
                  Financial Operations
                </p>
              </div>
            </aside>

            {/* Content */}
            <div className="min-w-0">
              {blog.sections.map((section, index) => (
                <section
                  key={`${blog.slug}-${index}`}
                  className={index === 0 ? "" : "mt-14"}
                >
                  {section.heading && (
                    <h2
                      className={
                        index === 0
                          ? "mb-6 font-display text-3xl font-medium leading-tight text-teal-deep"
                          : "mb-6 border-t border-line pt-10 font-display text-[clamp(25px,3vw,34px)] font-medium leading-tight text-teal-deep"
                      }
                    >
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs?.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="mb-5 text-[17px] leading-[1.85] text-ink-soft last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.points && section.points.length > 0 && (
                    <div className="mt-7 border-y border-line bg-bg-soft">
                      {section.points.map((point, pointIndex) => (
                        <div
                          key={pointIndex}
                          className="flex gap-4 border-b border-line last:border-b-0 px-5 py-4"
                        >
                          <span className="mt-1 font-mono text-xs text-gold">
                            {String(pointIndex + 1).padStart(2, "0")}
                          </span>

                          <p className="text-[16px] leading-7 text-ink-soft">
                            {point}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}

              {/* Article ending */}
              <div className="mt-16 border-t border-line pt-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                  <span>RCM Bharat</span>
                  <span className="h-px w-5 bg-gold" />
                  <span>Revenue Cycle Management</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}