import { NextRequest, NextResponse } from "next/server";
import { generateJSONWithGemini } from "@/lib/gemini/client";
import { DEMO_LOCATIONS, DEMO_INGREDIENTS } from "@/lib/data/seed-data";

export async function POST(req: NextRequest) {
  try {
    const { location_id } = await req.json();
    const location = DEMO_LOCATIONS.find(l => l.id === location_id);
    if (!location) return NextResponse.json({ error: "Invalid location" }, { status: 400 });

    const ingredientNames = DEMO_INGREDIENTS.slice(0, 10).map(i => i.name).join(", ");

    const prompt = `You are a Nigerian market price researcher. Provide realistic current retail prices for the following ingredients in ${location.city}, Nigeria.

Ingredients: ${ingredientNames}

Return a JSON array where each item has:
{
  "ingredient_id": string (use these exact IDs: ing-rice, ing-tomatoes, ing-onion, ing-vegetable-oil, ing-beans, ing-plantain, ing-egg, ing-indomie, ing-maggi, ing-sardine),
  "price": number (in NGN),
  "currency": "NGN",
  "quantity": number,
  "unit": string,
  "vendor": string (a realistic market name in ${location.city}),
  "market": string,
  "location_id": "${location_id}",
  "source_type": "estimated",
  "verification_status": "unverified",
  "confirmed_count": 0,
  "retrieved_at": "${new Date().toISOString()}",
  "created_at": "${new Date().toISOString()}",
  "updated_at": "${new Date().toISOString()}"
}

Base prices on typical Nigerian market rates for ${location.city}. Use realistic 2024/2025 prices.`;

    const prices = await generateJSONWithGemini<unknown[]>(prompt);

    // Add IDs
    const withIds = Array.isArray(prices) ? prices.map((p, i) => ({ ...p as object, id: `ai-${Date.now()}-${i}` })) : [];

    return NextResponse.json({ prices: withIds, source: "gemini_estimated", location: location.city, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error("Ingredient prices error:", error);
    return NextResponse.json({ error: "Failed to fetch prices" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ ingredients: DEMO_INGREDIENTS });
}
