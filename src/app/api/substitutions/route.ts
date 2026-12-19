import { NextRequest, NextResponse } from "next/server";
import { generateJSONWithGemini } from "@/lib/gemini/client";
import { z } from "zod";

const schema = z.object({ ingredient: z.string(), location: z.string().optional(), budget_constraint: z.number().optional() });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const { ingredient, location, budget_constraint } = parsed.data;

    const prompt = `You are a Nigerian cooking expert helping a student find cheaper ingredient alternatives.

The student needs a substitute for: "${ingredient}"
Location: ${location ?? "Nigeria"}
${budget_constraint ? `Budget constraint: ₦${budget_constraint}` : ""}

Provide 3 practical substitutes that are:
1. Available in Nigerian markets
2. Cheaper or equally priced
3. Culinarily appropriate

Return JSON array:
[{
  "original_ingredient": "${ingredient}",
  "substitute_ingredient": string,
  "approximate_price_ngn": number,
  "original_approximate_price_ngn": number,
  "estimated_savings_ngn": number,
  "taste_impact": "minimal" | "moderate" | "significant",
  "texture_impact": "minimal" | "moderate" | "significant",
  "cooking_adjustment": string,
  "confidence": "high" | "medium" | "low",
  "availability": "widely available" | "available" | "sometimes available",
  "explanation": string
}]`;

    const substitutions = await generateJSONWithGemini<unknown[]>(prompt);
    return NextResponse.json({ substitutions, source: "gemini_flash", ingredient });
  } catch (error) {
    console.error("Substitutions error:", error);
    return NextResponse.json({ error: "Failed to find substitutions" }, { status: 500 });
  }
}
