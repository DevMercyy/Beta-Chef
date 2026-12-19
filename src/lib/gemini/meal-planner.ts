import { generateJSONWithGemini } from "./client";
import type { MealPlanRequest, MealRecommendation, Recipe } from "@/types";
import { DEMO_RECIPES, DEMO_PRICES, DEMO_LOCATIONS } from "@/lib/data/seed-data";

export async function generateMealRecommendations(request: MealPlanRequest): Promise<MealRecommendation[]> {
  const location = DEMO_LOCATIONS.find(l => l.id === request.location_id);
  const locationName = location?.city ?? "Nigeria";
  const availablePrices = DEMO_PRICES.filter(p => p.location_id === request.location_id);

  const priceContext = availablePrices.map(p => `${p.ingredient_id.replace("ing-", "")}: ₦${p.price} per ${p.quantity} ${p.unit}`).join(", ");

  const prompt = `You are Beta Chef, an AI meal planner for Nigerian university students.

A student in ${locationName} has the following situation:
- Budget: ₦${request.budget_ngn}
- Number of people: ${request.servings}
- Ingredients already available: ${request.available_ingredients.join(", ") || "none"}
- Cooking equipment: ${request.equipment.join(", ") || "basic cooker"}
- Dietary preferences: ${request.dietary_preferences.join(", ") || "none"}
- Max prep time: ${request.prep_time_max_minutes ?? 60} minutes
- Preferred category: ${request.preferred_category ?? "any"}

Current approximate ingredient prices in ${locationName}:
${priceContext || "No live prices available — use typical Nigerian market estimates"}

IMPORTANT RULES:
1. Only recommend meals whose total ingredient cost fits within ₦${request.budget_ngn}
2. Account for ingredients the student already has (they don't need to buy those)
3. Focus on common Nigerian student meals
4. Be realistic about costs — do not recommend expensive meals for small budgets

Return a JSON array of exactly 3 meal recommendations. Each must have this structure:
{
  "recipe_name": string,
  "description": string,
  "estimated_total_cost": number,
  "cost_per_serving": number,
  "prep_time_minutes": number,
  "cook_time_minutes": number,
  "difficulty": "easy" | "medium" | "hard",
  "category": string,
  "tags": string[],
  "equipment_needed": string[],
  "ingredients": [{ "ingredient_name": string, "quantity": number, "unit": string, "estimated_cost": number, "already_available": boolean }],
  "steps": [{ "step_number": number, "instruction": string, "duration_minutes": number }],
  "missing_ingredients": [{ "name": string, "cost": number, "unit": string }],
  "remaining_budget": number,
  "confidence": "high" | "medium" | "low",
  "price_data_complete": boolean,
  "notes": string
}`;

  try {
    const recommendations = await generateJSONWithGemini<MealRecommendation[]>(prompt);
    return Array.isArray(recommendations) ? recommendations : [];
  } catch {
    // Fallback to demo recipes filtered by budget
    return DEMO_RECIPES
      .filter(r => r.estimated_cost_ngn <= request.budget_ngn)
      .slice(0, 3)
      .map(recipe => buildFallbackRecommendation(recipe, request));
  }
}

function buildFallbackRecommendation(recipe: Recipe, request: MealPlanRequest): MealRecommendation {
  const availableSet = new Set(request.available_ingredients.map(i => i.toLowerCase()));
  const missing = recipe.ingredients.filter(i => !availableSet.has(i.ingredient_name.toLowerCase()));
  const missingCost = missing.reduce((sum, i) => sum + (i.estimated_cost ?? 0), 0);
  return {
    recipe,
    estimated_total_cost: missingCost,
    cost_per_serving: missingCost / request.servings,
    missing_ingredients: missing,
    available_ingredients: request.available_ingredients,
    missing_ingredient_costs: missing.map(i => ({ name: i.ingredient_name, cost: i.estimated_cost ?? 0, unit: i.unit })),
    remaining_budget: request.budget_ngn - missingCost,
    price_data_complete: false,
    confidence: "low",
    notes: "Demo data — install and configure live price sources for accurate recommendations",
  };
}
