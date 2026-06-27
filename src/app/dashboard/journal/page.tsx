"use client";
import { useState } from "react";
import { BookOpen, Save } from "lucide-react";

const prompts = [
  "What am I grateful for today?",
  "What is one thing I want to let go of?",
  "How am I feeling in my body right now?",
  "What would make today feel meaningful?",
  "What is one small win from yesterday?",
];

export default function JournalPage() {
  const [entry, setEntry] = useState("");
  const [prompt, setPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    // TODO: Save to Supabase
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-bloom-900 flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-bloom-500" /> Journal
          </h1>
          <p className="text-bloom-500 mt-1 text-sm">
            {new Date().toLocaleDateString("en-MY", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {/* Prompt */}
      <div className="card bg-bloom-50 border-bloom-200">
        <p className="text-sm text-bloom-500 font-medium mb-1">Today&apos;s prompt</p>
        <p className="text-bloom-800 font-medium text-lg">{prompt}</p>
        <button onClick={() => setPrompt(prompts[Math.floor(Math.random() * prompts.length)])}
          className="mt-2 text-xs text-bloom-400 hover:text-bloom-600 transition-colors">
          Try a different prompt ↻
        </button>
      </div>

      {/* Text area */}
      <div className="card">
        <textarea
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          placeholder="Write freely here… there are no rules."
          rows={12}
          className="w-full bg-transparent focus:outline-none resize-none text-bloom-800 placeholder:text-bloom-300 leading-relaxed text-base"
        />
      </div>

      <div className="flex items-center gap-4">
        <button onClick={handleSave}
          className="btn-primary flex items-center gap-2 disabled:opacity-60"
          disabled={!entry.trim()}>
          <Save className="w-4 h-4" />
          {saved ? "Saved ✓" : "Save Entry"}
        </button>
        <p className="text-xs text-bloom-300">{entry.length} characters</p>
      </div>

      <p className="text-bloom-300 text-xs">
        💡 Tip: Connect Supabase to save journal entries per user. See <code>src/lib/supabase.ts</code>.
      </p>
    </div>
  );
}
