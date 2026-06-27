import Link from "next/link";
import { Flower, BookOpen, Sun, Target, Sparkles } from "lucide-react";

const features = [
  { icon: Sun, title: "Today's Bloom", desc: "Start each day with intention. Get your daily focus, affirmation, and micro-habit.", href: "/dashboard" },
  { icon: BookOpen, title: "Journal", desc: "Reflect, process, and grow with guided prompts designed for your wellbeing.", href: "/dashboard/journal" },
  { icon: Target, title: "Bloom Tracker", desc: "Track your habits, mood, and progress with a simple, beautiful interface.", href: "/dashboard/tracker" },
  { icon: Sparkles, title: "Bloom Coach", desc: "Your personal AI wellness coach available whenever you need guidance.", href: "/dashboard/coach" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-bloom-50 via-white to-sand-50 py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-bloom-100 text-bloom-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Flower className="w-4 h-4" /> Your personal healthy OS
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-bloom-900 leading-tight mb-6">
            Turn overwhelm<br />into <span className="text-bloom-600">clarity</span>
          </h1>
          <p className="text-xl text-bloom-700 max-w-2xl mx-auto mb-10 leading-relaxed">
            Asa Blooms is your gentle, all-in-one wellness companion — helping you journal, track habits, and build a life that feels good from the inside out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="btn-primary text-center text-lg">
              Start Blooming — It&apos;s Free
            </Link>
            <Link href="/about" className="btn-secondary text-center text-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-bloom-900 text-center mb-4">Everything you need to thrive</h2>
          <p className="text-bloom-600 text-center mb-12 max-w-xl mx-auto">
            Simple tools that work together to help you show up as your best self, every day.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Link key={f.title} href={f.href}
                className="card hover:shadow-md hover:border-bloom-200 transition-all duration-200 group">
                <f.icon className="w-8 h-8 text-bloom-500 mb-4 group-hover:text-bloom-600 transition-colors" />
                <h3 className="font-semibold text-bloom-900 mb-2">{f.title}</h3>
                <p className="text-sm text-bloom-600 leading-relaxed">{f.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bloom-700 text-white py-20 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to bloom?</h2>
        <p className="text-bloom-200 mb-8 max-w-md mx-auto">
          Join our community and start your journey to a calmer, more intentional life today.
        </p>
        <Link href="/register" className="bg-white text-bloom-700 hover:bg-bloom-50 px-8 py-3 rounded-full font-semibold transition-colors inline-block">
          Create Your Free Account
        </Link>
      </section>
    </>
  );
}
