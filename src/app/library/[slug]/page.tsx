import { getPost, getPosts } from "@/lib/content";
import { marked } from "marked";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("library", slug);
  return { title: post?.title ?? "Not Found", description: post?.excerpt };
}

export async function generateStaticParams() {
  return getPosts("library").map((p) => ({ slug: p.slug }));
}

export default async function LibraryPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost("library", slug);
  if (!post) notFound();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <Link href="/library" className="text-bloom-500 hover:text-bloom-700 text-sm mb-6 inline-block">
        ← Back to Library
      </Link>
      {post.category && (
        <span className="text-xs font-semibold text-bloom-500 uppercase tracking-wide bg-bloom-100 px-2 py-0.5 rounded-full">
          {post.category}
        </span>
      )}
      <h1 className="text-4xl font-bold text-bloom-900 mt-3 mb-2">{post.title}</h1>
      <p className="text-bloom-400 text-sm mb-8">{post.date}</p>
      <article
        className="prose-bloom"
        dangerouslySetInnerHTML={{ __html: marked(post.content) }}
      />
    </div>
  );
}
