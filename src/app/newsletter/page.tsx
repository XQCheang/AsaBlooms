import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to the Asa Blooms newsletter for weekly wellness inspiration.",
};

export default function NewsletterPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold text-bloom-900 mb-3">The Bloom Letter</h1>
      <p className="text-bloom-600 text-lg mb-10">
        Weekly wellness insights, journal prompts, and micro-habits — straight to your inbox. No spam, ever.
      </p>

      <div className="card">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-bloom-700 mb-1 text-left">First name</label>
            <input
              type="text"
              placeholder="Your first name"
              className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-bloom-700 mb-1 text-left">Email address</label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50"
            />
          </div>
          <button type="submit" className="btn-primary w-full text-center">
            Subscribe — It&apos;s Free
          </button>
          <p className="text-xs text-bloom-400">
            By subscribing you agree to receive weekly emails from Asa Blooms. Unsubscribe anytime.
          </p>
        </form>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-6 text-center">
        {[
          { num: "Weekly", label: "Edition" },
          { num: "5 min", label: "Read time" },
          { num: "Free", label: "Forever" },
        ].map((s) => (
          <div key={s.label} className="card">
            <div className="text-2xl font-bold text-bloom-600 mb-1">{s.num}</div>
            <div className="text-sm text-bloom-500">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
