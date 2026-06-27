"use client";
import Link from "next/link";
import { useState } from "react";
import { Flower } from "lucide-react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
    }
  }

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center card max-w-md w-full">
          <Flower className="w-12 h-12 text-bloom-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-bloom-900 mb-2">Check your email 🌸</h2>
          <p className="text-bloom-600">
            We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account, then log in.
          </p>
          <Link href="/login" className="btn-primary mt-6 inline-block">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-bloom-100 rounded-full mb-3">
            <Flower className="w-6 h-6 text-bloom-600" />
          </div>
          <h1 className="text-2xl font-bold text-bloom-900">Start blooming today</h1>
          <p className="text-bloom-500 mt-1">Create your free account — no credit card needed</p>
        </div>

        <div className="card">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-bloom-700 mb-1">Full name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-bloom-700 mb-1">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-bloom-700 mb-1">Password</label>
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50" />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading}
              className="btn-primary w-full text-center disabled:opacity-60">
              {loading ? "Creating account…" : "Create Free Account"}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-sm text-bloom-500">
          Already have an account?{" "}
          <Link href="/login" className="text-bloom-700 font-medium hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
