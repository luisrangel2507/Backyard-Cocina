import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

// Product lineup. Runs on every start: creates missing products, and renames the original three
// only while they still have their old default names (so edits made in the admin are never overwritten).
const products = [
  { id: "verde", name: "Güerita", category: "Güerita", heat: 2, priceCents: 1000, color: "#1f9a4b", jars: 1, sort: 1, pairs: ["Dip", "Tacos", "Burritos"], tip: "Spoon it over carnitas tacos with diced onion and a squeeze of lime.", description: "Creamy and packed with fresh flavor from avocado, roasted poblano, and jalapeño. Smooth, zesty, and lightly spicy with a mild kick. Perfect as a dip, taco drizzle, or burrito sauce. A rich, flavorful salsa that’s approachable for everyone.", old: "Salsa Verde" },
  { id: "creamy", name: "LA Sunset", category: "Sunset", heat: 2, priceCents: 1000, color: "#f07a1a", jars: 1, sort: 2, pairs: ["Tacos", "Pizza"], tip: "Use it as a dip for fries or drizzle it on a grilled chicken bowl.", description: "Pure chile de árbol with a deep red color and a clean, toasty heat. Simple and bold, good on tacos or pizza.", old: "Creamy Salsa" },
  { id: "roja", name: "Diablita", category: "Diablita", heat: 3, priceCents: 1000, color: "#d9261a", jars: 1, sort: 3, pairs: ["Carne asada", "Chilaquiles", "Burritos"], tip: "Simmer a cup with tortilla chips for 2 minutes for quick chilaquiles rojos.", description: "Roasted tomatoes, guajillo and árbol chiles. Bold, smoky and full of flavor.", old: "Salsa Roja" },
  { id: "mamacita", name: "Mamacita", category: "Mamacita", heat: 3, priceCents: 1000, color: "#7b3fb8", jars: 1, sort: 4, pairs: ["Tacos", "Veggies", "Grilled chicken"], tip: "", description: "Earthy beets meet smoky roasted habanero, with roasted garlic and fresh lime. Sweet, with a slow, warm heat. Great on tacos, veggies, or grilled chicken." },
  { id: "nomames", name: "No Mames", category: "No Mames", heat: 5, priceCents: 1000, color: "#9c1c10", jars: 1, sort: 5, pairs: ["Carne asada", "Eggs", "Tacos"], tip: "", description: "Made with chile de árbol, habanero, jalapeños, fresh tomatillos, garlic, onion, and cilantro. Bold, tangy, and seriously spicy with a punch of heat in every bite. Perfect for carne asada, tacos, eggs, or anything that needs an extra kick. A little goes a long way… ¡No Mames!" },
  { id: "trio", name: "Backyard Trio", category: "Packs", heat: 3, priceCents: 2500, color: "#13285f", jars: 3, sort: 99, pairs: ["Taco night", "Parties", "Gifts"], tip: "Set out all three for taco night and let everyone build their own.", description: "One Güerita, one Sunset and one Diablita. Save $5 and earn 3 stamps.", old: "Backyard Trio", oldDesc: "One Verde, one Roja and one Creamy. Save $5 and earn 3 stamps." },
];

for (const { old, oldDesc, ...p } of products) {
  const cur = await db.product.findUnique({ where: { id: p.id } });
  if (!cur) { await db.product.create({ data: p }); continue; }
  if ((p.id === "mamacita" || p.id === "nomames") && cur.priceCents === 899) await db.product.update({ where: { id: p.id }, data: { priceCents: 1000 } });
  // Only Sunset keeps "La": drop it from the others if they still have the old default name.
  if (p.id !== "creamy" && cur.name === `La ${p.name}`) await db.product.update({ where: { id: p.id }, data: { name: p.name } });
  if (old && cur.name === old) {
    const { id, priceCents, stock, image, ...rename } = p;
    await db.product.update({ where: { id: p.id }, data: (oldDesc && cur.description !== oldDesc) ? { name: p.name, category: p.category, color: p.color, sort: p.sort } : rename });
  }
}

