"use client";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import BlogCard from "./BlogCard";
import type { Blog } from "@/lib/blog";

type BlogFiltersProps = {
  blogs: Blog[];
};

export default function BlogFilters({ blogs }: BlogFiltersProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    ...Array.from(new Set(blogs.map((blog) => blog.category))),
  ];

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" || blog.category === activeCategory;

      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        (blog.tags || []).some((tag) =>
          tag.toLowerCase().includes(query)
        );

      return matchesCategory && matchesSearch;
    });
  }, [blogs, activeCategory, search]);

  return (
    <section className="border-b border-line bg-bg py-7">
      <div className="mx-auto max-w-[1180px] px-8">
        {/* Filters + Search */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Categories */}
          <div className="relative min-w-0 flex-1">
            <div
              className="
                overflow-x-auto
                pr-6
                [-ms-overflow-style:none]
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              <div className="flex w-max gap-2">
                {categories.map((category) => {
                  const active = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`shrink-0 rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ${
                        active
                          ? "border-teal-mid bg-teal-mid text-white shadow-sm"
                          : "border-line bg-white text-ink-soft hover:border-sky-300 hover:text-teal-mid"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle scroll hint */}
            <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-bg to-transparent" />
          </div>

          {/* Search */}
          <div className="relative w-full shrink-0 lg:max-w-[320px]">
            <Search
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search articles, topics..."
              className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-5 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 focus:border-teal-mid"
            />
          </div>
        </div>

        {/* Blog Cards */}
        {filteredBlogs.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-line bg-white px-6 py-16 text-center">
            <p className="font-display text-xl text-teal-deep">
              No insights found
            </p>

            <p className="mt-2 text-sm text-ink-soft">
              Try another category or search term.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}