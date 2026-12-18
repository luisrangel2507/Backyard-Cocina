import type Stripe from "stripe";
import { db, stripe } from "@/lib/db";

/**
 * Coupon codes are stored in Stripe as promotion codes (created in admin → Coupons or the Stripe dashboard),
 * but the discount itself is applied by us to the item prices before checkout (see discountLines).
 */
export const cleanCode = (s: string) => s.toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 30);

export type Promo = { id: string; code: string; percentOff: number | null; amountOffCents: number | null; minCents: number; label: string };

export const promoLabel = (c: Stripe.Coupon) => c.percent_off ? `${c.percent_off}% off` : `$${((c.amount_off ?? 0) / 100).toFixed(2)} off`;

/** Finds an active, usable promotion code; null if it doesn't exist, is paused, expired or used up. */
export async function findPromo(raw: string): Promise<Promo | null> {
  const code = cleanCode(raw);
  if (!code) return null;
  const { data } = await stripe.promotionCodes.list({ code, active: true, limit: 1 });
  const p = data[0];
  if (!p || !p.coupon.valid) return null;
  if (p.expires_at && p.expires_at * 1000 < Date.now()) return null;
  // The discount is baked into the prices sent to Stripe, so Stripe doesn't count uses: count our own paid orders.
  if (p.max_redemptions && (await db.order.count({ where: { couponCode: p.code, status: { not: "cancelled" } } })) >= p.max_redemptions) return null;
  return {
    id: p.id, code: p.code,
    percentOff: p.coupon.percent_off ?? null,
    amountOffCents: p.coupon.amount_off ?? null,
    minCents: p.restrictions?.minimum_amount ?? 0,
    label: promoLabel(p.coupon),
  };
}
