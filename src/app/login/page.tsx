"use client";
import Link from "next/link";
import { useState } from "react";
import { Flower } from "lucide-react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-bloom-100 rounded-full mb-3">
            <Flower className="w-6 h-6 text-bloom-600" />
          </div>
          <h1 className="text-2xl font-bold text-bloom-900">Welcome back</h1>
          <p className="text-bloom-500 mt-1">Log in to your Asa Blooms account</p>
        </div>

        <div className="card">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-bloom-700 mb-1">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-bloom-700 mb-1">Password</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50" />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading}
              className="btn-primary w-full text-center disabled:opacity-60">
              {loading ? "Logging in…" : "Log In"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-bloom-500">
            <Link href="/forgot-password" className="hover:text-bloom-700 transition-colors">
              Forgot password?
            </Link>
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-bloom-500">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-bloom-700 font-medium hover:underline">Sign up free</Link>
        </p>
      </div>
    </div>
  );
}
