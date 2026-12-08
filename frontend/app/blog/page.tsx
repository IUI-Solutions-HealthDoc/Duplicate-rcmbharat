import { getContent } from "@/lib/content";
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";

import BlogHero from "@/components/BlogHero";
import FeaturedBlog from "@/components/FeaturedBlog";
import BlogFilters from "@/components/BlogFilters";


export async function generateMetadata(): Promise<Metadata> {
  return (await getContent("blog-page")).seo;
}

export default async function BlogsPage() {
  const { items: blogs } = await getContent("blogs");
  const featuredBlog = blogs[0];
  const remainingBlogs = blogs.slice(1);

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <BlogHero />

        {/* Featured Article */}
        <FeaturedBlog blog={featuredBlog} />

        {/* Explore / Filters */}
        <section className="bg-bg pt-10">
          <div className="mx-auto max-w-[1180px] px-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                Explore
              </span>

              <span className="font-mono text-[11px] text-ink-soft">
                {blogs.length} insights
              </span>
            </div>
          </div>
        </section>

        {/* Remaining Articles */}
        <BlogFilters blogs={remainingBlogs} />

        {/* CTA */}
        <CtaBand />
      </main>

      <Footer />
    </>
  );
}