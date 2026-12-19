import { NextRequest, NextResponse } from "next/server";
import { generateJSONWithGemini } from "@/lib/gemini/client";
import { DEMO_RECIPES } from "@/lib/data/seed-data";
import { z } from "zod";

const schema = z.object({ query: z.string().optional(), budget: z.number().optional(), location: z.string().optional() });

export async function GET() {
  return NextResponse.json({ recipes: DEMO_RECIPES });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const { query, budget, location } = parsed.data;

    const prompt = `You are a Nigerian recipe expert. Generate a detailed recipe for: "${query ?? "a popular Nigerian student meal"}"
${budget ? `Budget: ₦${budget}` : ""}
${location ? `Location: ${location}` : ""}

Return JSON:
{
  "name": string,
  "description": string,
  "category": "breakfast" | "lunch" | "dinner",
  "difficulty": "easy" | "medium" | "hard",
  "prep_time_minutes": number,
  "cook_time_minutes": number,
  "servings": number,
  "estimated_cost_ngn": number,
  "is_hostel_friendly": boolean,
  "tags": string[],
  "equipment_needed": string[],
  "ingredients": [{"ingredient_name": string, "quantity": number, "unit": string, "estimated_cost": number, "is_optional": boolean}],
  "steps": [{"step_number": number, "instruction": string, "duration_minutes": number, "tip": string}]
}`;

    const recipe = await generateJSONWithGemini<unknown>(prompt);
    return NextResponse.json({ recipe, source: "gemini_flash" });
  } catch (error) {
    console.error("Recipe generation error:", error);
    return NextResponse.json({ recipe: DEMO_RECIPES[0], source: "fallback" });
  }
}
