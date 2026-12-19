"use client";
import { useState } from "react";
import Link from "next/link";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { Search, Clock, ChefHat, Filter, Flame } from "lucide-react";
import { DEMO_RECIPES, BUDGET_CATEGORIES } from "@/lib/data/seed-data";

const CATEGORIES = ["all","breakfast","lunch","dinner","hostel_friendly","quick_meal","high_protein","one_pot"];

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [maxBudget, setMaxBudget] = useState(999999);
  const [hostelOnly, setHostelOnly] = useState(false);

  const filtered = DEMO_RECIPES.filter(r => {
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !r.tags.some(t => t.includes(search.toLowerCase()))) return false;
    if (category !== "all" && r.category !== category && !(category === "hostel_friendly" && r.is_hostel_friendly)) return false;
    if (r.estimated_cost_ngn > maxBudget) return false;
    if (hostelOnly && !r.is_hostel_friendly) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-forest-green flex items-center gap-2"><ChefHat className="w-7 h-7" />Recipe Library</h1>
          <p className="text-charcoal/60 mt-1">Discover affordable Nigerian meals for every budget.</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-2xl p-4 border border-border mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-charcoal/40" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search recipes…"
              className="w-full pl-10 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {BUDGET_CATEGORIES.map(b => (
              <button key={b.label} onClick={() => setMaxBudget(maxBudget === b.max ? 999999 : b.max)}
                className={`flex-shrink-0 text-xs px-3 py-2 rounded-xl font-semibold transition-colors ${maxBudget === b.max ? "bg-forest-green text-white" : "bg-muted text-charcoal hover:bg-forest-green/10"}`}>
                {b.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`flex-shrink-0 text-xs px-3 py-2 rounded-xl font-semibold capitalize transition-colors ${category === c ? "bg-soft-orange text-charcoal" : "bg-muted text-charcoal hover:bg-soft-orange/10"}`}>
                {c.replace("_", " ")}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={hostelOnly} onChange={e => setHostelOnly(e.target.checked)} className="accent-forest-green w-4 h-4" />
            <span className="text-sm font-medium text-charcoal">🏠 Hostel-friendly only</span>
          </label>
        </div>

        <p className="text-sm text-charcoal/50 mb-4">{filtered.length} recipe{filtered.length !== 1 ? "s" : ""} found</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(recipe => (
            <Link key={recipe.id} href={`/recipes/${recipe.slug}`}
              className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="h-36 gradient-hero flex items-center justify-center text-5xl">
                {recipe.category === "breakfast" ? "🍳" : recipe.category === "lunch" ? "🍚" : recipe.category === "dinner" ? "🫕" : "🥘"}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-bold text-charcoal group-hover:text-forest-green transition-colors leading-tight">{recipe.name}</h3>
                  <span className="font-bold text-forest-green text-sm flex-shrink-0 ml-2">₦{recipe.estimated_cost_ngn.toLocaleString()}</span>
                </div>
                <p className="text-xs text-charcoal/60 line-clamp-2 mb-3">{recipe.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 text-xs text-charcoal/50">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{recipe.prep_time_minutes + recipe.cook_time_minutes}min</span>
                    <span className={`px-2 py-0.5 rounded-full font-medium ${recipe.difficulty === "easy" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{recipe.difficulty}</span>
                  </div>
                  {recipe.is_hostel_friendly && <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium">🏠 Hostel</span>}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {recipe.tags.slice(0,3).map(t => <span key={t} className="text-xs text-forest-green/70 bg-fresh-green/10 px-2 py-0.5 rounded-full">{t}</span>)}
                </div>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16 text-charcoal/50">
              <Flame className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No recipes match your filters.</p>
              <p className="text-sm mt-1">Try a higher budget or different category.</p>
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
