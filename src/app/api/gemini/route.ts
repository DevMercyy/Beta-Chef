import { NextRequest, NextResponse } from "next/server";
import { generateWithGemini } from "@/lib/gemini/client";
import { z } from "zod";

const schema = z.object({ prompt: z.string().min(1).max(2000), type: z.enum(["chat", "recipe", "substitution", "price"]).default("chat") });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

    const systemContext = `You are Beta Chef, an AI cooking assistant for Nigerian university students. 
You help with affordable Nigerian recipes, ingredient prices, and budget meal planning.
Always consider that students have limited budgets (typically ₦500 - ₦5,000 per meal).
Focus on practical, achievable cooking with common Nigerian ingredients.`;

    const fullPrompt = `${systemContext}\n\nUser: ${parsed.data.prompt}`;
    const response = await generateWithGemini(fullPrompt);
    return NextResponse.json({ response, type: parsed.data.type });
  } catch (error) {
    console.error("Gemini route error:", error);
    return NextResponse.json({ error: "AI service unavailable. Please try again." }, { status: 503 });
  }
}
