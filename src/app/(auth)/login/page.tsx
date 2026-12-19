"use client";
import { useState } from "react";
import Link from "next/link";
import { ChefHat, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.href = "/dashboard";
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Login failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-forest-green rounded-xl flex items-center justify-center"><ChefHat className="w-6 h-6 text-white" /></div>
            <span className="font-display font-bold text-2xl text-forest-green">Beta Chef</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-charcoal">Welcome back</h1>
          <p className="text-charcoal/60 mt-1">Sign in to your account</p>
        </div>
        <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
          {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm mb-4">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-charcoal/70 mb-1 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-charcoal/40" />
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-charcoal/70 mb-1 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-charcoal/40" />
                <input type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-charcoal/40 hover:text-charcoal">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-forest-green text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-forest-green/90 transition-colors disabled:opacity-60">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Signing in…</> : "Sign In"}
            </button>
          </form>
          <div className="mt-6 text-center text-sm text-charcoal/60">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-forest-green font-semibold hover:underline">Create one free</Link>
          </div>
          <div className="mt-3 text-center">
            <Link href="/meal-planner" className="text-xs text-charcoal/40 hover:text-charcoal">Continue without account →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
