"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { ChefHat, Loader2, Plus, X, MapPin, Wallet, Users, Clock, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { DEMO_LOCATIONS, EQUIPMENT_OPTIONS, DIETARY_OPTIONS } from "@/lib/data/seed-data";

interface Ingredient { name: string }
interface Step { step_number: number; instruction: string; duration_minutes?: number }
interface IngItem { ingredient_name: string; quantity: number; unit: string; estimated_cost: number; already_available: boolean }
interface Recommendation {
  recipe_name: string; description: string; estimated_total_cost: number; cost_per_serving: number;
  prep_time_minutes: number; cook_time_minutes: number; difficulty: string; tags: string[];
  ingredients: IngItem[]; steps: Step[]; missing_ingredients: { name: string; cost: number; unit: string }[];
  remaining_budget: number; confidence: string; price_data_complete: boolean; notes: string;
}
interface ResearchSource { title: string; url: string }

function MealPlannerInner() {
  const params = useSearchParams();
  const [budget, setBudget] = useState(Number(params.get("budget") ?? 1500));
  const [location, setLocation] = useState(params.get("location") ?? "loc-ibadan");
  const [servings, setServings] = useState(1);
  const [ingredientInput, setIngredientInput] = useState("");
  const [myIngredients, setMyIngredients] = useState<Ingredient[]>([]);
  const [equipment, setEquipment] = useState<string[]>(["gas_cooker"]);
  const [dietary, setDietary] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Recommendation[]>([]);
  const [sources, setSources] = useState<ResearchSource[]>([]);
  const [selected, setSelected] = useState<Recommendation | null>(null);
  const [error, setError] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const isDemo = params.get("demo") === "true";

  const addIngredient = () => {
    if (ingredientInput.trim()) {
      setMyIngredients(p => [...p, { name: ingredientInput.trim() }]);
      setIngredientInput("");
    }
  };

  const toggleEquipment = (id: string) => setEquipment(p => p.includes(id) ? p.filter(e => e !== id) : [...p, id]);
  const toggleDietary = (id: string) => setDietary(p => p.includes(id) ? p.filter(d => d !== id) : [...p, id]);

  const handleSubmit = async () => {
    setLoading(true); setError(""); setResults([]); setSources([]); setSelected(null);
    try {
      const res = await fetch("/api/meal-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ budget_ngn: budget, location_id: location, servings, available_ingredients: myIngredients.map(i => i.name), equipment, dietary_preferences: dietary }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResults(data.recommendations ?? []);
      setSources(data.sources ?? []);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to generate recommendations. Please try again.");
    } finally { setLoading(false); }
  };

  const confidenceColor = (c: string) => c === "high" ? "text-green-600" : c === "medium" ? "text-yellow-600" : "text-orange-500";

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-forest-green flex items-center gap-2">
            <ChefHat className="w-7 h-7" /> Smart Meal Planner
          </h1>
          <p className="text-charcoal/60 mt-1">Tell us your situation — we'll find what you can cook.</p>
          {isDemo && (
            <div className="mt-3 bg-soft-orange/10 border border-soft-orange/30 rounded-xl p-3 flex items-center gap-2 text-sm text-charcoal">
              <Sparkles className="w-4 h-4 text-soft-orange flex-shrink-0" />
              <strong>Demo mode:</strong> Pre-filled with a typical student scenario in Ibadan.
            </div>
          )}
        </div>

        {!selected ? (
          <div className="space-y-5">
            {/* Budget + Location */}
            <div className="bg-white rounded-2xl p-5 border border-border">
              <h2 className="font-display font-bold text-charcoal mb-4 flex items-center gap-2"><Wallet className="w-5 h-5 text-soft-orange" />Budget & Location</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-2 block">Budget (₦)</label>
                  <input type="number" value={budget} onChange={e => setBudget(Number(e.target.value))} min={200} max={50000}
                    className="w-full border border-border rounded-xl px-4 py-3 text-charcoal font-bold text-lg focus:outline-none focus:ring-2 focus:ring-forest-green" />
                  <input type="range" min={500} max={10000} step={100} value={budget} onChange={e => setBudget(Number(e.target.value))}
                    className="w-full mt-2 accent-forest-green" />
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal/70 mb-2 block flex items-center gap-1"><MapPin className="w-4 h-4" />Location</label>
                  <select value={location} onChange={e => setLocation(e.target.value)}
                    className="w-full border border-border rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:ring-2 focus:ring-forest-green">
                    {DEMO_LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.city}, {l.state}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-charcoal/70 mb-2 block flex items-center gap-1"><Users className="w-4 h-4" />Number of people</label>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(n => (
                    <button key={n} onClick={() => setServings(n)}
                      className={`w-10 h-10 rounded-lg font-bold text-sm transition-colors ${servings === n ? "bg-forest-green text-white" : "bg-muted text-charcoal hover:bg-forest-green/10"}`}>{n}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Ingredients I have */}
            <div className="bg-white rounded-2xl p-5 border border-border">
              <h2 className="font-display font-bold text-charcoal mb-4">🥘 Ingredients I Already Have</h2>
              <div className="flex gap-2 mb-3">
                <input value={ingredientInput} onChange={e => setIngredientInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addIngredient()}
                  placeholder="e.g. rice, vegetable oil, salt…"
                  className="flex-1 border border-border rounded-xl px-4 py-2.5 text-charcoal focus:outline-none focus:ring-2 focus:ring-forest-green text-sm" />
                <button onClick={addIngredient} className="bg-forest-green text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-forest-green/90 flex items-center gap-1">
                  <Plus className="w-4 h-4" />Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Rice","Vegetable Oil","Salt","Onion","Tomatoes","Egg","Indomie"].map(s => (
                  <button key={s} onClick={() => setMyIngredients(p => p.some(i => i.name===s) ? p : [...p, { name: s }])}
                    className="text-xs bg-fresh-green/10 text-forest-green px-3 py-1.5 rounded-full font-medium hover:bg-fresh-green/20 transition-colors">
                    + {s}
                  </button>
                ))}
              </div>
              {myIngredients.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {myIngredients.map(ing => (
                    <span key={ing.name} className="bg-forest-green text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1 font-medium">
                      {ing.name}
                      <button onClick={() => setMyIngredients(p => p.filter(i => i.name !== ing.name))}><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Equipment */}
            <div className="bg-white rounded-2xl p-5 border border-border">
              <h2 className="font-display font-bold text-charcoal mb-4">🔥 Cooking Equipment</h2>
              <div className="flex flex-wrap gap-2">
                {EQUIPMENT_OPTIONS.map(eq => (
                  <button key={eq.id} onClick={() => toggleEquipment(eq.id)}
                    className={`text-sm px-4 py-2 rounded-xl font-medium transition-colors ${equipment.includes(eq.id) ? "bg-forest-green text-white" : "bg-muted text-charcoal hover:bg-forest-green/10"}`}>
                    {eq.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary */}
            <div className="bg-white rounded-2xl p-5 border border-border">
              <h2 className="font-display font-bold text-charcoal mb-4">🥗 Dietary Preferences <span className="text-xs text-charcoal/40 font-normal">(optional)</span></h2>
              <div className="flex flex-wrap gap-2">
                {DIETARY_OPTIONS.map(d => (
                  <button key={d.id} onClick={() => toggleDietary(d.id)}
                    className={`text-sm px-4 py-2 rounded-xl font-medium transition-colors ${dietary.includes(d.id) ? "bg-soft-orange text-charcoal" : "bg-muted text-charcoal hover:bg-soft-orange/10"}`}>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-2 text-red-700 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
              </div>
            )}

            <button onClick={handleSubmit} disabled={loading}
              className="w-full bg-forest-green text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-forest-green/90 transition-all hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed shadow-lg">
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" />Finding your meals…</> : <><ChefHat className="w-5 h-5" /><Sparkles className="w-4 h-4 text-soft-orange" />Find What I Can Cook</>}
            </button>

            {/* Results */}
            {results.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-xl text-charcoal mb-4">✨ Your Meal Recommendations</h2>
                {sources.length > 0 && (
                  <div className="bg-white rounded-xl border border-border p-4 mb-4 text-sm">
                    <p className="font-semibold text-charcoal mb-2">Web research sources (verify listing prices)</p>
                    <ul className="space-y-1">
                      {sources.map(source => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noreferrer" className="text-forest-green underline">{source.title}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="space-y-4">
                  {results.map((rec, i) => (
                    <div key={i} className="bg-white rounded-2xl p-5 border border-border hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelected(rec)}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-display font-bold text-lg text-charcoal">{rec.recipe_name}</h3>
                          <p className="text-charcoal/60 text-sm mt-1 line-clamp-2">{rec.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <p className="font-bold text-forest-green text-xl">₦{rec.estimated_total_cost?.toLocaleString()}</p>
                          <p className="text-xs text-charcoal/50">total cost</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {rec.tags?.slice(0,4).map(t => <span key={t} className="text-xs bg-fresh-green/10 text-forest-green px-2 py-1 rounded-full">{t}</span>)}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-4 text-sm text-charcoal/60">
                          <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{(rec.prep_time_minutes||0)+(rec.cook_time_minutes||0)}min</span>
                          <span className={`font-medium ${confidenceColor(rec.confidence)}`}>● {rec.confidence} confidence</span>
                        </div>
                        <button className="bg-forest-green text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-forest-green/90">View Recipe →</button>
                      </div>
                      {!rec.price_data_complete && (
                        <p className="text-xs text-yellow-600 mt-2 flex items-center gap-1"><AlertCircle className="w-3 h-3" />Cost estimate — live prices unavailable</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Recipe Detail View */
          <div className="bg-white rounded-2xl border border-border overflow-hidden">
            <div className="gradient-hero text-white p-6">
              <button onClick={() => setSelected(null)} className="text-white/70 hover:text-white text-sm mb-4 flex items-center gap-1">← Back to results</button>
              <h1 className="font-display text-2xl font-bold mb-2">{selected.recipe_name}</h1>
              <p className="text-white/80 text-sm mb-4">{selected.description}</p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/20 rounded-xl px-4 py-2 text-center"><p className="font-bold text-soft-orange text-xl">₦{selected.estimated_total_cost?.toLocaleString()}</p><p className="text-xs text-white/70">Total cost</p></div>
                <div className="bg-white/20 rounded-xl px-4 py-2 text-center"><p className="font-bold text-soft-orange text-xl">₦{selected.cost_per_serving?.toLocaleString()}</p><p className="text-xs text-white/70">Per serving</p></div>
                <div className="bg-white/20 rounded-xl px-4 py-2 text-center"><p className="font-bold text-white text-xl">{(selected.prep_time_minutes||0)+(selected.cook_time_minutes||0)}min</p><p className="text-xs text-white/70">Total time</p></div>
                <div className="bg-white/20 rounded-xl px-4 py-2 text-center"><p className="font-bold text-green-300 text-xl">₦{selected.remaining_budget?.toLocaleString()}</p><p className="text-xs text-white/70">Remaining</p></div>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Ingredients */}
              <div>
                <h3 className="font-display font-bold text-lg text-charcoal mb-3">Ingredients</h3>
                <div className="space-y-2">
                  {selected.ingredients?.map((ing, i) => (
                    <div key={i} className={`flex items-center justify-between p-3 rounded-xl ${ing.already_available ? "bg-green-50 border border-green-200" : "bg-muted"}`}>
                      <div className="flex items-center gap-2">
                        {ing.already_available ? <CheckCircle className="w-4 h-4 text-green-600" /> : <div className="w-4 h-4 rounded-full border-2 border-charcoal/30" />}
                        <span className="text-sm font-medium text-charcoal">{ing.ingredient_name}</span>
                        <span className="text-xs text-charcoal/50">{ing.quantity} {ing.unit}</span>
                      </div>
                      {ing.already_available ? <span className="text-xs text-green-600 font-medium">You have this ✓</span> : <span className="text-sm font-bold text-forest-green">₦{ing.estimated_cost?.toLocaleString()}</span>}
                    </div>
                  ))}
                </div>
              </div>
              {/* Steps */}
              <div>
                <h3 className="font-display font-bold text-lg text-charcoal mb-3">Cooking Instructions</h3>
                <div className="space-y-3">
                  {selected.steps?.map((step, i) => (
                    <div key={i} onClick={() => setActiveStep(i)}
                      className={`p-4 rounded-xl cursor-pointer transition-colors ${activeStep === i ? "bg-forest-green text-white" : "bg-muted hover:bg-forest-green/5"}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${activeStep === i ? "bg-white text-forest-green" : "bg-forest-green text-white"}`}>{step.step_number}</div>
                        <div>
                          <p className={`text-sm leading-relaxed ${activeStep === i ? "text-white" : "text-charcoal"}`}>{step.instruction}</p>
                          {step.duration_minutes && <p className={`text-xs mt-1 flex items-center gap-1 ${activeStep === i ? "text-white/70" : "text-charcoal/50"}`}><Clock className="w-3 h-3" />{step.duration_minutes} min</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {selected.notes && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />{selected.notes}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}

export default function MealPlannerPage() {
  return <Suspense fallback={<div className="min-h-screen bg-warm-cream flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-forest-green" /></div>}><MealPlannerInner /></Suspense>;
}
