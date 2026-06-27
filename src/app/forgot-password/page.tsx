"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setSent(true);
    setLoading(false);
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-bloom-900 text-center mb-2">Reset password</h1>
        <p className="text-bloom-500 text-center mb-8">Enter your email and we&apos;ll send a reset link.</p>

        {sent ? (
          <div className="card text-center">
            <p className="text-bloom-700 mb-4">✅ Check your email for a password reset link.</p>
            <Link href="/login" className="text-bloom-600 hover:underline text-sm">Back to Login</Link>
          </div>
        ) : (
          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-bloom-700 mb-1">Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full border border-bloom-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-bloom-400 bg-bloom-50" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full text-center disabled:opacity-60">
                {loading ? "Sending…" : "Send Reset Link"}
              </button>
            </form>
            <p className="text-center mt-4 text-sm">
              <Link href="/login" className="text-bloom-600 hover:underline">Back to Login</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
