import { NextRequest, NextResponse } from "next/server";
import { generateMealRecommendations } from "@/lib/gemini/meal-planner";
import { z } from "zod";

const schema = z.object({
  budget_ngn: z.number().min(100).max(100000),
  location_id: z.string(),
  servings: z.number().min(1).max(20).default(1),
  available_ingredients: z.array(z.string()).default([]),
  equipment: z.array(z.string()).default([]),
  dietary_preferences: z.array(z.string()).default([]),
  preferred_category: z.enum([
    "breakfast",
    "lunch",
    "dinner",
    "snack",
    "one_pot",
    "hostel_friendly",
    "high_protein",
    "quick_meal",
  ]).optional(),
  prep_time_max_minutes: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request", details: parsed.error.flatten() }, { status: 400 });
    const { recommendations, sources } = await generateMealRecommendations(parsed.data);
    return NextResponse.json({
      recommendations,
      sources,
      source: "google_search_grounded",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Meal planner error:", error);
    return NextResponse.json({ error: "Failed to generate recommendations. Please try again." }, { status: 500 });
  }
}
