import { type Metadata } from "next";
import { BlogCard } from "@/components/blog/blog-card";
import seoData from "@/lib/next-metadata";
import { BlogPostRows } from "@/components/blog/blog-post-rows";
import { allBlogs } from "content-collections";
import CTA from "@/components/cta";

export const metadata: Metadata = {
  title: "Financial Tips & Insights | " + seoData.title,
  description: "Expert advice on family finances, budgeting tips, and money management strategies for UK families.",
  openGraph: {
    images: seoData.openGraph.images,
  },
};

export default async function ArticlesIndex() {
  return (
    <div className="mt-16 lg:mt-32 max-w-6xl mx-auto px-4 py-4">
      {allBlogs.slice(0, 1).map((blog, index) => (
        <BlogCard blog={blog} key={blog.title + index} />
      ))}

      <BlogPostRows blogs={allBlogs} />
      <CTA />
    </div>
  );
}