// "LA" as in Los Angeles: the Sunset salsa and its filter chip are "LA Sunset" (was "La Sunset" / "Naranjita").
await db.product.updateMany({ where: { name: "La Sunset" }, data: { name: "LA Sunset" } });
await db.product.updateMany({ where: { category: { in: ["Naranjita", "La Sunset"] } }, data: { category: "LA Sunset" } });

const settings = await db.settings.upsert({ where: { id: 1 }, update: {}, create: { id: 1 } });

// One-time: every single-jar salsa is $10.00 (packs like the Trio keep their price). Runs once, so later admin edits stay.
if (!settings.doneSteps.includes("price-10")) {
  await db.product.updateMany({ where: { jars: 1 }, data: { priceCents: 1000 } });
  await db.settings.update({ where: { id: 1 }, data: { doneSteps: { push: "price-10" } } });
}
// One-time: Brant's new descriptions and "pairs with" for Mamacita, No Mames, LA Sunset and Güerita.
if (!settings.doneSteps.includes("desc-v2")) {
  for (const id of ["mamacita", "nomames", "creamy", "verde"]) {
    const p = products.find((x) => x.id === id);
    await db.product.updateMany({ where: { id }, data: { description: p.description, pairs: p.pairs } });
  }
  await db.settings.update({ where: { id: 1 }, data: { doneSteps: { push: "desc-v2" } } });
}
// One-time: same texts for the salsas found by NAME (on the live site LA Sunset and Güerita were re-created in the admin, so their ids differ).
if (!settings.doneSteps.includes("desc-v3")) {
  const match = [
    ["creamy", ["sunset"]],
    ["verde", ["güerita", "guerita"]],
    ["mamacita", ["mamacita"]],
    ["nomames", ["no mames"]],
  ];
  for (const [id, words] of match) {
    const p = products.find((x) => x.id === id);
    await db.product.updateMany({
      where: { active: true, jars: 1, OR: words.map((w) => ({ name: { contains: w, mode: "insensitive" } })) },
      data: { description: p.description, pairs: p.pairs },
    });
  }
  await db.settings.update({ where: { id: 1 }, data: { doneSteps: { push: "desc-v3" } } });
}

// One-time: Brant's new Güerita description (avocado, roasted poblano, jalapeño), found by name like desc-v3.
if (!settings.doneSteps.includes("desc-v4")) {
  const p = products.find((x) => x.id === "verde");
  await db.product.updateMany({
    where: { active: true, jars: 1, OR: ["güerita", "guerita"].map((w) => ({ name: { contains: w, mode: "insensitive" } })) },
    data: { description: p.description },
  });
  await db.settings.update({ where: { id: 1 }, data: { doneSteps: { push: "desc-v4" } } });
}

// One-time: Brant's new No Mames description, found by name.
if (!settings.doneSteps.includes("desc-v5")) {
  const p = products.find((x) => x.id === "nomames");
  await db.product.updateMany({
    where: { active: true, jars: 1, name: { contains: "no mames", mode: "insensitive" } },
    data: { description: p.description },
  });
  await db.settings.update({ where: { id: 1 }, data: { doneSteps: { push: "desc-v5" } } });
}

// One-time: first coupon code, BARBER12OFF = $1.20 off an order, no limit, no expiration (lives in Stripe; manage it in admin → Coupons).
if (!settings.doneSteps.includes("coupon-barber12off") && process.env.STRIPE_SECRET_KEY) {
  try {
    const { default: Stripe } = await import("stripe");
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const code = "BARBER12OFF";
    const found = await stripe.promotionCodes.list({ code, limit: 1 });
    if (!found.data.length) {
      const coupon = await stripe.coupons.create({ name: `${code} · $1.20 off`, amount_off: 120, currency: "usd", duration: "once" });
      await stripe.promotionCodes.create({ coupon: coupon.id, code });
    }
    await db.settings.update({ where: { id: 1 }, data: { doneSteps: { push: "coupon-barber12off" } } });
  } catch (e) {
    console.error("Could not create coupon BARBER12OFF (will retry next start):", e.message);
  }
}

console.log("Seeded", products.length, "products");
await db.$disconnect();
