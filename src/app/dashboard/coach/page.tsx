"use client";
import { useState } from "react";
import { Sparkles, Send } from "lucide-react";

const suggestedQuestions = [
  "How do I build a consistent morning routine?",
  "I feel overwhelmed — what should I do first?",
  "Help me create a simple self-care plan",
  "What are some 5-minute mindfulness exercises?",
];

type Msg = { role: "user" | "coach"; text: string };

// Simple static responses — replace with an AI API call for real coaching
function getCoachReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("morning")) return "Start small: just 3 things each morning — hydrate, move for 5 minutes, and set one intention. Build from there. 🌅";
  if (q.includes("overwhelm") || q.includes("overwhelmed")) return "Pause. Take 3 slow breaths. Then write down just ONE thing you can do in the next 10 minutes. Action breaks overwhelm. 💚";
  if (q.includes("self-care")) return "Self-care doesn't have to be elaborate. Try: sleep 7–8 hours, move daily, eat one nourishing meal, and schedule 15 minutes of quiet just for you. 🌿";
  if (q.includes("mindful")) return "Try box breathing: inhale 4 counts, hold 4, exhale 4, hold 4. Repeat 4 times. Simple and effective anywhere. 🧘";
  return "That's a great question. Remember: progress over perfection. What's one tiny step you could take today? 🌱";
}

export default function CoachPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "coach", text: "Hi there 🌸 I'm your Bloom Coach. Ask me anything about wellness, habits, or how you're feeling today." }
  ]);
  const [input, setInput] = useState("");

  function send(text?: string) {
    const msg = text ?? input;
    if (!msg.trim()) return;
    const reply = getCoachReply(msg);
    setMessages((m) => [
      ...m,
      { role: "user", text: msg },
      { role: "coach", text: reply },
    ]);
    setInput("");
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-bloom-900 flex items-center gap-2">
          <Sparkles className="w-7 h-7 text-bloom-500" /> Bloom Coach
        </h1>
        <p className="text-bloom-500 text-sm mt-1">Your personal wellness guide</p>
      </div>

      {/* Suggested questions */}
      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((q) => (
          <button key={q} onClick={() => send(q)}
            className="text-xs bg-bloom-100 text-bloom-700 rounded-full px-3 py-1.5 hover:bg-bloom-200 transition-colors">
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-xs md:max-w-md rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === "user"
                ? "bg-bloom-600 text-white rounded-br-none"
                : "bg-white border border-bloom-100 text-bloom-800 rounded-bl-none shadow-sm"
            }`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask your coach…"
          className="flex-1 border border-bloom-200 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-white text-sm"
        />
        <button onClick={() => send()} disabled={!input.trim()}
          className="bg-bloom-600 text-white rounded-full p-2.5 hover:bg-bloom-700 transition-colors disabled:opacity-40">
          <Send className="w-4 h-4" />
        </button>
      </div>

      <p className="text-bloom-300 text-xs">
        💡 Connect an AI API (OpenAI, Claude) in <code>src/app/dashboard/coach/page.tsx</code> for real coaching.
      </p>
    </div>
  );
}
