"use client";
import Link from "next/link";
import { ChefHat, MapPin, Wallet, Users, Star, ArrowRight, Sparkles, TrendingDown, Search } from "lucide-react";

const FEATURES = [
  { icon: Wallet, title: "Budget-First Planning", desc: "Enter your budget in naira and get meals you can actually afford right now." },
  { icon: MapPin, title: "Hyper-Local Prices", desc: "Ingredient prices from Ibadan, Lagos, Abeokuta and more — updated from real markets." },
  { icon: Sparkles, title: "Gemini AI Engine", desc: "Google Gemini Flash understands Nigerian food and generates smart meal plans instantly." },
  { icon: TrendingDown, title: "Smart Substitutions", desc: "Find cheaper alternatives for expensive ingredients without sacrificing taste." },
  { icon: Users, title: "Community Prices", desc: "Students report live market prices from their own neighbourhoods." },
  { icon: Search, title: "Recipe Library", desc: "Hundreds of Nigerian recipes filtered by budget, equipment and prep time." },
];

const STEPS = [
  { step: "1", text: "Enter your budget in naira" },
  { step: "2", text: "Select your location" },
  { step: "3", text: "Add ingredients you already have" },
  { step: "4", text: "Get AI-powered meal recommendations" },
];

const STATS = [
  { value: "₦500", label: "Meals from" },
  { value: "50+", label: "Nigerian recipes" },
  { value: "5", label: "Cities covered" },
  { value: "100%", label: "Student-focused" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-warm-cream">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-forest-green rounded-lg flex items-center justify-center">
              <ChefHat className="w-5 h-5 text-warm-cream" />
            </div>
            <span className="font-display font-bold text-xl text-forest-green">Beta Chef</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-charcoal">
            <Link href="/recipes" className="hover:text-forest-green transition-colors">Recipes</Link>
            <Link href="/ingredients" className="hover:text-forest-green transition-colors">Prices</Link>
            <Link href="/community" className="hover:text-forest-green transition-colors">Community</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-forest-green hover:underline">Login</Link>
            <Link href="/meal-planner" className="bg-forest-green text-warm-cream px-4 py-2 rounded-lg text-sm font-semibold hover:bg-forest-green/90 transition-colors">
              Start Cooking
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 gradient-hero text-white">
        <div className="max-w-6xl mx-auto text-center py-16">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-soft-orange" />
            Powered by Google Gemini Flash
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Cook Smart.<br />
            <span className="text-soft-orange">Eat Better.</span><br />
            Spend Less.
          </h1>
          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-10">
            Beta Chef tells Nigerian students exactly what they can cook with the money they have — using real local ingredient prices, AI recipe intelligence and community market data.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/meal-planner" className="bg-soft-orange text-charcoal px-8 py-4 rounded-xl font-bold text-lg hover:bg-soft-orange/90 transition-all hover:scale-105 inline-flex items-center gap-2 justify-center shadow-lg">
              What Can I Cook Today?
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/recipes" className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/30 transition-all inline-flex items-center gap-2 justify-center">
              Browse Recipes
            </Link>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-bold text-soft-orange">{s.value}</div>
                <div className="text-white/70 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-forest-green mb-12">How Beta Chef Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {STEPS.map(s => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 bg-forest-green rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">{s.step}</div>
                <p className="text-charcoal font-medium">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo CTA */}
      <section className="py-12 px-4 bg-soft-orange/10 border-y border-soft-orange/20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-soft-orange/20 rounded-full px-4 py-1 text-sm font-semibold text-charcoal mb-4">
            🎓 Demo Scenario
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-forest-green mb-4">
            Student in Ibadan · ₦1,500 budget · Lunchtime
          </h2>
          <p className="text-charcoal/70 mb-6">
            Has rice and vegetable oil already. Beta Chef finds real ingredient prices, runs Gemini AI and returns 3 affordable meal options in seconds.
          </p>
          <Link href="/meal-planner?demo=true" className="bg-forest-green text-warm-cream px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-forest-green/90 transition-all hover:scale-105">
            <ChefHat className="w-5 h-5" />
            Try the Demo
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-center text-forest-green mb-12">Everything a Student Needs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-forest-green/10 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-forest-green" />
                </div>
                <h3 className="font-display font-bold text-lg text-charcoal mb-2">{f.title}</h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 gradient-hero text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to eat smarter?</h2>
          <p className="text-white/80 mb-8">Join Nigerian students making better food decisions every day.</p>
          <Link href="/register" className="bg-soft-orange text-charcoal px-10 py-4 rounded-xl font-bold text-lg hover:bg-soft-orange/90 transition-all hover:scale-105 inline-flex items-center gap-2">
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white/60 py-8 px-4 text-center text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <ChefHat className="w-4 h-4 text-fresh-green" />
          <span className="font-display font-bold text-white">Beta Chef</span>
        </div>
        <p>Cook Smart. Eat Better. Spend Less. · Built for Nigerian students · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
