import { db, money, stripe } from "@/lib/db";
import { partnerToken } from "@/lib/auth";
import { slotsFor } from "@/lib/schedule";
import { decrypt } from "@/lib/crypto";
import LogoutAdmin from "./logout";
import ProductForm from "./ProductForm";
import PosMenu from "./PosMenu";
import { productImage } from "@/lib/productImage";
import { syncRecentPaidSessions } from "@/lib/orders";
import { setStatus, saveProduct, saveSchedule, confirmOrder, rejectOrder, textCustomer, savePartner, saveBlade, addExpense, deleteExpense, voidSale, createCoupon, setCouponActive } from "./actions";
import { promoLabel } from "@/lib/coupons";

export const dynamic = "force-dynamic";
/** "+13104698505" -> "(310) 469-8505" */
const fmtPhone = (p: string) => { const d = p.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, ""); return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : p; };
const LABEL: Record<string, string> = { new: "New", ready: "Ready", out: "Out for delivery", done: "Completed" };
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DOT: Record<string, string> = { new: "#e8402a", ready: "#e9a82b", out: "#4cc38a", done: "#9aa3b8" };
const I = (d: React.ReactNode) => <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
const ICONS: Record<string, React.ReactNode> = {
  sell: I(<><path d="M4 7h16l-1.500 11a2 2 0 0 1-2 1.700H7.500A2 2 0 0 1 5.500 18z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /><path d="M12 11v5M9.500 13.500h5" /></>),
  orders: I(<><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4h6v3H9zM9 11h6M9 15h4" /></>),
  products: I(<><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>),
  money: I(<><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9v.01M18 15v.01" /></>),
  sales: I(<><rect x="4" y="12" width="3.5" height="8" rx="1" /><rect x="10.25" y="5" width="3.5" height="15" rx="1" /><rect x="16.5" y="9" width="3.5" height="11" rx="1" /></>),
  schedule: I(<><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 10h16M9 3v4M15 3v4M9 14h.01M13 14h.01M11 17h.01" /></>),
  coupons: I(<><path d="M3 12V5a2 2 0 0 1 2-2h7l9 9-9 9-9-9z" /><circle cx="8" cy="8" r="1.600" /><path d="M10 15l5-5" /></>),
  partners: I(<><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" /><circle cx="17" cy="7" r="2.6" /><path d="M16 13.2c3 .2 5 2.2 5 5" /></>),
};
const OI = (d: React.ReactNode) => <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
const OICON: Record<string, React.ReactNode> = {
  new: OI(<><path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z" /><path d="M4 7.500l8 4.500 8-4.500M12 12v9" /></>),
  ready: OI(<><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" /></>),
  out: OI(<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.600" /><circle cx="17" cy="18" r="1.600" /></>),
  done: OI(<><circle cx="12" cy="12" r="9" /><path d="M8 12.500l2.800 2.800L16 10" /></>),
  all: OI(<><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>),
};
const TABS: [string, string][] = [["sell", "Sell"], ["orders", "Orders"], ["products", "Products"], ["money", "Money"], ["sales", "Sales"], ["schedule", "Schedule"], ["partners", "Partners"], ["coupons", "Coupons"]];

export default async function Admin(props: { searchParams: Promise<{ tab?: string; s?: string; p?: string }> }) {
  const searchParams = await props.searchParams;
  const tab = searchParams.tab || "orders", filter = searchParams.s || "new";
  const Tab = ({ id, children }: { id: string; children: React.ReactNode }) => (
    <a href={`/admin?tab=${id}`} aria-current={tab === id} className="atab">{ICONS[id]}{children}</a>
  );
  return (
    <div className="adm">
      <header className="ahead2">
        <img src="/logo.png" alt="Backyard Cocina" />
        <div><b>BACKYARD<br />COCINA</b><small>KITCHEN ADMIN</small></div>
        <a href="/shop" className="aicon" aria-label="Back to the shop"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg></a>
        <LogoutAdmin />
      </header>
      <h1 className="apage">{ICONS[tab]}<span>{TABS.find(([id]) => id === tab)?.[1] ?? "Kitchen"}</span></h1>
      <nav className="atabs abottom">{TABS.map(([id, label]) => <Tab key={id} id={id}>{label}</Tab>)}</nav>
      {tab === "orders" && <Orders filter={filter} />}
      {tab === "products" && <Products />}
      {tab === "sales" && <Sales />}
      {tab === "sell" && <Sell />}
      {tab === "money" && <Money period={searchParams.p || "month"} />}
      {tab === "schedule" && <Schedule />}
      {tab === "partners" && <Partners />}
      {tab === "coupons" && <Coupons />}
    </div>
  );
}

async function Orders({ filter }: { filter: string }) {
  await syncRecentPaidSessions(); // picks up paid orders the webhook missed
  const all = await db.order.findMany({ where: { status: { not: "cancelled" } }, select: { status: true } });
  const count = (k: string) => all.filter((o) => o.status === k).length;
  const orders = (await db.order.findMany({
    where: filter === "all" ? { status: { not: "cancelled" } } : { status: filter },
    include: { items: { include: { product: true } }, customer: true }, orderBy: { createdAt: "desc" }, take: 100,
  })).map((o) => ({ ...o, phone: decrypt(o.phone), deliveryAddress: decrypt(o.deliveryAddress) }));
  return (
    <>
      <div className="otiles">{(["new", "ready", "out", "done", "all"] as const).map((k) => (
        <a key={k} className={`otile ot-${k}`} aria-pressed={k === filter} href={`/admin?tab=orders&s=${k}`}>
          {OICON[k]}
          <span>{k === "all" ? "All" : k === "done" ? "Completed" : LABEL[k]}</span>
          {k !== "all" && <b>{count(k)}</b>}
        </a>
      ))}</div>
      {!orders.length && (
        <div className="empty">
          <img src="/logo.png" alt="" />
          <h3><svg className="burst l" viewBox="0 0 30 40" aria-hidden="true"><path d="M24 6L12 13M26 20H10M24 34L12 27" stroke="#1fb7a0" strokeWidth="4" strokeLinecap="round" fill="none" /></svg><span>No orders<br />here yet</span><svg className="burst r" viewBox="0 0 30 40" aria-hidden="true"><path d="M6 6l12 7M4 20h16M6 34l12-7" stroke="#1fb7a0" strokeWidth="4" strokeLinecap="round" fill="none" /></svg></h3>
          <p>New orders will appear here when customers place them.</p>
        </div>
      )}
      {orders.map((o) => {
        const next = o.status === "new" ? "ready" : o.status === "ready" ? (o.fulfillment === "delivery" ? "out" : "done") : o.status === "out" ? "done" : null;
        const btn = next === "ready" ? "Mark ready · text customer" : next === "out" ? "Out for delivery · text" : next === "done" ? (o.fulfillment !== "delivery" ? "Picked up" : "Delivered") : "";
        const jars = o.items.reduce((a, i) => a + i.quantity, 0);
        const name = o.customer?.name || o.customerName || o.email || "Guest";
        const first = name.includes("@") ? "there" : name.split(" ")[0];
        const kind = o.fulfillment === "blade" ? { cls: "blade", icon: "💈", label: "Pickup · Blade & Barber" }
          : o.fulfillment === "delivery" ? { cls: "delivery", icon: "🚗", label: "Delivery" }
          : { cls: "pickup", icon: "🏡", label: "Pickup · Torrance" };
        const addr = o.fulfillment === "delivery" ? (o.deliveryAddress ?? "").replace(/^[\s,]+|[\s,]+$/g, "") : "";
        const when = o.pickupSlot && o.fulfillment !== "blade" ? o.pickupSlot : o.fulfillment === "blade" ? (o.pickupSlot?.replace(/^Blade & Barber ?·? ?/, "") || "During their shop hours") : "";
        return (
          <article key={o.id} className={`ord2 st-${o.status}`}>
            <header className="o2-top">
              <div><b className="o2-id">#{o.id.slice(-6).toUpperCase()}</b><small>{o.createdAt.toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</small></div>
              <span className={`o2-status s-${o.status}`}>{o.status === "new" && !o.confirmed && o.fulfillment !== "blade" ? "New · needs confirm" : LABEL[o.status] ?? o.status}</span>
            </header>

            <div className={`o2-when k-${kind.cls}`}>
              <span className="o2-ico" aria-hidden="true">{kind.icon}</span>
              <div><small>{kind.label}</small><b>{when || "—"}</b>{addr && <span>📍 {addr}</span>}</div>
            </div>

            <div className="o2-who">
              <span className="o2-av" aria-hidden="true">{(name.includes("@") ? name[0] : name.split(" ").map((w) => w[0]).slice(0, 2).join("")).toUpperCase()}</span>
              <div className="o2-name"><b>{name.includes("@") ? "Guest" : name}</b>{o.phone && <a href={`tel:${o.phone}`}>{fmtPhone(o.phone)}</a>}{o.email && <small>{o.email}</small>}</div>
              {o.phone && <span className="o2-calls"><a className="o2-ib" href={`tel:${o.phone}`} aria-label="Call">📞</a><a className="o2-ib" href={`sms:${o.phone}`} aria-label="Text">💬</a></span>}
            </div>

            <div className="o2-items">
              {o.items.map((i) => (
                <div key={i.id} className="o2-it"><img src={productImage(i.product)} alt="" /><span><b>{i.quantity}×</b> {i.product.name.replace("Salsa ", "")}</span><b>{money(i.priceCents * i.quantity)}</b></div>
              ))}
              <div className="o2-total"><span>Total paid <small>· {jars} {jars === 1 ? "jar" : "jars"}{o.freeSalsaUsed ? " · 🎁 free salsa" : ""}{o.couponCode ? ` · 🏷️ ${o.couponCode}` : ""}{o.partnerCode ? ` · ${o.partnerCode}` : ""}</small></span><b>{money(o.totalCents)}</b></div>
            </div>

            {o.status === "new" && !o.confirmed && o.fulfillment !== "blade" && (
              <div className="acts">
                <form action={rejectOrder.bind(null, o.id)}><button className="btn rej">Reject</button></form>
                <form action={confirmOrder.bind(null, o.id)}><button className="btn ok">✓ Confirm order</button></form>
              </div>
            )}
            {next && (o.status !== "new" || o.confirmed || o.fulfillment === "blade") && <form action={setStatus.bind(null, o.id, next)}><button className="btn o2-next">{btn}</button></form>}
            {o.status === "ready" && o.phone && (
              <a className="btn ghost" href={`sms:${o.phone}?&body=${encodeURIComponent(`Hi ${first}! Your Backyard Cocina order #${o.id.slice(-6).toUpperCase()} is ready${o.fulfillment === "pickup" ? ` for pickup (${o.pickupSlot ?? ""}) at 1636 Greenwood Ave, Torrance` : o.fulfillment === "blade" ? " for pickup at Blade & Barber" : ""}. 🌶`)}`}>💬 Text &quot;ready&quot; from my phone</a>
            )}
            {o.phone && (
              <details className="o2-msg"><summary>✉️ Send a text to {first === "there" ? "the customer" : first}</summary>
                <form action={textCustomer.bind(null, o.id)} className="cmp">
                  <textarea name="msg" rows={3} defaultValue={`Hi ${first}! `} />
                  <button className="btn">Send SMS</button>
                </form>
              </details>
            )}
          </article>
        );
      })}
    </>
  );
}

async function Products() {
  const products = await db.product.findMany({ where: { active: true }, orderBy: [{ sort: "asc" }, { priceCents: "asc" }] });
  const cats = Array.from(new Set(["Verde", "Roja", "Creamy", "Packs", ...products.map((p) => p.category)]));
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <details className="addprod">
        <summary className="btn">+ Add a new salsa</summary>
        <ProductForm cats={cats} />
      </details>
      {products.map((p) => (
        <details key={p.id} className="eprod">
          <summary className="aprod">
            <img src={productImage(p)} alt="" />
            <div><b>{p.name}</b><small className="muted">{p.category} · ${(p.priceCents / 100).toFixed(2)}{p.stock < 1 ? " · SOLD OUT" : ""}</small></div>
            <span className="muted">Edit ›</span>
          </summary>
          <ProductForm cats={cats} product={{ id: p.id, name: p.name, category: p.category, price: (p.priceCents / 100).toFixed(2), heat: p.heat, jars: p.jars, description: p.description, pairs: p.pairs.join(", "), tip: p.tip, color: p.color, soldOut: p.stock < 1, image: productImage(p) }} />
        </details>
      ))}
    </div>
  );
}

async function Sales() {
  const since = new Date(Date.now() - 7 * 864e5);
  const orders = await db.order.findMany({ where: { createdAt: { gte: since }, status: { not: "cancelled" } }, include: { items: true } });
  const revenue = orders.reduce((a, o) => a + o.totalCents, 0), jars = orders.reduce((a, o) => a + o.jarCount, 0);
  const members = await db.customer.count();
  return (
    <div className="kpis">
      <div><span>Sales · 7 days</span><b>{money(revenue)}</b></div>
      <div><span>Online</span><b>{money(orders.filter((o) => o.source !== "in_person").reduce((a, o) => a + o.totalCents, 0))}</b></div>
      <div><span>In person</span><b>{money(orders.filter((o) => o.source === "in_person").reduce((a, o) => a + o.totalCents, 0))}</b></div>
      <div><span>Orders</span><b>{orders.length}</b></div>
      <div><span>Jars</span><b>{jars}</b></div>
      <div><span>Backyard Club members</span><b>{members}</b></div>
    </div>
  );
}

async function Schedule() {
  const s = (await db.settings.findUnique({ where: { id: 1 } })) ?? { days: [4, 5, 6, 0], slots: ["10 am–12 pm", "4–6 pm"], cap: 40, daySlots: {} };
  return (
    <form action={saveSchedule} className="sched">
      <b>Pickup days &amp; hours</b>
      <p className="muted" style={{ margin: 0 }}>Check the days you&apos;re open and write that day&apos;s pickup times, separated by commas (e.g. 10 am–12 pm, 4–7 pm).</p>
      {[1, 2, 3, 4, 5, 6, 0].map((i) => (
        <div key={i} className="dayrow">
          <label><input type="checkbox" name="days" value={i} defaultChecked={s.days.includes(i)} /> <b>{DAYS[i]}</b></label>
          <input name={`slots-${i}`} defaultValue={slotsFor(s, i).join(", ")} placeholder="10 am–12 pm, 4–7 pm" />
        </div>
      ))}
      <label>Max jars per day <input name="cap" type="number" min={1} defaultValue={s.cap} /></label>
      <button className="btn">Save schedule</button>
    </form>
  );
}

async function Partners() {
  const partners = await db.partner.findMany({ orderBy: { name: "asc" } });
  const orders = await db.order.findMany({ where: { partnerCode: { not: null }, status: { not: "cancelled" } } });
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");
  const [settings, salsas] = await Promise.all([
    db.settings.findUnique({ where: { id: 1 } }),
    db.product.findMany({ where: { active: true }, orderBy: { sort: "asc" } }),
  ]);
  const bladeTotal = salsas.reduce((a, p) => a + p.bladeStock, 0);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="card" style={{ padding: 14, display: "grid", gap: 8 }}>
        <b>💈 Blade &amp; Barber pickup · {bladeTotal} {bladeTotal === 1 ? "jar" : "jars"} on the shelf</b>
        <small>Customers see these numbers on the shop and can choose &quot;Pickup at Blade &amp; Barber&quot; in the cart. Online orders take jars off this count automatically; when you drop off more jars, update the numbers here.</small>
        <form action={saveBlade} className="pform">
          <label>Address<input name="address" defaultValue={settings?.bladeAddress ?? ""} placeholder="Street, city" maxLength={160} /></label>
          <label>Hours<input name="hours" defaultValue={settings?.bladeHours ?? ""} placeholder="Tue–Sat 10 am–7 pm" maxLength={120} /></label>
          <b style={{ fontSize: 13 }}>Jars at Blade &amp; Barber</b>
          {salsas.map((p) => (
            <label key={p.id} style={{ display: "grid", gridTemplateColumns: "1fr 90px", alignItems: "center", fontWeight: 400 }}>
              <span>{p.name}</span>
              <input name={`stock_${p.id}`} type="number" min="0" max="999" inputMode="numeric" defaultValue={p.bladeStock} />
            </label>
          ))}
          <button className="btn">Save Blade &amp; Barber</button>
        </form>
      </div>
      {partners.map((p) => {
        const mine = orders.filter((o) => o.partnerCode === p.code);
        const jars = mine.reduce((a, o) => a + o.jarCount, 0);
        const owed = mine.reduce((a, o) => a + o.commissionCents, 0);
        return (
          <div className="card" key={p.id} style={{ padding: 14, display: "grid", gap: 10, opacity: p.active ? 1 : .65 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              <img src={`/api/qr?code=${p.code}`} alt={`QR ${p.code}`} width={140} height={140} style={{ background: "#fff", borderRadius: 8 }} />
              <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
                <b>{p.name}</b> · code {p.code}{!p.active && <b style={{ color: "#f0b03a" }}> · PAUSED</b>}<br />
                {p.contact && <><small>{p.contact}</small><br /></>}
                <small>{p.username && p.passwordHash ? <>🔑 Login: <b>{p.username}</b> at /partner-login</> : "🔑 No login yet (set one in Edit partner)"}</small><br />
                <small>{site}/r/{p.code}</small><br />
                {mine.length} orders · {jars} jars · commission {money(p.commissionCents)}/jar<br />
                <b>Owed: {money(owed)}</b><br />
                <small>Partner view (send to them): <a href={`/partner/${p.code}?k=${partnerToken(p.code)}`}>{site}/partner/{p.code}?k={partnerToken(p.code)}</a></small>
                <br /><a href={`/api/qr?code=${p.code}`} download={`qr-${p.code}.png`}><small>Download QR</small></a>
              </div>
            </div>
            <details>
              <summary className="btn ghost" style={{ listStyle: "none", textAlign: "center", cursor: "pointer" }}>Edit partner</summary>
              <form action={savePartner} className="pform" style={{ marginTop: 8 }}>
                <input type="hidden" name="id" value={p.id} />
                <label>Name<input name="name" required defaultValue={p.name} /></label>
                <label>Commission per jar ($)<input name="commission" type="number" step="0.01" min="0" defaultValue={(p.commissionCents / 100).toFixed(2)} /></label>
                <label>Contact (name, phone or email)<input name="contact" defaultValue={p.contact} /></label>
                <label>Notes<textarea name="notes" rows={2} defaultValue={p.notes} /></label>
                <b style={{ fontSize: 13, marginTop: 4 }}>Partner login (they log in at {site}/partner-login)</b>
                <label>User name<input name="username" defaultValue={p.username ?? ""} placeholder="e.g. blade" autoCapitalize="none" autoComplete="off" maxLength={40} /></label>
                <label>{p.passwordHash ? "New password (leave blank to keep the current one)" : "Password (8+ characters)"}<input name="password" type="text" minLength={8} autoComplete="new-password" placeholder={p.passwordHash ? "••••••••" : "Choose a password"} /></label>
                <small className="muted" style={{ color: "#555" }}>They only see their own shelf and how many jars have sold. Changing the password logs them out.</small>
                <label className="chk"><input type="checkbox" name="paused" defaultChecked={!p.active} /> Pause (QR stops giving commission)</label>
                <small className="muted" style={{ color: "#555" }}>The code ({p.code}) can&apos;t change, so printed QRs keep working.</small>
                <button className="btn">Save changes</button>
              </form>
            </details>
          </div>
        );
      })}
      <form action={savePartner} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <b>Add a partner</b>
        <input name="name" placeholder="Name (Blade & Barber)" required style={{ padding: 10, borderRadius: 10, border: 0 }} />
        <input name="code" placeholder="Code (BLADE)" required style={{ padding: 10, borderRadius: 10, border: 0 }} />
        <input name="commission" type="number" step="0.01" defaultValue="1.00" placeholder="Commission per jar ($)" style={{ padding: 10, borderRadius: 10, border: 0 }} />
        <input name="contact" placeholder="Contact (optional)" style={{ padding: 10, borderRadius: 10, border: 0 }} />
        <button className="btn">Save partner</button>
      </form>
    </div>
  );
}

const CATEGORIES = ["Ingredients", "Jars & labels", "Packaging", "Delivery", "Commissions", "Fees", "Other"];

async function Coupons() {
  const [list, uses] = await Promise.all([
    stripe.promotionCodes.list({ limit: 100 }).then((r) => r.data).catch(() => null),
    db.order.groupBy({ by: ["couponCode"], where: { couponCode: { not: null }, status: { not: "cancelled" } }, _count: true, _sum: { totalCents: true } }),
  ]);
  const used = (code: string) => uses.find((u) => u.couponCode === code);
  const fmtDate = (t: number) => new Date(t * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <form action={createCoupon} className="sched" style={{ background: "var(--deep)", padding: 12, borderRadius: 14 }}>
        <b>🏷️ New coupon code</b>
        <small className="muted">Customers type it in the cart. It comes off the salsas at checkout (one coupon per order; it can&apos;t be combined with a free Backyard Club salsa).</small>
        <input name="code" placeholder="CODE (e.g. WELCOME10)" required maxLength={30} style={{ textTransform: "uppercase" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <select name="kind" defaultValue="percent" style={{ padding: 10, borderRadius: 10, border: 0 }}><option value="percent">% off</option><option value="amount">$ off</option></select>
          <input name="value" type="number" step="0.01" min="0.01" placeholder="Amount (10)" required />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <label><small>Max uses (blank = no limit)</small><input name="maxUses" type="number" min="1" placeholder="∞" /></label>
          <label><small>Minimum order $ (optional)</small><input name="minOrder" type="number" step="0.01" min="0" placeholder="0" /></label>
        </div>
        <label><small>Expires (optional, end of that day)</small><input name="expires" type="date" /></label>
        <button className="btn">Create coupon</button>
      </form>
      {list === null && <p className="muted">Couldn&apos;t reach Stripe. Check STRIPE_SECRET_KEY.</p>}
      {list && !list.length && <p className="muted">No coupon codes yet.</p>}
      {list?.map((p) => {
        const u = used(p.code);
        const expired = !!p.expires_at && p.expires_at * 1000 < Date.now();
        const times = u?._count ?? 0; // counted from our orders (Stripe never sees the coupon itself)
        const usedUp = !!p.max_redemptions && times >= p.max_redemptions;
        return (
          <div className="card" key={p.id} style={{ padding: 14, display: "flex", gap: 10, justifyContent: "space-between", alignItems: "center", opacity: p.active && !expired && !usedUp ? 1 : .6 }}>
            <div style={{ minWidth: 0, overflowWrap: "anywhere" }}>
              <b style={{ fontSize: 18, letterSpacing: 1 }}>{p.code}</b> · {promoLabel(p.coupon)}
              {!p.active ? <b style={{ color: "#f0b03a" }}> · PAUSED</b> : expired ? <b style={{ color: "#f0b03a" }}> · EXPIRED</b> : usedUp ? <b style={{ color: "#f0b03a" }}> · USED UP</b> : null}<br />
              <small>Used {times}{p.max_redemptions ? ` of ${p.max_redemptions}` : ""} {times === 1 ? "time" : "times"}{u ? ` · ${money(u._sum.totalCents ?? 0)} in orders` : ""}</small><br />
              <small className="muted">{p.restrictions?.minimum_amount ? `Min. order ${money(p.restrictions.minimum_amount)} · ` : ""}{p.expires_at ? `Expires ${fmtDate(p.expires_at)}` : "No expiration"}</small>
            </div>
            <form action={setCouponActive.bind(null, p.id, !p.active)}><button className="linkbtn">{p.active ? "Pause" : "Turn on"}</button></form>
          </div>
        );
      })}
    </div>
  );
}

async function Money({ period }: { period: string }) {
  const now = new Date();
  const from = period === "week" ? new Date(Date.now() - 7 * 864e5)
    : period === "year" ? new Date(now.getFullYear(), 0, 1)
    : period === "all" ? new Date(0)
    : new Date(now.getFullYear(), now.getMonth(), 1);
  const [orders, expenses] = await Promise.all([
    db.order.findMany({ where: { createdAt: { gte: from }, status: { not: "cancelled" } }, orderBy: { createdAt: "desc" } }),
    db.expense.findMany({ where: { date: { gte: from } }, orderBy: { date: "desc" } }),
  ]);
  const income = orders.reduce((a, o) => a + o.totalCents, 0);
  const commissions = orders.reduce((a, o) => a + o.commissionCents, 0);
  const spent = expenses.reduce((a, e) => a + e.amountCents, 0);
  const profit = income - spent - commissions;
  const byCat = CATEGORIES.map((c) => [c, expenses.filter((e) => e.category === c).reduce((a, e) => a + e.amountCents, 0)] as const).filter(([, v]) => v > 0);
  const P = ({ id, children }: { id: string; children: React.ReactNode }) => (
    <a className="chip" aria-pressed={period === id} href={`/admin?tab=money&p=${id}`}>{children}</a>
  );
  const today = now.toISOString().slice(0, 10);
  type Row = { id: string; date: Date; label: string; cents: number; expense?: boolean };
  const rows: Row[] = [
    ...orders.map((o) => ({ id: o.id, date: o.createdAt, label: `${o.source === "in_person" ? (o.paymentMethod === "partner_counter" ? "Blade & Barber counter" : `In person (${o.paymentMethod ?? "cash"})`) : `Order #${o.id.slice(-6).toUpperCase()}`} · ${o.jarCount} jars${o.partnerCode ? ` · ${o.partnerCode}` : ""}`, cents: o.totalCents })),
    ...expenses.map((e) => ({ id: e.id, date: e.date, label: `${e.description} · ${e.category}`, cents: -e.amountCents, expense: true })),
  ].sort((a, b) => +b.date - +a.date);
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div className="chips" style={{ margin: 0 }}><P id="week">7 days</P><P id="month">This month</P><P id="year">This year</P><P id="all">All</P></div>
      <div className="kpis">
        <div><span>Money in (sales)</span><b style={{ color: "#5fd39a" }}>{money(income)}</b></div>
        <div><span>Money out (expenses)</span><b style={{ color: "#ff8a75" }}>{money(spent)}</b></div>
        <div><span>Partner commissions</span><b>{money(commissions)}</b></div>
        <div><span>Profit</span><b style={{ color: profit >= 0 ? "#5fd39a" : "#ff8a75" }}>{money(profit)}</b></div>
      </div>
      <p className="muted" style={{ margin: 0 }}>Sales include tax and delivery fees collected. Stripe fees are not subtracted automatically; add them as an expense (category Fees) from your Stripe payouts.</p>
      {byCat.length > 0 && <div className="pairs">{byCat.map(([c, v]) => <span key={c} style={{ background: "var(--deep)", color: "var(--cream)" }}>{c}: {money(v)}</span>)}</div>}
      <form action={addExpense} className="sched" style={{ background: "var(--deep)", padding: 12, borderRadius: 14 }}>
        <b>Add expense</b>
        <input name="description" placeholder="What was it? (tomatillos, jars…)" required />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <input name="amount" type="number" step="0.01" min="0.01" placeholder="Amount $" required />
          <input name="date" type="date" defaultValue={today} />
        </div>
        <select name="category" defaultValue="Ingredients" style={{ padding: 10, borderRadius: 10, border: 0 }}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
        <button className="btn">Save expense</button>
      </form>
      <div>
        {!rows.length && <p className="muted">Nothing in this period yet.</p>}
        {rows.map((r) => (
          <div className="line" key={r.id} style={{ alignItems: "center", gap: 8 }}>
            <span><small className="muted">{r.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</small> {r.label}</span>
            <span style={{ display: "flex", gap: 8, alignItems: "center", whiteSpace: "nowrap" }}>
              <b style={{ color: r.cents >= 0 ? "#5fd39a" : "#ff8a75" }}>{r.cents >= 0 ? "+" : "−"}{money(Math.abs(r.cents))}</b>
              {r.expense && <form action={deleteExpense.bind(null, r.id)}><button aria-label="Delete expense" style={{ background: "none", border: 0, color: "var(--muted)", cursor: "pointer" }}>✕</button></form>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

async function Sell() {
  const products = await db.product.findMany({ where: { active: true }, orderBy: [{ sort: "asc" }, { priceCents: "asc" }] });
  const start = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" })); start.setHours(0, 0, 0, 0);
  const today = await db.order.findMany({ where: { source: "in_person", createdAt: { gte: new Date(Date.now() - 24 * 3600e3) } }, include: { items: { include: { product: true } } }, orderBy: { createdAt: "desc" } });
  const todays = today.filter((o) => new Date(o.createdAt.toLocaleString("en-US", { timeZone: "America/Los_Angeles" })) >= start && o.status !== "cancelled");
  const byPay = ["cash", "card", "venmo", "zelle", "other"].map((m) => [m, todays.filter((o) => o.paymentMethod === m).reduce((a, o) => a + o.totalCents, 0)] as const).filter(([, v]) => v > 0);
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <PosMenu products={products.map((p) => ({ id: p.id, name: p.name, priceCents: p.priceCents, color: p.color, image: productImage(p), stock: p.stock, jars: p.jars }))} />
      <div className="poskpi">
        <div className="k1"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><ellipse cx="12" cy="6" rx="7" ry="2.500" /><path d="M5 6v4c0 1.400 3.100 2.500 7 2.500s7-1.100 7-2.500V6M5 10v4c0 1.400 3.100 2.500 7 2.500s7-1.100 7-2.500v-4M5 14v4c0 1.400 3.100 2.500 7 2.500s7-1.100 7-2.500v-4" /></svg><span>In person · today<b>{money(todays.reduce((a, o) => a + o.totalCents, 0))}</b></span></div>
        <div className="k2"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="3" width="12" height="4" rx="1" /><path d="M7 7h10v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" /><path d="M7 12h10" /></svg><span>Jars sold today<b>{todays.reduce((a, o) => a + o.jarCount, 0)}</b></span></div>
      </div>
      {byPay.length > 0 && <div className="pairs">{byPay.map(([m, v]) => <span key={m} style={{ background: "var(--deep)", color: "var(--cream)" }}>{m}: {money(v)}</span>)}</div>}
      {todays.map((o) => (
        <div className="line" key={o.id}>
          <span><small className="muted">{o.createdAt.toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit" })}</small> {o.items.map((i) => `${i.quantity}× ${i.product.name}`).join(", ")} <small className="muted">· {o.paymentMethod}</small></span>
          <span style={{ display: "flex", gap: 8, alignItems: "center" }}><b>{money(o.totalCents)}</b><form action={voidSale.bind(null, o.id)}><button className="linkbtn" aria-label="Void sale">Void</button></form></span>
        </div>
      ))}
    </div>
  );
}
