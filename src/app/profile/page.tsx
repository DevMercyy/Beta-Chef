"use client";
import { useState } from "react";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { User, MapPin, Wallet, Heart, LogIn, Star, TrendingUp } from "lucide-react";
import Link from "next/link";
import { DEMO_LOCATIONS, EQUIPMENT_OPTIONS, DIETARY_OPTIONS } from "@/lib/data/seed-data";

export default function ProfilePage() {
  const [isLoggedIn] = useState(false);
  const [location, setLocation] = useState("loc-ibadan");
  const [budget, setBudget] = useState(2000);
  const [dietary, setDietary] = useState<string[]>([]);

  if (!isLoggedIn) return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-md mx-auto px-4 text-center py-20">
        <div className="w-20 h-20 bg-forest-green/10 rounded-full flex items-center justify-center mx-auto mb-6"><User className="w-10 h-10 text-forest-green" /></div>
        <h1 className="font-display text-2xl font-bold text-charcoal mb-3">Your Profile</h1>
        <p className="text-charcoal/60 mb-8">Sign in to save recipes, track your meal history and contribute to the community.</p>
        <div className="space-y-3">
          <Link href="/login" className="w-full bg-forest-green text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-forest-green/90 transition-colors"><LogIn className="w-5 h-5" />Sign In</Link>
          <Link href="/register" className="w-full bg-white text-forest-green border-2 border-forest-green py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-forest-green/5 transition-colors">Create Account</Link>
        </div>
        <p className="text-xs text-charcoal/40 mt-6">You can still use the Meal Planner and browse recipes without an account.</p>
      </div>
      <BottomNav />
    </div>
  );

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-2xl mx-auto px-4">
        <div className="gradient-hero rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center"><User className="w-8 h-8" /></div>
            <div><h1 className="font-display text-xl font-bold">Student User</h1><p className="text-white/70 text-sm">student@university.edu.ng</p></div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[{ label: "Recipes Saved", value: "0" }, { label: "Prices Reported", value: "0" }, { label: "Reputation", value: "0" }].map(s => (
              <div key={s.label} className="bg-white/15 rounded-xl p-3 text-center"><p className="font-bold text-soft-orange text-xl">{s.value}</p><p className="text-xs text-white/60">{s.label}</p></div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-display font-bold text-charcoal mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-forest-green" />Preferred Location</h2>
            <select value={location} onChange={e => setLocation(e.target.value)} className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-forest-green">
              {DEMO_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.city}, {l.state}</option>)}
            </select>
          </div>
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-display font-bold text-charcoal mb-4 flex items-center gap-2"><Wallet className="w-5 h-5 text-soft-orange" />Default Budget</h2>
            <div className="flex items-center gap-4">
              <input type="number" value={budget} onChange={e => setBudget(Number(e.target.value))} className="flex-1 border border-border rounded-xl px-4 py-3 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-forest-green" />
              <span className="font-bold text-charcoal">NGN</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-display font-bold text-charcoal mb-4 flex items-center gap-2"><Heart className="w-5 h-5 text-red-400" />Dietary Preferences</h2>
            <div className="flex flex-wrap gap-2">
              {DIETARY_OPTIONS.map(d => (
                <button key={d.id} onClick={() => setDietary(p => p.includes(d.id) ? p.filter(x => x !== d.id) : [...p, d.id])}
                  className={`text-sm px-4 py-2 rounded-xl font-medium transition-colors ${dietary.includes(d.id) ? "bg-forest-green text-white" : "bg-muted text-charcoal hover:bg-forest-green/10"}`}>{d.label}</button>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-display font-bold text-charcoal mb-3 flex items-center gap-2"><Star className="w-5 h-5 text-soft-orange" />Saved Recipes</h2>
            <p className="text-charcoal/50 text-sm">No saved recipes yet. Heart a recipe to save it here.</p>
            <Link href="/recipes" className="mt-3 inline-block text-forest-green text-sm font-semibold hover:underline">Browse Recipes →</Link>
          </div>
          <div className="bg-white rounded-2xl border border-border p-5">
            <h2 className="font-display font-bold text-charcoal mb-3 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-fresh-green" />My Price Contributions</h2>
            <p className="text-charcoal/50 text-sm">No contributions yet. Help the community by reporting a market price.</p>
            <Link href="/community" className="mt-3 inline-block text-forest-green text-sm font-semibold hover:underline">Report a Price →</Link>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
