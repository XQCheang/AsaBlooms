import { getPost, getPosts } from "@/lib/content";
import { marked } from "marked";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("blog", slug);
  return { title: post?.title ?? "Not Found", description: post?.excerpt };
}

export async function generateStaticParams() {
  return getPosts("blog").map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost("blog", slug);
  if (!post) notFound();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <Link href="/blog" className="text-bloom-500 hover:text-bloom-700 text-sm mb-6 inline-block">
        ← Back to Blog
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
      <div className="mt-12 border-t border-bloom-100 pt-8 text-center">
        <p className="text-bloom-500 mb-4">Enjoyed this? Subscribe for weekly wellness insights.</p>
        <Link href="/newsletter" className="btn-primary">Subscribe Free</Link>
      </div>
    </div>
  );
}
