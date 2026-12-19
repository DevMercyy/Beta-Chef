"use client";
import { use, useState } from "react";
import Link from "next/link";
import { Navbar, BottomNav } from "@/components/layout/Navbar";
import { Clock, Users, ChefHat, ArrowLeft, CheckCircle, Circle, Zap, AlertCircle } from "lucide-react";
import { DEMO_RECIPES } from "@/lib/data/seed-data";

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const recipe = DEMO_RECIPES.find(r => r.slug === id);
  const [activeStep, setActiveStep] = useState(0);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());

  if (!recipe) return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center">
      <div className="text-center"><p className="text-2xl mb-4">🍽️</p><p className="font-medium text-charcoal">Recipe not found</p><Link href="/recipes" className="text-forest-green hover:underline mt-2 block">← Back to recipes</Link></div>
    </div>
  );

  const toggleIngredient = (i: number) => setCheckedIngredients(prev => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; });

  return (
    <div className="min-h-screen bg-warm-cream pb-24 md:pb-8">
      <Navbar />
      <div className="pt-4 md:pt-24 max-w-4xl mx-auto px-4">
        <Link href="/recipes" className="inline-flex items-center gap-2 text-charcoal/60 hover:text-forest-green text-sm mb-4 transition-colors"><ArrowLeft className="w-4 h-4" />Back to Recipes</Link>

        {/* Hero */}
        <div className="gradient-hero rounded-2xl text-white p-8 mb-6">
          <div className="text-6xl mb-4">{recipe.category === "breakfast" ? "🍳" : recipe.category === "lunch" ? "🍚" : "🫕"}</div>
          <h1 className="font-display text-2xl md:text-3xl font-bold mb-2">{recipe.name}</h1>
          <p className="text-white/80 text-sm mb-6">{recipe.description}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Total Cost", value: `₦${recipe.estimated_cost_ngn.toLocaleString()}`, color: "text-soft-orange" },
              { label: "Per Serving", value: `₦${Math.round(recipe.estimated_cost_ngn / recipe.servings).toLocaleString()}`, color: "text-soft-orange" },
              { label: "Total Time", value: `${recipe.prep_time_minutes + recipe.cook_time_minutes} min`, color: "text-white" },
              { label: "Difficulty", value: recipe.difficulty, color: recipe.difficulty === "easy" ? "text-green-300" : "text-yellow-300" },
            ].map(s => (
              <div key={s.label} className="bg-white/15 rounded-xl p-3 text-center">
                <p className={`font-bold text-lg ${s.color} capitalize`}>{s.value}</p>
                <p className="text-xs text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Ingredients */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl border border-border p-5 sticky top-24">
              <h2 className="font-display font-bold text-charcoal mb-4 flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-forest-green" />Ingredients
                <span className="text-xs bg-muted px-2 py-1 rounded-full text-charcoal/50 font-normal">{recipe.servings} serving{recipe.servings > 1 ? "s" : ""}</span>
              </h2>
              <div className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <button key={i} onClick={() => toggleIngredient(i)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors text-left ${checkedIngredients.has(i) ? "bg-green-50 border border-green-200" : "bg-muted hover:bg-forest-green/5"}`}>
                    {checkedIngredients.has(i) ? <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" /> : <Circle className="w-5 h-5 text-charcoal/30 flex-shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${checkedIngredients.has(i) ? "line-through text-charcoal/50" : "text-charcoal"}`}>{ing.ingredient_name}</p>
                      <p className="text-xs text-charcoal/50">{ing.quantity} {ing.unit}</p>
                    </div>
                    {ing.estimated_cost && <span className="text-xs font-semibold text-forest-green flex-shrink-0">₦{ing.estimated_cost}</span>}
                  </button>
                ))}
              </div>
              <div className="mt-4 p-3 bg-soft-orange/10 rounded-xl">
                <p className="text-xs text-charcoal/60 flex items-center gap-1"><AlertCircle className="w-3 h-3" />Prices are estimates. Check local markets for current rates.</p>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="md:col-span-3">
            <h2 className="font-display font-bold text-xl text-charcoal mb-4 flex items-center gap-2"><Zap className="w-5 h-5 text-soft-orange" />Cooking Steps</h2>
            <div className="space-y-3">
              {recipe.steps.map((step, i) => (
                <div key={i} onClick={() => setActiveStep(i)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all ${activeStep === i ? "bg-forest-green text-white shadow-lg scale-[1.01]" : "bg-white border border-border hover:border-forest-green/30"}`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${activeStep === i ? "bg-white text-forest-green" : "bg-forest-green text-white"}`}>{step.step_number}</div>
                    <div className="flex-1">
                      <p className={`text-sm leading-relaxed ${activeStep === i ? "text-white" : "text-charcoal"}`}>{step.instruction}</p>
                      {step.tip && <p className={`text-xs mt-2 italic ${activeStep === i ? "text-white/70" : "text-charcoal/50"}`}>💡 {step.tip}</p>}
                      {step.duration_minutes && (
                        <p className={`text-xs mt-2 flex items-center gap-1 ${activeStep === i ? "text-white/70" : "text-charcoal/40"}`}>
                          <Clock className="w-3 h-3" />{step.duration_minutes} min
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Link href="/meal-planner" className="flex-1 bg-forest-green text-white py-3 rounded-xl font-semibold text-center hover:bg-forest-green/90 transition-colors">Plan a Meal</Link>
              <Link href="/community" className="flex-1 bg-muted text-charcoal py-3 rounded-xl font-semibold text-center hover:bg-forest-green/10 transition-colors">Report a Price</Link>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
