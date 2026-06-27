import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/content";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Library",
  description: "Curated wellness resources, guides, and tools.",
};

export default function LibraryPage() {
  const posts = getPosts("library");

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-bloom-900 flex items-center gap-3">
          <BookOpen className="w-9 h-9 text-bloom-500" /> Library
        </h1>
        <p className="text-bloom-500 mt-2">Curated guides and resources for your wellness journey.</p>
      </div>

      {posts.length === 0 ? (
        <p className="text-bloom-400">No resources yet. Add a <code>.md</code> file to <code>content/library/</code>.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/library/${post.slug}`}
              className="card hover:shadow-md hover:border-bloom-200 transition-all duration-200 group">
              {post.category && (
                <span className="text-xs font-semibold text-bloom-500 uppercase tracking-wide bg-bloom-100 px-2 py-0.5 rounded-full">
                  {post.category}
                </span>
              )}
              <h2 className="text-xl font-bold text-bloom-900 mt-3 mb-2 group-hover:text-bloom-700 transition-colors">
                {post.title}
              </h2>
              <p className="text-bloom-600 text-sm leading-relaxed">{post.excerpt}</p>
              <p className="mt-4 text-bloom-400 text-xs">{post.date}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
