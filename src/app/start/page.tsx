import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Start Here",
  description: "Your guide to getting started with Asa Blooms.",
};

const steps = [
  { step: "1", title: "Create your free account", desc: "Sign up in under a minute — no credit card needed.", href: "/register", cta: "Sign Up Free" },
  { step: "2", title: "Set your intentions", desc: "Tell us a little about your wellness goals so we can personalise your experience.", href: "/dashboard", cta: "Go to Dashboard" },
  { step: "3", title: "Start your first Bloom", desc: "Check Today's Bloom for your daily focus, affirmation, and micro-habit.", href: "/dashboard", cta: "Today's Bloom" },
  { step: "4", title: "Journal & Track", desc: "Use the Journal and Tracker to build self-awareness and consistency.", href: "/dashboard/journal", cta: "Open Journal" },
];

export default function StartPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-bloom-900 mb-3">Start Here</h1>
      <p className="text-bloom-600 text-lg mb-12">
        New to Asa Blooms? Follow these steps to begin your wellness journey.
      </p>

      <div className="space-y-6">
        {steps.map((s) => (
          <div key={s.step} className="card flex gap-5 items-start">
            <div className="w-10 h-10 rounded-full bg-bloom-100 text-bloom-700 font-bold flex items-center justify-center flex-shrink-0 text-lg">
              {s.step}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-bloom-900 text-lg mb-1">{s.title}</h3>
              <p className="text-bloom-600 text-sm mb-3">{s.desc}</p>
              <Link href={s.href} className="text-bloom-600 font-medium hover:text-bloom-800 flex items-center gap-1 text-sm">
                <CheckCircle className="w-4 h-4" /> {s.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-bloom-700 text-white rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Ready to bloom?</h2>
        <p className="text-bloom-200 mb-6">It takes less than 2 minutes to set up.</p>
        <Link href="/register" className="bg-white text-bloom-700 hover:bg-bloom-50 px-8 py-3 rounded-full font-semibold transition-colors inline-block">
          Create Free Account
        </Link>
      </div>
    </div>
  );
}
