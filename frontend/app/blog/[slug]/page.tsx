import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBand from "@/components/CtaBand";
import BlogArticle from "@/components/BlogArticle";
import RelatedBlogs from "@/components/RelatedBlogs";

import { getContent } from "@/lib/content";

const getBlogs = async () => (await getContent("blogs")).items;

type BlogPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return (await getBlogs()).map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const blog = (await getBlogs()).find((item) => item.slug === params.slug);

  if (!blog) {
    return {
      title: "Blog Not Found — RCM Bharat",
    };
  }

  return {
    title: `${blog.title} — RCM Bharat`,
    description: blog.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: BlogPageProps) {
  const blog = (await getBlogs()).find((item) => item.slug === params.slug);

  if (!blog) {
    notFound();
  }
  const blogs = await getBlogs();

  return (
    <>
      <Navbar />

      <main>
        <BlogArticle blog={blog} />

        <RelatedBlogs
          currentSlug={blog.slug}
          blogs={blogs}
        />

        <CtaBand />
      </main>

      <Footer />
    </>
  );
}