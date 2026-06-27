import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Wellness insights, journal prompts, and gentle reminders from Asa Blooms.",
};

export default function BlogPage() {
  const posts = getPosts("blog");

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-bloom-900 mb-2">Blog</h1>
      <p className="text-bloom-500 mb-10">Wellness insights, prompts, and reminders from our team.</p>

      {posts.length === 0 ? (
        <p className="text-bloom-400">No posts yet. Add a <code>.md</code> file to <code>content/blog/</code>.</p>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}
              className="card hover:shadow-md hover:border-bloom-200 transition-all duration-200 group flex gap-6 items-start">
              <div className="flex-1">
                {post.category && (
                  <span className="text-xs font-semibold text-bloom-500 uppercase tracking-wide bg-bloom-100 px-2 py-0.5 rounded-full">
                    {post.category}
                  </span>
                )}
                <h2 className="text-xl font-bold text-bloom-900 mt-2 mb-1 group-hover:text-bloom-700 transition-colors">
                  {post.title}
                </h2>
                <p className="text-bloom-600 text-sm">{post.excerpt}</p>
                <p className="mt-3 text-bloom-400 text-xs">{post.date}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
