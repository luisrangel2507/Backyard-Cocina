// English / Spanish strings. Use t("key") in client components (useT) or server pages (getT).
export type Lang = "en" | "es";

const en = {
  // nav / shared
  ourStory: "OUR STORY", merch: "MERCH", club: "BACKYARD CLUB", kitchenLogin: "KITCHEN LOGIN",
  menuOrder: "Order salsas", menuStory: "Our story", menuMerch: "Merch · soon", menuCart: "View cart", menuClub: "Backyard Club", menuKitchen: "Kitchen login 🔒",
  openCart: "Open cart", backToShop: "← Back to the shop",
  // hero
  heroL1: "BOLD", heroL2: "MEXICAN", heroL3: "SALSAS", heroScript: "for Backyard Moments",
  heroLead: "Authentic Mexican flavors. Made for BBQs, tailgates and everyday adventures.",
  badgeNatural: "NATURAL\nINGREDIENTS", badgeAuthentic: "AUTHENTIC\nRECIPES", badgeBbq: "PERFECT FOR\nBBQs & TAILGATES",
  ourSalsas: "TRY OUR SIGNATURE SALSAS", heroTitle: "TRY OUR\nSIGNATURE\nSALSAS", slogan: "Small batches.\nBig flavor.",
  catAll: "All", catPacks: "Packs",
  // product cards
  pack: "Pack", salsa: "Salsa", jars: "jars", save: "SAVE", add: "ADD TO CART", soldOut: "SOLD OUT", added: "✓ ADDED",
  heat1: "Mild", heat3: "Medium", heat4: "Hot", heat5: "Extra hot",
  perUnit: "8 oz",
  // sections
  trust1: "Handmade in Torrance", trust2: "Small batches", trust3: "Made fresh to order", trust4: "Pickup & local delivery",
  igTitle: "Follow the backyard", igText: "Behind the scenes, new flavors and pickup days.", igBtn: "@backyardcocina on Instagram",
  howTitle: "How it works",
  how1: "Order online", how1d: "Pick your salsas, a day and a time.",
  how2: "Made fresh", how2d: "Brant makes your batch by hand in small runs.",
  how3: "Pick up or delivery", how3d: "Free pickup in Torrance or at Blade & Barber, or local delivery.",
  faqTitle: "FAQ",
  q1: "How long does the salsa last?", a1: "Keep it in the fridge. It's best within 7–10 days of opening, and up to 2 weeks sealed.",
  q2: "Does it need refrigeration?", a2: "Yes, keep it refrigerated.",
  q3: "Where do you deliver?", a3: "We deliver to nearby ZIP codes around Torrance. Enter your ZIP in the cart to see if we reach you and the fee.",
  q4: "Where is pickup?", a4: "Torrance (choose your day and time at checkout), or at Blade & Barber: the shop shows how many jars they have, and you pick up during their hours.",
  q5: "How spicy is it?", a5: "Each salsa shows its heat with chiles 🌶 from 1 (mild) to 5 (extra hot).",
  q6: "Can I change or cancel my order?", a6: "Text us as soon as possible. If we haven't started your batch, we'll fix it or refund you.",
  clubTitle: "Backyard Club", clubText: "1 stamp for every jar. 10 jars = 1 free salsa. Plus a free salsa in your birthday month, just show your ID.", clubJoin: "Join free →", clubIn: "My card →",
  dropTag: "Limited drop · Coming soon", dropTitle: "Seasonal salsa", dropText: "A small-batch flavor that changes with the season. Backyard Club members hear about it first.",
  merchTitle: "MERCH", merchSoon: "Under construction", merchText: "Shirts, hats and more are on the way.",
  footTitle: "From our backyard to your table", footMade: "Made in Torrance, CA · Pickup & local delivery",
  viewCart: "View cart →", item: "item", items: "items",
  // cart
  cartTitle: "Your cart", cartEmpty: "Nothing here yet.", browse: "Browse salsas", clearCart: "Empty cart", subtotal: "Subtotal", each: "each",
  howWant: "How do you want it?", pickupFree: "Pickup in Torrance · Free", bladePickup: "💈 Pickup at Blade & Barber · Free", bladeAt: "Pick up at", pbShop: "Shop", smOrderD: "See all our salsas", smCartEmpty: "Your cart is empty", smClubD: "Join free · earn free salsas", smClubIn: "My stamp card", smStoryD: "Meet Brant", smStaff: "Staff", smPartner: "Partner login", taxNote: "Sales tax is added at checkout", chooseOne: "Choose one to continue", optPickupT: "Pickup in Torrance", optPickupD: "Free · choose a day and time", optDeliveryT: "Local delivery", optDeliveryD: "Fee by ZIP code · choose a day and time", optBladeT: "Pickup at Blade & Barber", optBladeD: "Free · during their shop hours", whereTo: "Where should we deliver?", whenTitle: "Pick a day and time", needChoice: "Choose pickup or delivery above to continue.", needAddress: "Add a ZIP code we deliver to and your street address.", needSlot: "Pick a day and time above.", needBladeStock: "Blade & Barber doesn’t have all of these right now. Choose another option.", today: "Today", tomorrow: "Tomorrow", pickDay: "Pick a day", pickTime: "Pick a time", noSlots: "No open days right now. Check back soon.", pickupAddrLater: "We’ll send you the pickup address with your order confirmation.", bladeHours: "Hours:", bladeReady: "We’ll text you when it’s ready to pick up.", bladeShort: "Only {n} {name} at Blade & Barber right now.", bladeNone: "No jars at Blade & Barber right now.", atBlade: "{n} at Blade & Barber", noneAtBlade: "None at Blade & Barber", deliveryZone: "Delivery · by zone",
  zip: "ZIP code", street: "Street address", pickupAt: "Pickup at", soldOutShort: " · sold out", onlyLeft: " · only {n} jars left",
  deliveryTo: "Delivery to {zone}: {fee}", noDelivery: "We don't deliver to that ZIP yet. Choose pickup instead.",
  useFree: "🎁 Use my free salsa ({n} available)", loginToEarn: "Create a free account", loginToEarn2: " to earn stamps and get free salsas.",
  couponTitle: "Have a coupon code?", couponPh: "Enter code", couponApply: "Apply", couponRemove: "Remove", couponBad: "That code isn’t valid or has expired.", couponMin: "This code needs an order of at least {min}.", couponOn: "Coupon {code} applied · {label}", discount: "Discount", estTotal: "Estimated total", couponNoMix: "A coupon can’t be combined with a free salsa.",
  checkout: "Checkout", opening: "Opening secure checkout…", checkoutFail: "Checkout failed. Try again.",
  // success
  okConfirmed: "Order confirmed", okReady: "Your order is ready! 🌶", okPacked: "Your order is packed 🌶", okCancelled: "Order cancelled",
  stReceived: "Order received", stReadyPickup: "Ready for pickup", stPickedUp: "Picked up", stPacked: "Packed", stOnWay: "On the way", stDelivered: "Delivered",
  okThanks: "Thanks{name}! We charged {total} and a receipt is on its way to {email}.",
  okPickup: "Pickup", okDelivery: "Delivery", okBookmark: "Save or bookmark this page to check your order status. It updates on its own.",
  okInvoice: "Download invoice (PDF)", okBack: "Back to the shop", okNoPay: "We couldn't confirm that payment. If you were charged, email us and we'll sort it out.",
  // account
  accTitle: "Backyard Club", accIntro: "Create a free account to collect a stamp for every jar. 10 jars = 1 free salsa.",
  tabSignup: "Create account", tabLogin: "Log in",
  fName: "Your name", fEmail: "Email", fPassword: "Password (8+ characters)", fPhone: "Phone (optional)", fBirth: "Birthday month (optional, free salsa!)", fRef: "Referral code (optional)", fOffers: "Send me offers and new drops",
  btnSignup: "Create my account", btnLogin: "Log in", wait: "One moment…",
  errFields: "Fill in your name, email and a password of 8+ characters", errExists: "That email already has an account. Log in instead.", errBad: "Wrong email or password", errMany: "Too many attempts. Try again in 15 minutes.",
  forgot: "Forgot your password?", forgotNeedEmail: "Type your email above first", forgotSent: "If that email has an account, we sent a link to reset your password.",
  // profile
  hi: "Hi, {name}", stampCard: "Stamp card", jarsTotal: "{n} jars total · {more} more for your next free salsa",
  freeAvail: "🎁 Free salsas available:", applyCheckout: " — use it in your cart.", merchAvail: "👕 Free merch rewards available:", every: "every {n} jars",
  refCode: "Your referral code:", save2: "Save", logout: "Log out", birthPh: "Birthday month (free salsa!)", orderNow: "Order salsas",
  months: "January,February,March,April,May,June,July,August,September,October,November,December",
  // story
  stEyebrow: "MY STORY", stTitle: "I’m Brant.",
  st1: "Food has always been about more than just what’s on the plate. It’s about the people, the stories, the traditions, and bringing everyone together around a table.",
  st2: "With a background in hospitality and experience running my own pop-up dinner events, I’ve always loved creating experiences through food. Whether it’s spending time with family and friends, discovering a new neighborhood spot, or traveling throughout Mexico in search of different flavors and ingredients, food has always been a big part of my life.",
  st3: "Some of my biggest inspiration comes from Oaxaca, a place whose rich food culture, traditional ingredients, and bold flavors have left a lasting impression on me.",
  st4a: "What started as making salsa in my backyard for friends and family slowly became something more. The feedback was always the same: ", st4b: "there’s something different about these flavors.",
  st5: "Now, I’m bringing that same passion to Backyard Cocina — sharing authentic Mexican-inspired salsas made with fresh produce, traditional ingredients, and my own personal touch.",
  stTag: "Homemade Salsas. Backyard Flavor.",
  stOrder: "ORDER NOW", theseSalsas: "These are our options",
  // detail + merch
  allSalsas: "← All salsas", pairsWith: "Pairs with", tipTitle: "Brant's tip", reviews: "Reviews", noReviews: "No reviews yet. Tried it? Log in after your order to leave one.", orderFor: "Order",
  merchP: "Backyard Cocina shirts, hats and more are on the way. Check back soon.", tees: "Tees", hats: "Hats", totes: "Totes",
} as const;

