import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Asa Blooms and our mission.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-bloom-900 mb-2">About Asa Blooms</h1>
      <p className="text-bloom-500 text-lg mb-10">Where wellness meets simplicity.</p>

      <div className="prose-bloom">
        <p>
          Asa Blooms was born from a simple question: <em>what if taking care of yourself felt easy?</em>
        </p>
        <p>
          We built this as your personal healthy operating system — a calm, intentional space to journal your thoughts, track what matters, and access guidance whenever you need it. No overwhelm. No noise. Just clarity.
        </p>

        <h2>Our Mission</h2>
        <p>
          To make holistic wellbeing accessible to everyone. We believe that small, consistent actions — a morning intention, a reflective journal entry, a habit tracked — compound into a life that truly feels good.
        </p>

        <h2>What We Offer</h2>
        <ul>
          <li><strong>Today&apos;s Bloom</strong> — a daily dose of focus, affirmation, and one micro-habit</li>
          <li><strong>Journal</strong> — guided prompts to help you reflect and process</li>
          <li><strong>Bloom Tracker</strong> — simple habit and mood tracking</li>
          <li><strong>Library</strong> — curated resources for your wellbeing journey</li>
          <li><strong>Bloom Coach</strong> — your personal wellness guide, always available</li>
        </ul>

        <h2>Start Your Journey</h2>
        <p>
          Whether you&apos;re just starting out or deepening an existing practice, Asa Blooms meets you exactly where you are.
        </p>
      </div>

      <div className="mt-10 flex gap-4">
        <Link href="/start" className="btn-primary">Start Here</Link>
        <Link href="/register" className="btn-secondary">Create Free Account</Link>
      </div>
    </div>
  );
}
