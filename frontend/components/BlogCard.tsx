"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Blog } from "@/lib/blog";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full min-h-[420px] flex-col overflow-hidden border border-[#CBD5E1] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#94A3B8] hover:shadow-[0_18px_45px_-28px_rgba(10,37,64,0.35)]">
      {/* Image */}
      <Link
        href={`/blog/${blog.slug}`}
        className="relative block h-[190px] w-full overflow-hidden bg-[#E5F0FA]"
      >
        {!imageError && blog.image ? (
          <Image
            src={blog.image}
            alt=""
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#E5F0FA]">
            <div className="text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0080DF]">
                RCM Bharat
              </span>

              <p className="mt-2 px-6 font-display text-lg text-[#0A2540]">
                Healthcare Insights
              </p>
            </div>
          </div>
        )}

        {/* Image overlay */}
        {!imageError && blog.image && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/35 via-transparent to-transparent opacity-60" />
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Category + Read Time */}
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0080DF]">
            {blog.category}
          </span>

          {blog.readTime && (
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-[#64748B]">
              {blog.readTime}
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/blog/${blog.slug}`}>
          <h3 className="mt-3 line-clamp-3 font-display text-[22px] leading-[1.18] text-[#0F172A] transition-colors duration-300 group-hover:text-[#0080DF]">
            {blog.title}
          </h3>
        </Link>

        {/* Excerpt */}
        {blog.excerpt && (
          <p className="mt-3 line-clamp-3 text-[13.5px] leading-[1.65] text-[#475569]">
            {blog.excerpt}
          </p>
        )}

        {/* Bottom */}
        <div className="mt-auto pt-6">
          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#CBD5E1] bg-[#F8FBFF] px-3 py-1.5 font-mono text-[10.5px] leading-none text-[#475569]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Divider */}
          <div className="mt-5 h-px w-full bg-[#E2E8F0]" />

          {/* Read Article */}
          <div className="mt-4 flex items-center justify-end">
            <Link
              href={`/blog/${blog.slug}`}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#0080DF] transition-colors hover:text-[#0A2540]"
            >
              Read Article

              <span
                aria-hidden="true"
                className="text-sm transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}