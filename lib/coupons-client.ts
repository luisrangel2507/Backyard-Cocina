/** Discount in cents on a subtotal (before tax/delivery), as an estimate for the cart. Stripe computes the final amount. */
export const promoDiscount = (p: { percentOff: number | null; amountOffCents: number | null }, subtotalCents: number) =>
  Math.min(subtotalCents, p.percentOff ? Math.round((subtotalCents * p.percentOff) / 100) : p.amountOffCents ?? 0);
