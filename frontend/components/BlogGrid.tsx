import BlogCard from "./BlogCard";
import Reveal from "./Reveal";
import type { Blog } from "@/lib/blog";

type BlogGridProps = {
  blogs: Blog[];
};

export default function BlogGrid({ blogs }: BlogGridProps) {
  return (
    <section className="bg-bg py-16 md:py-20">
      <div className="mx-auto max-w-[1180px] px-8">
        <Reveal>
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
                Latest Insights
              </span>

              <h2 className="mt-3 font-display text-[clamp(30px,3.5vw,44px)] font-medium leading-tight text-teal-deep">
                Perspectives worth exploring
              </h2>
            </div>

            <p className="hidden max-w-[360px] text-right text-sm leading-6 text-ink-soft md:block">
              Explore practical perspectives on healthcare revenue, operations,
              technology, and financial performance.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.slug} blog={blog}/>
          ))}
        </div>
      </div>
    </section>
  );
}