export type Key = keyof typeof en;

const es: Record<Key, string> = {
  ourStory: "NUESTRA HISTORIA", merch: "MERCH", club: "BACKYARD CLUB", kitchenLogin: "ACCESO COCINA",
  menuOrder: "Pedir salsas", menuStory: "Nuestra historia", menuMerch: "Merch · pronto", menuCart: "Ver carrito", menuClub: "Backyard Club", menuKitchen: "Acceso cocina 🔒",
  openCart: "Abrir carrito", backToShop: "← Volver a la tienda",
  heroL1: "SALSAS", heroL2: "MEXICANAS", heroL3: "AUDACES", heroScript: "para momentos de patio",
  heroLead: "Sabores auténticos mexicanos. Hechas para asados, partidos y aventuras de todos los días.",
  badgeNatural: "INGREDIENTES\nNATURALES", badgeAuthentic: "RECETAS\nAUTÉNTICAS", badgeBbq: "PERFECTAS PARA\nASADOS Y PARTIDOS",
  ourSalsas: "PRUEBA NUESTRAS SALSAS ESTRELLA", heroTitle: "PRUEBA\nNUESTRAS SALSAS\nESTRELLA", slogan: "Lotes pequeños.\nMucho sabor.",
  catAll: "Todas", catPacks: "Paquetes",
  pack: "Paquete", salsa: "Salsa", jars: "frascos", save: "AHORRA", add: "AGREGAR", soldOut: "AGOTADA", added: "✓ AGREGADA",
  heat1: "Suave", heat3: "Medio", heat4: "Picante", heat5: "Muy picante",
  perUnit: "8 oz",
  trust1: "Hecho a mano en Torrance", trust2: "Lotes pequeños", trust3: "Hecho al momento", trust4: "Recoge o entrega local",
  igTitle: "Síguenos", igText: "Detrás de cámaras, sabores nuevos y días de recogida.", igBtn: "@backyardcocina en Instagram",
  howTitle: "Cómo funciona",
  how1: "Pide en línea", how1d: "Elige tus salsas, un día y una hora.",
  how2: "Hecha al momento", how2d: "Brant prepara tu lote a mano, en tandas pequeñas.",
  how3: "Recoge o a domicilio", how3d: "Recoge gratis en Torrance o en Blade & Barber, o entrega local.",
  faqTitle: "PREGUNTAS FRECUENTES",
  q1: "¿Cuánto dura la salsa?", a1: "Guárdala en el refrigerador. Es mejor consumirla en 7–10 días después de abrirla, y hasta 2 semanas cerrada.",
  q2: "¿Necesita refrigeración?", a2: "Sí, mantenla refrigerada.",
  q3: "¿Dónde entregan?", a3: "Entregamos en códigos postales cercanos a Torrance. Escribe tu código postal en el carrito para ver si llegamos y el costo.",
  q4: "¿Dónde recojo mi pedido?", a4: "Torrance (elige tu día y horario al pagar), o en Blade & Barber: la tienda muestra cuántos frascos tienen y recoges en su horario.",
  q5: "¿Qué tan picante es?", a5: "Cada salsa muestra su picor con chiles 🌶 de 1 (suave) a 5 (muy picante).",
  q6: "¿Puedo cambiar o cancelar mi pedido?", a6: "Escríbenos lo antes posible. Si aún no empezamos tu lote, lo arreglamos o te reembolsamos.",
  clubTitle: "Backyard Club", clubText: "1 sello por cada frasco. 10 frascos = 1 salsa gratis. Y una salsa gratis en el mes de tu cumpleaños, solo muestra tu identificación.", clubJoin: "Únete gratis →", clubIn: "Mi tarjeta →",
  dropTag: "Edición limitada · Pronto", dropTitle: "Salsa de temporada", dropText: "Un sabor en lote pequeño que cambia con la temporada. Los miembros del Backyard Club se enteran primero.",
  merchTitle: "MERCH", merchSoon: "En construcción", merchText: "Camisas, gorras y más en camino.",
  footTitle: "De nuestro patio a tu mesa", footMade: "Hecho en Torrance, CA · Recoge o entrega local",
  viewCart: "Ver carrito →", item: "artículo", items: "artículos",
  cartTitle: "Tu carrito", cartEmpty: "Aún no hay nada.", browse: "Ver salsas", clearCart: "Vaciar carrito", subtotal: "Subtotal", each: "c/u",
  howWant: "¿Cómo lo quieres?", pickupFree: "Recoger en Torrance · Gratis", bladePickup: "💈 Recoger en Blade & Barber · Gratis", bladeAt: "Recoge en", pbShop: "Tienda", smOrderD: "Ve todas nuestras salsas", smCartEmpty: "Tu carrito está vacío", smClubD: "Únete gratis · gana salsas", smClubIn: "Mi tarjeta de sellos", smStoryD: "Conoce a Brant", smStaff: "Personal", smPartner: "Acceso socios", taxNote: "El impuesto se agrega al pagar", chooseOne: "Elige una opción para continuar", optPickupT: "Recoger en Torrance", optPickupD: "Gratis · elige día y horario", optDeliveryT: "Entrega a domicilio", optDeliveryD: "Costo según código postal · elige día y horario", optBladeT: "Recoger en Blade & Barber", optBladeD: "Gratis · en el horario de la barbería", whereTo: "¿A dónde lo llevamos?", whenTitle: "Elige día y horario", needChoice: "Elige recoger o entrega arriba para continuar.", needAddress: "Escribe un código postal donde entreguemos y tu dirección.", needSlot: "Elige un día y horario arriba.", needBladeStock: "Blade & Barber no tiene todo esto ahorita. Elige otra opción.", today: "Hoy", tomorrow: "Mañana", pickDay: "Elige un día", pickTime: "Elige un horario", noSlots: "No hay días disponibles ahorita. Vuelve pronto.", pickupAddrLater: "Te mandamos la dirección para recoger junto con la confirmación de tu pedido.", bladeHours: "Horario:", bladeReady: "Te mandamos un mensaje cuando esté listo para recoger.", bladeShort: "Solo hay {n} {name} en Blade & Barber ahora.", bladeNone: "No hay frascos en Blade & Barber ahora.", atBlade: "{n} en Blade & Barber", noneAtBlade: "Sin frascos en Blade & Barber", deliveryZone: "Entrega · por zona",
  zip: "Código postal", street: "Dirección", pickupAt: "Recoger en", soldOutShort: " · agotado", onlyLeft: " · solo quedan {n} frascos",
  deliveryTo: "Entrega a {zone}: {fee}", noDelivery: "Todavía no entregamos en ese código postal. Elige recoger.",
  useFree: "🎁 Usar mi salsa gratis ({n} disponible)", loginToEarn: "Crea una cuenta gratis", loginToEarn2: " para ganar sellos y salsas gratis.",
  couponTitle: "¿Tienes un código de cupón?", couponPh: "Escribe el código", couponApply: "Aplicar", couponRemove: "Quitar", couponBad: "Ese código no es válido o ya venció.", couponMin: "Este código requiere un pedido de al menos {min}.", couponOn: "Cupón {code} aplicado · {label}", discount: "Descuento", estTotal: "Total estimado", couponNoMix: "Un cupón no se puede combinar con una salsa gratis.",
  checkout: "Pagar", opening: "Abriendo pago seguro…", checkoutFail: "No se pudo pagar. Inténtalo de nuevo.",
  okConfirmed: "Pedido confirmado", okReady: "¡Tu pedido está listo! 🌶", okPacked: "Tu pedido está empacado 🌶", okCancelled: "Pedido cancelado",
  stReceived: "Pedido recibido", stReadyPickup: "Listo para recoger", stPickedUp: "Recogido", stPacked: "Empacado", stOnWay: "En camino", stDelivered: "Entregado",
  okThanks: "¡Gracias{name}! Cobramos {total} y el recibo va en camino a {email}.",
  okPickup: "Recoger", okDelivery: "Entrega", okBookmark: "Guarda esta página para ver el estado de tu pedido. Se actualiza sola.",
  okInvoice: "Descargar factura (PDF)", okBack: "Volver a la tienda", okNoPay: "No pudimos confirmar ese pago. Si te cobraron, escríbenos y lo resolvemos.",
  accTitle: "Backyard Club", accIntro: "Crea una cuenta gratis para juntar un sello por cada frasco. 10 frascos = 1 salsa gratis.",
  tabSignup: "Crear cuenta", tabLogin: "Iniciar sesión",
  fName: "Tu nombre", fEmail: "Correo", fPassword: "Contraseña (8+ caracteres)", fPhone: "Teléfono (opcional)", fBirth: "Mes de cumpleaños (opcional, ¡salsa gratis!)", fRef: "Código de referido (opcional)", fOffers: "Quiero recibir ofertas y novedades",
  btnSignup: "Crear mi cuenta", btnLogin: "Iniciar sesión", wait: "Un momento…",
  errFields: "Escribe tu nombre, correo y una contraseña de 8+ caracteres", errExists: "Ese correo ya tiene cuenta. Inicia sesión.", errBad: "Correo o contraseña incorrectos", errMany: "Demasiados intentos. Prueba en 15 minutos.",
  forgot: "¿Olvidaste tu contraseña?", forgotNeedEmail: "Primero escribe tu correo arriba", forgotSent: "Si ese correo tiene cuenta, te enviamos un enlace para cambiar tu contraseña.",
  hi: "Hola, {name}", stampCard: "Tarjeta de sellos", jarsTotal: "{n} frascos en total · {more} más para tu próxima salsa gratis",
  freeAvail: "🎁 Salsas gratis disponibles:", applyCheckout: " — úsala en tu carrito.", merchAvail: "👕 Premios de merch disponibles:", every: "cada {n} frascos",
  refCode: "Tu código de referido:", save2: "Guardar", logout: "Cerrar sesión", birthPh: "Mes de cumpleaños (¡salsa gratis!)", orderNow: "Pedir salsas",
  months: "enero,febrero,marzo,abril,mayo,junio,julio,agosto,septiembre,octubre,noviembre,diciembre",
  stEyebrow: "MI HISTORIA", stTitle: "Soy Brant.",
  st1: "La comida siempre ha sido más que lo que hay en el plato. Se trata de la gente, las historias, las tradiciones y de reunir a todos alrededor de una mesa.",
  st2: "Con experiencia en hospitalidad y organizando mis propias cenas pop-up, siempre me ha encantado crear experiencias a través de la comida. Ya sea pasando tiempo con familia y amigos, descubriendo un nuevo lugar en el barrio o viajando por México en busca de distintos sabores e ingredientes, la comida siempre ha sido una gran parte de mi vida.",
  st3: "Gran parte de mi inspiración viene de Oaxaca, un lugar cuya rica cultura gastronómica, ingredientes tradicionales y sabores intensos me dejaron una impresión duradera.",
  st4a: "Lo que empezó como hacer salsa en mi patio para amigos y familia poco a poco se convirtió en algo más. Siempre me decían lo mismo: ", st4b: "estos sabores tienen algo diferente.",
  st5: "Ahora llevo esa misma pasión a Backyard Cocina: salsas auténticas de inspiración mexicana, hechas con productos frescos, ingredientes tradicionales y mi toque personal.",
  stTag: "Salsas caseras. Sabor de patio.",
  stOrder: "PEDIR AHORA", theseSalsas: "Estas son nuestras opciones",
  allSalsas: "← Todas las salsas", pairsWith: "Combina con", tipTitle: "Consejo de Brant", reviews: "Reseñas", noReviews: "Aún no hay reseñas. ¿Ya la probaste? Inicia sesión después de tu pedido para dejar una.", orderFor: "Pedir",
  merchP: "Camisas, gorras y más de Backyard Cocina en camino. Vuelve pronto.", tees: "Playeras", hats: "Gorras", totes: "Bolsas",
};

