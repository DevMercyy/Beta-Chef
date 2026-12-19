"use client";
import { use, useState } from "react";
import Link from "next/link";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { ArrowLeft, TrendingUp, MapPin, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { DEMO_INGREDIENTS, DEMO_PRICES, DEMO_LOCATIONS } from "@/lib/data/seed-data";
import { useGemini } from "@/hooks/useGemini";

export default function IngredientDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const ingredient = DEMO_INGREDIENTS.find(i => i.slug === slug);
  const [selectedLocation, setSelectedLocation] = useState("loc-ibadan");
  const [substitutions, setSubstitutions] = useState<unknown[]>([]);
  const { loading, getSubstitutions } = useGemini();

  if (!ingredient) return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center">
      <div className="text-center"><p className="text-2xl mb-4">🥬</p><p className="font-medium text-charcoal">Ingredient not found</p><Link href="/ingredients" className="text-forest-green hover:underline mt-2 block">← Back</Link></div>
    </div>
  );

  const prices = DEMO_PRICES.filter(p => p.ingredient_id === ingredient.id && p.location_id === selectedLocation);
  const allPrices = DEMO_PRICES.filter(p => p.ingredient_id === ingredient.id);
  const locationName = DEMO_LOCATIONS.find(l => l.id === selectedLocation)?.city;

  const handleGetSubstitutions = async () => {
    const subs = await getSubstitutions(ingredient.name, locationName);
    if (subs) setSubstitutions(Array.isArray(subs) ? subs : []);
  };

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-3xl mx-auto px-4">
        <Link href="/ingredients" className="inline-flex items-center gap-2 text-charcoal/60 hover:text-forest-green text-sm mb-4"><ArrowLeft className="w-4 h-4" />Back to Prices</Link>
        <div className="gradient-hero rounded-2xl text-white p-6 mb-6">
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full capitalize font-medium">{ingredient.category.replace("_"," ")}</span>
          <h1 className="font-display text-2xl font-bold mt-3 mb-1">{ingredient.name}</h1>
          <p className="text-white/70 text-sm">{ingredient.description}</p>
          <p className="text-xs text-white/50 mt-2">Common units: {ingredient.common_units.join(", ")}</p>
        </div>

        {/* Location selector */}
        <div className="bg-white rounded-2xl border border-border p-4 mb-5 flex items-center gap-3">
          <MapPin className="w-5 h-5 text-forest-green flex-shrink-0" />
          <select value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)} className="flex-1 text-sm font-medium text-charcoal focus:outline-none">
            {DEMO_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.city}, {l.state}</option>)}
          </select>
        </div>

        {/* Prices for location */}
        <h2 className="font-display font-bold text-lg text-charcoal mb-3 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-fresh-green" />Prices in {locationName}</h2>
        {prices.length > 0 ? (
          <div className="space-y-3 mb-6">
            {prices.map(p => (
              <div key={p.id} className="bg-white rounded-xl border border-border p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-charcoal">₦{p.price.toLocaleString()} / {p.quantity} {p.unit}</p>
                  <p className="text-xs text-charcoal/50">{p.vendor} · {p.market}</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">Estimated</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-border p-6 text-center text-charcoal/50 mb-6">
            <p className="text-sm">No prices yet for {locationName}.</p>
            <Link href="/community" className="text-forest-green text-sm font-semibold hover:underline mt-1 block">Be first to report →</Link>
          </div>
        )}

        {/* Price comparison across cities */}
        <h2 className="font-display font-bold text-lg text-charcoal mb-3">Price Comparison</h2>
        <div className="bg-white rounded-2xl border border-border p-5 mb-6">
          {allPrices.length > 0 ? allPrices.map(p => {
            const loc = DEMO_LOCATIONS.find(l => l.id === p.location_id);
            return (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-sm text-charcoal font-medium">{loc?.city}</span>
                <div className="text-right">
                  <span className="font-bold text-forest-green">₦{p.price.toLocaleString()}</span>
                  <span className="text-xs text-charcoal/40 ml-1">/ {p.quantity} {p.unit}</span>
                </div>
              </div>
            );
          }) : <p className="text-sm text-charcoal/50 text-center">No comparison data available yet.</p>}
          <p className="text-xs text-charcoal/40 mt-3 flex items-start gap-1"><AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />Estimated prices for illustration. Actual prices may vary.</p>
        </div>

        {/* AI Substitutions */}
        <div className="bg-white rounded-2xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg text-charcoal">Cheaper Alternatives</h2>
            <button onClick={handleGetSubstitutions} disabled={loading}
              className="bg-forest-green text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-forest-green/90 transition-colors disabled:opacity-60">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? "Finding…" : "Find Alternatives"}
            </button>
          </div>
          {substitutions.length > 0 ? (
            <div className="space-y-3">
              {(substitutions as Array<{ substitute_ingredient: string; approximate_price_ngn: number; estimated_savings_ngn: number; taste_impact: string; explanation: string; availability: string }>).map((s, i) => (
                <div key={i} className="bg-muted rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-charcoal">{s.substitute_ingredient}</p>
                    <div className="text-right">
                      <p className="font-bold text-forest-green">₦{s.approximate_price_ngn?.toLocaleString()}</p>
                      {s.estimated_savings_ngn > 0 && <p className="text-xs text-green-600">Save ₦{s.estimated_savings_ngn?.toLocaleString()}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-charcoal/60">{s.explanation}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">Taste impact: {s.taste_impact}</span>
                    <span className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full">{s.availability}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-charcoal/50">Click &quot;Find Alternatives&quot; to get AI-powered cheaper substitutes for {ingredient.name}.</p>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
