import { NextResponse } from "next/server";
import { findPromo } from "@/lib/coupons";

// Checks a coupon code from the cart. The discount is applied again (and enforced) at checkout.
export async function POST(req: Request) {
  const { code = "" } = (await req.json().catch(() => ({}))) as { code?: string };
  const promo = await findPromo(String(code)).catch(() => null);
  if (!promo) return NextResponse.json({ error: "invalid" }, { status: 404 });
  const { id, ...pub } = promo;
  return NextResponse.json(pub);
}
