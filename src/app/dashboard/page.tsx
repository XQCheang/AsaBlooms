import type { Metadata } from "next";
import { Sun, Star, Zap } from "lucide-react";

export const metadata: Metadata = { title: "Today's Bloom" };

// Edit these daily! Or hook them up to a CMS/database later.
const todayBloom = {
  date: new Date().toLocaleDateString("en-MY", { weekday: "long", month: "long", day: "numeric" }),
  focus: "Let go of what you cannot control",
  affirmation: "I am calm, capable, and enough exactly as I am today.",
  microHabit: "Take 3 deep breaths before you pick up your phone this morning.",
  quote: "You don't have to be perfect to bloom. You just have to begin.",
  quoteAuthor: "Asa Blooms",
};

export default function TodayPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-bloom-400 text-sm font-medium">{todayBloom.date}</p>
        <h1 className="text-3xl font-bold text-bloom-900">Today&apos;s Bloom 🌸</h1>
      </div>

      {/* Daily focus */}
      <div className="card bg-bloom-700 text-white border-0">
        <div className="flex items-center gap-2 text-bloom-200 text-sm font-medium mb-2">
          <Sun className="w-4 h-4" /> Daily Focus
        </div>
        <p className="text-2xl font-bold">{todayBloom.focus}</p>
      </div>

      {/* Affirmation */}
      <div className="card border-bloom-200">
        <div className="flex items-center gap-2 text-bloom-500 text-sm font-medium mb-2">
          <Star className="w-4 h-4" /> Affirmation
        </div>
        <p className="text-xl text-bloom-800 font-medium italic">&ldquo;{todayBloom.affirmation}&rdquo;</p>
      </div>

      {/* Micro-habit */}
      <div className="card border-bloom-200">
        <div className="flex items-center gap-2 text-bloom-500 text-sm font-medium mb-2">
          <Zap className="w-4 h-4" /> Today&apos;s Micro-Habit
        </div>
        <p className="text-bloom-800">{todayBloom.microHabit}</p>
      </div>

      {/* Quote */}
      <div className="bg-sand-50 border border-sand-200 rounded-2xl p-6 text-center">
        <p className="text-bloom-700 italic text-lg">&ldquo;{todayBloom.quote}&rdquo;</p>
        <p className="text-bloom-400 text-sm mt-2">— {todayBloom.quoteAuthor}</p>
      </div>

      <p className="text-bloom-400 text-xs text-center">
        ✏️ To customise today&apos;s bloom, edit <code>src/app/dashboard/page.tsx</code>
      </p>
    </div>
  );
}
