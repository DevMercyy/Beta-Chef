"use client";
import { useState } from "react";
import Link from "next/link";
import { ChefHat, Mail, Lock, User, Loader2 } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { full_name: form.name } } });
      if (error) throw error;
      setSuccess(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  if (success) return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-5xl mb-4">🎉</div>
        <h1 className="font-display text-2xl font-bold text-forest-green mb-3">Account Created!</h1>
        <p className="text-charcoal/60 mb-6">Check your email to confirm your account, then sign in.</p>
        <Link href="/login" className="bg-forest-green text-white px-8 py-3 rounded-xl font-semibold hover:bg-forest-green/90 transition-colors">Sign In</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-forest-green rounded-xl flex items-center justify-center"><ChefHat className="w-6 h-6 text-white" /></div>
            <span className="font-display font-bold text-2xl text-forest-green">Beta Chef</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-charcoal">Create your account</h1>
          <p className="text-charcoal/60 mt-1">Join thousands of Nigerian students cooking smarter</p>
        </div>
        <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
          {error && <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm mb-4">{error}</div>}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-charcoal/70 mb-1 block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-charcoal/40" />
                <input required value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} placeholder="Your name"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-charcoal/70 mb-1 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-charcoal/40" />
                <input type="email" required value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} placeholder="you@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-charcoal/70 mb-1 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-charcoal/40" />
                <input type="password" required minLength={8} value={form.password} onChange={e => setForm(p => ({...p, password: e.target.value}))} placeholder="At least 8 characters"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-forest-green text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-forest-green/90 transition-colors disabled:opacity-60">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Creating account…</> : "Create Account"}
            </button>
          </form>
          <div className="mt-6 text-center text-sm text-charcoal/60">
            Already have an account?{" "}
            <Link href="/login" className="text-forest-green font-semibold hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