export const dict = { en, es } as const;

export function translate(lang: Lang, key: Key, vars?: Record<string, string | number>) {
  let s: string = dict[lang][key] ?? dict.en[key];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

// Spanish text for the seeded products. Only used when the stored English text is still the original.
const SEED: Record<string, { description: string; descriptionEs: string; pairs: string[]; pairsEs: string[]; tip: string; tipEs: string }> = {
  verde: {
    description: "Creamy and packed with fresh flavor from avocado, roasted poblano, and jalapeño. Smooth, zesty, and lightly spicy with a mild kick. Perfect as a dip, taco drizzle, or burrito sauce. A rich, flavorful salsa that’s approachable for everyone.",
    descriptionEs: "Cremosa y llena de sabor fresco con aguacate, chile poblano asado y jalapeño. Suave, con chispa y un picor ligero. Perfecta para dipear, para bañar tacos o como salsa de burrito. Una salsa rica y sabrosa que le gusta a todos.",
    pairs: ["Dip", "Tacos", "Burritos"], pairsEs: ["Para dipear", "Tacos", "Burritos"],
    tip: "Spoon it over carnitas tacos with diced onion and a squeeze of lime.",
    tipEs: "Échala sobre tacos de carnitas con cebolla picada y unas gotas de limón.",
  },
  creamy: {
    description: "Pure chile de árbol with a deep red color and a clean, toasty heat. Simple and bold, good on tacos or pizza.",
    descriptionEs: "Puro chile de árbol, de color rojo intenso y con un picor limpio y tostado. Sencilla y atrevida, buena en tacos o pizza.",
    pairs: ["Tacos", "Pizza"], pairsEs: ["Tacos", "Pizza"],
    tip: "Use it as a dip for fries or drizzle it on a grilled chicken bowl.",
    tipEs: "Úsala para mojar papas fritas o échala sobre un bowl de pollo a la parrilla.",
  },
  nomames: {
    description: "Made with chile de árbol, habanero, jalapeños, fresh tomatillos, garlic, onion, and cilantro. Bold, tangy, and seriously spicy with a punch of heat in every bite. Perfect for carne asada, tacos, eggs, or anything that needs an extra kick. A little goes a long way… ¡No Mames!",
    descriptionEs: "Hecha con chile de árbol, habanero, jalapeños, tomatillos frescos, ajo, cebolla y cilantro. Intensa, ácida y bien picosa, con un golpe de picor en cada mordida. Perfecta para carne asada, tacos, huevos o cualquier cosa que necesite un toque extra. Con poquito basta… ¡No Mames!",
    pairs: ["Carne asada", "Eggs", "Tacos"], pairsEs: ["Carne asada", "Huevos", "Tacos"],
    tip: "",
    tipEs: "",
  },
  mamacita: {
    description: "Earthy beets meet smoky roasted habanero, with roasted garlic and fresh lime. Sweet, with a slow, warm heat. Great on tacos, veggies, or grilled chicken.",
    descriptionEs: "Betabel con sabor a tierra y habanero asado y ahumado, con ajo asado y limón fresco. Dulce, con un picor cálido que llega despacio. Ideal en tacos, verduras o pollo asado.",
    pairs: ["Tacos", "Veggies", "Grilled chicken"], pairsEs: ["Tacos", "Verduras", "Pollo asado"],
    tip: "",
    tipEs: "",
  },
  roja: {
    description: "Roasted tomatoes, guajillo and árbol chiles. Bold, smoky and full of flavor.",
    descriptionEs: "Jitomates asados, chiles guajillo y de árbol. Intensa, ahumada y llena de sabor.",
    pairs: ["Carne asada", "Chilaquiles", "Burritos"], pairsEs: ["Carne asada", "Chilaquiles", "Burritos"],
    tip: "Simmer a cup with tortilla chips for 2 minutes for quick chilaquiles rojos.",
    tipEs: "Hierve una taza con totopos por 2 minutos para unos chilaquiles rojos rápidos.",
  },
  trio: {
    description: "One Güerita, one Sunset and one Diablita. Save $5 and earn 3 stamps.",
    descriptionEs: "Una Güerita, una Sunset y una Diablita. Ahorra $5 y gana 3 sellos.",
    pairs: ["Taco night", "Parties", "Gifts"], pairsEs: ["Noche de tacos", "Fiestas", "Regalos"],
    tip: "Set out all three for taco night and let everyone build their own.",
    tipEs: "Pon las tres en la mesa para la noche de tacos y que cada quien arme la suya.",
  },
};

/** Localized description / pairs / tip for a product (falls back to what is stored). */
export function localizeProduct<T extends { id: string; description: string; pairs: string[]; tip: string }>(lang: Lang, p: T) {
  const s = SEED[p.id]?.description === p.description ? SEED[p.id] : Object.values(SEED).find((x) => x.description === p.description) ?? SEED[p.id];
  if (lang !== "es" || !s) return { description: p.description, pairs: p.pairs, tip: p.tip };
  return {
    description: p.description === s.description ? s.descriptionEs : p.description,
    pairs: p.pairs.join("|") === s.pairs.join("|") ? s.pairsEs : p.pairs,
    tip: p.tip === s.tip ? s.tipEs : p.tip,
  };
}
