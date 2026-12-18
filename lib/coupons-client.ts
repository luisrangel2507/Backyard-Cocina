/** Discount in cents on a subtotal (before tax/delivery). Same formula the cart shows and checkout charges. */
export const promoDiscount = (p: { percentOff: number | null; amountOffCents: number | null }, subtotalCents: number) =>
  Math.min(subtotalCents, p.percentOff ? Math.round((subtotalCents * p.percentOff) / 100) : p.amountOffCents ?? 0);

/**
 * Takes a coupon off the item prices themselves, so the Stripe page shows and charges the lowered prices
 * (no separate Stripe discount). The cents off are taken one jar at a time, most expensive first; a line whose
 * jars end up at different prices is split, e.g. 2 × $10.00 with $1.20 off → 1 × $8.80 + 1 × $10.00.
 */
export function discountLines<T extends { key: string; name: string; unitCents: number; qty: number }>(
  lines: T[], p: { percentOff: number | null; amountOffCents: number | null }, tag: string,
) {
  const subtotal = lines.reduce((a, l) => a + l.unitCents * l.qty, 0);
  const off = promoDiscount(p, subtotal);
  let left = off;
  const units = lines.flatMap((l) => Array.from({ length: l.qty }, () => ({ line: l, cents: l.unitCents })));
  if (p.percentOff) {
    // Same % on every jar; the rounding leftover goes on the priciest jars below so the total matches exactly.
    for (const u of units) { const d = Math.min(u.cents, Math.floor((u.line.unitCents * p.percentOff) / 100)); u.cents -= d; left -= d; }
  }
  for (const u of [...units].sort((a, b) => b.cents - a.cents)) { if (left <= 0) break; const d = Math.min(u.cents, left); u.cents -= d; left -= d; }
  const out: T[] = [];
  for (const u of units) {
    const same = out.find((o) => o.key === u.line.key && o.unitCents === u.cents);
    if (same) same.qty++;
    else out.push({ ...u.line, name: u.cents < u.line.unitCents ? `${u.line.name} (${tag})` : u.line.name, unitCents: u.cents, qty: 1 });
  }
  return { lines: out, offCents: off - Math.max(0, left) };
}
