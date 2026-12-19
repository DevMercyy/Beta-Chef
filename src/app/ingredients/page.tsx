"use client";
import { useState } from "react";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { Search, MapPin, TrendingUp, AlertCircle, RefreshCw } from "lucide-react";
import { DEMO_INGREDIENTS, DEMO_PRICES, DEMO_LOCATIONS } from "@/lib/data/seed-data";

const SOURCE_LABELS: Record<string, { label: string; color: string }> = {
  online_retail: { label: "Online Store", color: "bg-blue-100 text-blue-700" },
  community_report: { label: "Community", color: "bg-purple-100 text-purple-700" },
  estimated: { label: "Estimated", color: "bg-yellow-100 text-yellow-700" },
  verified_vendor: { label: "Verified", color: "bg-green-100 text-green-700" },
  physical_market: { label: "Market", color: "bg-orange-100 text-orange-700" },
  delivery_platform: { label: "Delivery listing", color: "bg-blue-100 text-blue-700" },
};

const CATEGORIES = ["all","grains","vegetables","fruits","meat","fish","legumes","tubers","cooking_oils","spices","dairy"];

export default function IngredientsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("loc-ibadan");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPrices, setAiPrices] = useState<typeof DEMO_PRICES>([]);
  const [priceError, setPriceError] = useState("");

  const filteredIngredients = DEMO_INGREDIENTS.filter(ing => {
    if (search && !ing.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "all" && ing.category !== category) return false;
    return true;
  });

  const getPricesForIngredient = (ingId: string) => {
    const all = [...DEMO_PRICES, ...aiPrices].filter(p => p.ingredient_id === ingId && p.location_id === location);
    return all;
  };

  const fetchAIPrices = async () => {
    setAiLoading(true);
    setPriceError("");
    try {
      const res = await fetch("/api/ingredients", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ location_id: location }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not search for current listings.");
      setAiPrices(data.prices ?? []);
      if (!data.prices?.length) setPriceError("No current price listings with source links were found. Existing illustrative estimates are shown separately.");
    } catch (error) {
      setPriceError(error instanceof Error ? error.message : "Could not search for current listings.");
    }
    finally { setAiLoading(false); }
  };

  const locationName = DEMO_LOCATIONS.find(l => l.id === location)?.city;

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-forest-green flex items-center gap-2"><TrendingUp className="w-7 h-7" />Ingredient Prices</h1>
          <p className="text-charcoal/60 mt-1">Real-time ingredient prices from Nigerian markets.</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl p-4 border border-border mb-6 space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-charcoal/40" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ingredients…"
                className="w-full pl-9 pr-4 py-2.5 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
            </div>
            <div className="flex items-center gap-2 bg-muted rounded-xl px-3">
              <MapPin className="w-4 h-4 text-forest-green" />
              <select value={location} onChange={e => setLocation(e.target.value)} className="bg-transparent text-sm font-medium text-charcoal focus:outline-none py-2.5">
                {DEMO_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.city}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`flex-shrink-0 text-xs px-3 py-2 rounded-xl font-semibold capitalize transition-colors ${category === c ? "bg-forest-green text-white" : "bg-muted text-charcoal hover:bg-forest-green/10"}`}>
                {c.replace("_"," ")}
              </button>
            ))}
          </div>
          <button onClick={fetchAIPrices} disabled={aiLoading}
            className="flex items-center gap-2 bg-forest-green/10 text-forest-green px-4 py-2 rounded-xl text-sm font-semibold hover:bg-forest-green/20 transition-colors disabled:opacity-50">
            <RefreshCw className={`w-4 h-4 ${aiLoading ? "animate-spin" : ""}`} />
            {aiLoading ? "Searching web listings…" : `Search Prices for ${locationName}`}
          </button>
          {priceError && <p role="status" className="text-sm text-charcoal/70">{priceError}</p>}
        </div>

        <div className="bg-soft-orange/10 border border-soft-orange/20 rounded-xl p-3 mb-6 flex items-start gap-2 text-sm text-charcoal">
          <AlertCircle className="w-4 h-4 text-soft-orange flex-shrink-0 mt-0.5" />
          <span>Search-backed listings are <strong>unverified</strong> and may not reflect current stock or prices. Open the source listing to confirm before buying. Existing sample prices are illustrative estimates.</span>
        </div>

        {/* Ingredient Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredIngredients.map(ing => {
            const prices = getPricesForIngredient(ing.id);
            const lowestPrice = prices.length > 0 ? Math.min(...prices.map(p => p.price)) : null;
            return (
              <div key={ing.id} className="bg-white rounded-2xl border border-border p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display font-bold text-charcoal">{ing.name}</h3>
                    <span className="text-xs bg-muted text-charcoal/60 px-2 py-1 rounded-full capitalize font-medium">{ing.category.replace("_"," ")}</span>
                  </div>
                  {lowestPrice && <div className="text-right"><p className="font-bold text-forest-green text-lg">₦{lowestPrice.toLocaleString()}</p><p className="text-xs text-charcoal/40">from</p></div>}
                </div>
                {prices.length > 0 ? (
                  <div className="space-y-2">
                    {prices.map(p => {
                      const src = SOURCE_LABELS[p.source_type] ?? SOURCE_LABELS.estimated;
                      return (
                        <div key={p.id} className="flex items-center justify-between bg-muted rounded-xl px-3 py-2">
                          <div>
                            <p className="text-sm font-medium text-charcoal">₦{p.price.toLocaleString()} / {p.quantity} {p.unit}</p>
                            <p className="text-xs text-charcoal/50">
                              {p.source_url ? <a href={p.source_url} target="_blank" rel="noreferrer" className="underline">{p.vendor ?? "Open source listing"}</a> : p.vendor ?? "Unknown vendor"}
                            </p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${src.color}`}>{src.label}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-charcoal/40 italic">No prices available for {locationName} yet. <span className="text-forest-green cursor-pointer hover:underline">Be the first to report →</span></p>
                )}
                <p className="text-xs text-charcoal/40 mt-2">Common units: {ing.common_units.join(", ")}</p>
              </div>
            );
          })}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
