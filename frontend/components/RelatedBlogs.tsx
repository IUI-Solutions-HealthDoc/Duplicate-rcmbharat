import Link from "next/link";
import type { Blog } from "@/lib/blog";

export default function RelatedBlogs({
  currentSlug,
  blogs,
}: {
  currentSlug: string;
  blogs: Blog[];
}) {
  const relatedBlogs = blogs
    .filter((blog) => blog.slug !== currentSlug)
    .slice(0, 3);

  return (
    <section className="border-t border-line bg-bg-soft py-20">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-teal-mid before:h-px before:w-5 before:bg-gold before:content-['']">
            Continue reading
          </span>

          <h2 className="mt-4 font-display text-3xl font-medium text-teal-deep">
            More from RCM Bharat
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {relatedBlogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="group border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                <span className="text-gold">{blog.number}</span>
                <span className="h-px w-5 bg-line" />
                <span>Article</span>
              </div>

              <h3 className="mt-5 font-display text-[22px] font-medium leading-[1.2] text-teal-deep transition-colors group-hover:text-teal-mid">
                {blog.title}
              </h3>

              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-mid">
                Read article
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}