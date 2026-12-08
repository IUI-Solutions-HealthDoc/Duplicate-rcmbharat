
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import Reveal from "./Reveal";
import type { Blog } from "@/lib/blog";

type FeaturedBlogProps = {
  blog: Blog;
};

export default function FeaturedBlog({ blog }: FeaturedBlogProps) {
  return (
    <section className="border-b border-line bg-bg py-10 md:py-12">
      <div className="mx-auto max-w-[1600px] px-6 md:px-8">
        <Reveal>
          <div className="relative mx-auto min-h-[360px] w-full overflow-hidden border-y border-line bg-paper md:min-h-[390px] lg:w-3/4">
            {/* Image */}
            {blog.image ? (
              <div className="absolute inset-0">
                <img
                  src={blog.image}
                  alt=""
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/20" />
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-bg-soft via-white to-sky-100/60">
                <div className="absolute right-0 top-0 h-full w-[50%] bg-gradient-to-l from-sky-200/40 to-transparent" />

                <div className="absolute right-10 top-8 h-56 w-56 rounded-full border border-teal-mid/10" />

                <div className="absolute right-20 top-18 h-36 w-36 rounded-full border border-teal-mid/10" />
              </div>
            )}

            {/* Content */}
            <div className="relative z-10 flex min-h-[360px] max-w-[700px] flex-col justify-between p-6 md:min-h-[390px] md:p-9 lg:p-11">
              <div>
                {/* Meta */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-sky-300 bg-sky-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-teal-mid">
                    Featured Insight
                  </span>

                  <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-teal-mid">
                    {blog.category}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-2.5 py-1 font-mono text-[10px] text-ink-soft">
                    <Clock3 size={12} />
                    {blog.readTime || "6 min read"}
                  </span>

                  {blog.date && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ink-soft">
                      <CalendarDays size={12} />
                      {blog.date}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2 className="mt-5 max-w-[650px] font-display text-[clamp(30px,3.6vw,52px)] font-medium leading-[1.05] tracking-[-0.025em] text-teal-deep">
                  {blog.title}
                </h2>

                {/* Excerpt */}
                <p className="mt-4 max-w-[590px] text-[14px] leading-6 text-ink-soft md:text-[15px]">
                  {blog.excerpt}
                </p>

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="mt-4 flex max-w-[590px] flex-wrap gap-1.5">
                    {blog.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-white/80 px-2.5 py-1 font-mono text-[10px] text-ink-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
                    Authored by
                  </p>

                  <p className="mt-1 text-[13px] font-semibold text-teal-deep">
                    RCM Bharat
                  </p>

                  <p className="mt-0.5 text-xs text-ink-soft">
                    Revenue Cycle Management
                  </p>
                </div>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-teal-mid px-5 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-deep"
                >
                  Read Full Article
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

