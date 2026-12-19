"use client";
import { useState } from "react";
import Link from "next/link";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { ChefHat, MapPin, Wallet, ArrowRight, TrendingUp, Clock, Star, Flame } from "lucide-react";
import { DEMO_RECIPES, DEMO_LOCATIONS, DEMO_PRICES } from "@/lib/data/seed-data";

export default function Dashboard() {
  const [selectedLocation, setSelectedLocation] = useState("loc-ibadan");
  const [budget, setBudget] = useState(1500);
  const location = DEMO_LOCATIONS.find(l => l.id === selectedLocation);
  const affordableRecipes = DEMO_RECIPES.filter(r => r.estimated_cost_ngn <= budget).slice(0, 4);
  const recentPrices = DEMO_PRICES.filter(p => p.location_id === selectedLocation).slice(0, 4);

  return (
    <div className="min-h-screen bg-warm-cream pb-20 md:pb-0">
      <Navbar />
      <div className="pt-0 md:pt-20 max-w-6xl mx-auto px-4">
        {/* Hero Banner */}
        <div className="gradient-hero text-white rounded-2xl p-6 mb-6 mt-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/70 text-sm mb-1">Good day, Chef! 👋</p>
              <h1 className="font-display text-2xl md:text-3xl font-bold mb-4">What can I cook today?</h1>
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="bg-white/20 rounded-lg px-3 py-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-soft-orange" />
                  <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}
                    className="bg-transparent text-white text-sm font-medium focus:outline-none">
                    {DEMO_LOCATIONS.map(l => <option key={l.id} value={l.id} className="text-charcoal">{l.city}</option>)}
                  </select>
                </div>
                <div className="bg-white/20 rounded-lg px-3 py-2 flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-soft-orange" />
                  <span className="text-white text-sm font-medium">₦{budget.toLocaleString()}</span>
                </div>
              </div>
              <Link href={`/meal-planner?location=${selectedLocation}&budget=${budget}`}
                className="bg-soft-orange text-charcoal px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2 hover:bg-soft-orange/90 transition-all hover:scale-105 shadow-lg">
                <ChefHat className="w-5 h-5" />
                Find My Meals
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <ChefHat className="w-16 h-16 text-white/20 hidden md:block" />
          </div>
        </div>

        {/* Budget Slider */}
        <div className="bg-white rounded-2xl p-5 mb-6 border border-border">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-charcoal">My Budget</h2>
            <span className="font-bold text-forest-green text-lg">₦{budget.toLocaleString()}</span>
          </div>
          <input type="range" min={500} max={5000} step={100} value={budget} onChange={e => setBudget(Number(e.target.value))}
            className="w-full accent-forest-green" />
          <div className="flex justify-between text-xs text-charcoal/50 mt-1">
            <span>₦500</span><span>₦5,000</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Affordable Meals */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-charcoal flex items-center gap-2"><Flame className="w-5 h-5 text-soft-orange" />Affordable Meals</h2>
              <Link href="/recipes" className="text-forest-green text-sm font-medium hover:underline">See all</Link>
            </div>
            <div className="space-y-3">
              {affordableRecipes.length === 0 && (
                <p className="text-charcoal/50 text-sm">No meals match your budget. Try increasing it.</p>
              )}
              {affordableRecipes.map(recipe => (
                <Link key={recipe.id} href={`/recipes/${recipe.slug}`}
                  className="bg-white rounded-xl p-4 border border-border flex items-center gap-4 hover:shadow-md transition-shadow block">
                  <div className="w-14 h-14 bg-fresh-green/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {recipe.category === "breakfast" ? "🍳" : recipe.category === "lunch" ? "🍚" : "🫕"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-charcoal text-sm truncate">{recipe.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-forest-green font-bold text-sm">₦{recipe.estimated_cost_ngn.toLocaleString()}</span>
                      <span className="text-charcoal/50 text-xs flex items-center gap-1"><Clock className="w-3 h-3" />{recipe.prep_time_minutes + recipe.cook_time_minutes}min</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${recipe.difficulty === "easy" ? "bg-fresh-green/20 text-forest-green" : "bg-soft-orange/20 text-soft-orange"}`}>{recipe.difficulty}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-charcoal/30 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Price Highlights */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-charcoal flex items-center gap-2"><TrendingUp className="w-5 h-5 text-fresh-green" />Market Prices in {location?.city}</h2>
              <Link href="/ingredients" className="text-forest-green text-sm font-medium hover:underline">See all</Link>
            </div>
            <div className="space-y-3">
              {recentPrices.map(price => (
                <div key={price.id} className="bg-white rounded-xl p-4 border border-border flex items-center justify-between">
                  <div>
                    <p className="font-medium text-charcoal text-sm capitalize">{price.ingredient_id.replace("ing-", "").replace("-", " ")}</p>
                    <p className="text-xs text-charcoal/50">{price.quantity} {price.unit} · {price.vendor}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-forest-green">₦{price.price.toLocaleString()}</p>
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Estimated</span>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/community" className="mt-4 w-full bg-forest-green/10 text-forest-green rounded-xl p-3 text-sm font-semibold text-center hover:bg-forest-green/20 transition-colors block">
              + Report a Market Price
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[
            { href: "/meal-planner", label: "Meal Planner", emoji: "🍽️", color: "bg-forest-green" },
            { href: "/recipes?filter=hostel", label: "Hostel Meals", emoji: "🏠", color: "bg-fresh-green" },
            { href: "/ingredients", label: "Check Prices", emoji: "💰", color: "bg-soft-orange" },
            { href: "/community", label: "Community", emoji: "👥", color: "bg-charcoal" },
          ].map(item => (
            <Link key={item.href} href={item.href}
              className={`${item.color} text-white rounded-2xl p-4 text-center hover:opacity-90 transition-opacity`}>
              <div className="text-3xl mb-2">{item.emoji}</div>
              <p className="font-semibold text-sm">{item.label}</p>
            </Link>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
