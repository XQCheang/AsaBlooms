"use client";
import { useState } from "react";
import { Target, CheckCircle, Circle } from "lucide-react";

const defaultHabits = [
  "Drink 8 glasses of water",
  "Move my body for 20 minutes",
  "Journal or reflect",
  "Limit screen time before bed",
  "Connect with someone I love",
];

const moods = [
  { emoji: "😔", label: "Low" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😊", label: "Great" },
  { emoji: "🌟", label: "Amazing" },
];

export default function TrackerPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [mood, setMood] = useState<number | null>(null);

  const toggle = (h: string) => setChecked((p) => ({ ...p, [h]: !p[h] }));
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-bloom-900 flex items-center gap-2">
          <Target className="w-7 h-7 text-bloom-500" /> Bloom Tracker
        </h1>
        <p className="text-bloom-500 mt-1 text-sm">
          {new Date().toLocaleDateString("en-MY", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <p className="font-semibold text-bloom-800">Today&apos;s habits</p>
          <p className="text-sm text-bloom-500">{done}/{defaultHabits.length} done</p>
        </div>
        <div className="h-2 bg-bloom-100 rounded-full mb-5">
          <div className="h-2 bg-bloom-500 rounded-full transition-all duration-300"
            style={{ width: `${(done / defaultHabits.length) * 100}%` }} />
        </div>
        <ul className="space-y-3">
          {defaultHabits.map((habit) => (
            <li key={habit}>
              <button onClick={() => toggle(habit)}
                className="flex items-center gap-3 w-full text-left group">
                {checked[habit]
                  ? <CheckCircle className="w-5 h-5 text-bloom-500 flex-shrink-0" />
                  : <Circle className="w-5 h-5 text-bloom-200 flex-shrink-0 group-hover:text-bloom-300 transition-colors" />}
                <span className={`text-sm ${checked[habit] ? "line-through text-bloom-300" : "text-bloom-800"}`}>
                  {habit}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mood */}
      <div className="card">
        <p className="font-semibold text-bloom-800 mb-4">How are you feeling today?</p>
        <div className="flex gap-3 flex-wrap">
          {moods.map((m, i) => (
            <button key={m.label} onClick={() => setMood(i)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                mood === i ? "border-bloom-400 bg-bloom-50" : "border-bloom-100 hover:border-bloom-200"}`}>
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-xs text-bloom-600">{m.label}</span>
            </button>
          ))}
        </div>
        {mood !== null && (
          <p className="mt-3 text-sm text-bloom-500">
            Feeling {moods[mood].label.toLowerCase()} today. That&apos;s valid. 🌱
          </p>
        )}
      </div>

      <p className="text-bloom-300 text-xs">
        💡 Customise habits by editing <code>src/app/dashboard/tracker/page.tsx</code>
      </p>
    </div>
  );
}
