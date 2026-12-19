import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  ingredient_id: z.string().min(1),
  price: z.number().positive(),
  quantity: z.number().positive(),
  unit: z.string().min(1),
  market: z.string().min(1),
  location_id: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid submission", details: parsed.error.flatten() }, { status: 400 });

    // Suspicious price detection: flag if price seems extreme
    const { price, quantity } = parsed.data;
    const pricePerUnit = price / quantity;
    if (pricePerUnit > 500000) return NextResponse.json({ error: "Price seems unusually high. Please verify and resubmit." }, { status: 422 });

    // In production: save to Supabase with status = "pending"
    // For now: return success
    return NextResponse.json({ success: true, message: "Price submitted for review", id: `sub-${Date.now()}`, status: "pending" });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}
