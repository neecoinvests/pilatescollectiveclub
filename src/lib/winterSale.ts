import { unstable_cache } from "next/cache";
import snapshot from "@/data/winter-sale.json";
import { WINTER_SALE } from "@/lib/seasonalGuides";

// Winter Sale hub data. The picks are fixed here; price, reference price, saving, stock and
// photo come from the Amazon Creators API each time the page is regenerated. If the API cannot
// be reached (or its keys are not set), the last committed snapshot is used and its age decides
// whether prices are shown.

export type SalePick = {
  asin: string;
  name: string;
  brand: string;
  /** Short label above the card. */
  kind: string;
  body: string;
  specs: string[];
};

// Order = order on the page. The first twelve that qualify are shown; the rest are reserves.
export const SALE_PICKS: SalePick[] = [
  {
    asin: "B0G4HZCX6G", brand: "PAETA", kind: "Home reformer", name: "PAETA Aluminum Foldable Pilates Reformer (92 inch)",
    body: "If January is when the reformer finally comes home, this is the one on this page that folds away. The frame is aluminum, the carriage runs on eight wheels, and it stores upright in about 2.7 square feet, per the listing.",
    specs: ["Open 92\" × 25\" × 10\"; folded 16\" × 25\" × 49\"", "5-position pulley riser, 8-level footbar, 3-way headrest", "Jump board included", "400 lb+ capacity, per the listing"],
  },
  {
    asin: "B0HCP2F7X7", brand: "PAETA", kind: "Home reformer", name: "PAETA Wooden Pilates Reformer with Full Track",
    body: "A wooden reformer for a room that can keep it set up. The listing includes a sitting box and a jump board, so the first month of long-box and jumping work needs no extra purchases.",
    specs: ["Oak frame with steel legs, per the listing", "Sitting box and jump board included", "Adjustable ropes, pulley risers, footbar, shoulder pads and headrest", "Ships in three boxes"],
  },
  {
    asin: "B0FRNG2N5H", brand: "BowFlex", kind: "Weights", name: "BowFlex Results Series 552 SelectTech Adjustable Dumbbells (Pair)",
    body: "Lagree is built on slow resistance, and a pair of adjustable dumbbells is the simplest way to train that way between classes. One pair covers 5 to 52.5 lb per hand, so it also grows with you.",
    specs: ["5 to 52.5 lb per dumbbell, 15 settings", "Replaces 15 sets of weights, per the listing", "Storage trays included", "2-year parts warranty"],
  },
  {
    asin: "B0DV7JN7ZD", brand: "Therabody", kind: "Recovery", name: "Therabody Theragun Mini (3rd Gen)",
    body: "The first weeks of a new Pilates or Lagree routine are the sore ones. This is the small Theragun: three speeds, three attachments and one button, sized for a studio bag.",
    specs: ["3 speeds, one-button control", "3 attachments: Dampener, Standard Ball, Thumb", "Bluetooth, with guided routines in the Therabody app", "30% smaller than the original Mini, per the listing"],
  },
  {
    asin: "B09WF4GPPC", brand: "Gaiam", kind: "Mat", name: "Gaiam Premium Print Yoga Mat, 6mm",
    body: "Mat Pilates is the cheapest way to start, and it needs exactly one thing. Six millimeters is the thickness we point most beginners to: enough padding for rolling like a ball, firm enough to balance on.",
    specs: ["68\" × 24\" × 6mm", "Textured non-slip surface", "Free of DEHP, DBP, BBP, DINP, DIDP, DnOP and DnHP, per the listing", "Sold by Amazon.com"],
  },
  {
    asin: "B07H9PDL2Y", brand: "Gaiam", kind: "Mat", name: "Gaiam Essentials Thick Yoga Mat with Strap, 10mm",
    body: "The softer option, for knees and tailbones that complain on a standard mat. At 10mm it trades some stability for cushioning, which suits floor work on hard floors.",
    specs: ["72\" × 24\" × 10mm (2/5 inch) NBR foam", "Carrying strap included", "Wipes clean with a damp cloth", "Sold by Amazon.com"],
  },
  {
    asin: "B072F6QR84", brand: "Tucketts", kind: "Grip socks", name: "Tucketts Allegro Toeless Grip Socks",
    body: "Many reformer and Lagree studios ask for grip socks, so a first class in January often starts with buying a pair. These are the open-toe kind: toes free, grip under the ball and heel.",
    specs: ["Open-toe design with grip dots", "70% recycled cotton, 29% nylon, 1% spandex", "Machine washable", "S/M fits US 6 to 9; one pair"],
  },
  {
    asin: "B009HX5GMI", brand: "Merrithew", kind: "Props", name: "Merrithew Eco-Friendly Pilates Pad",
    body: "A small foam pad from the maker of STOTT PILATES equipment. It goes under the head for a neutral neck on the reformer, under the hips on a barrel, or under the knees in all-fours work.",
    specs: ["14\" × 7.5\" × 0.5\"", "1.5 lb", "Sold by Amazon.com"],
  },
  {
    asin: "B010TJC4IM", brand: "ProBody Pilates", kind: "Props", name: "ProBody Pilates Ball, 9 inch",
    body: "The soft ball that mat and barre classes put between the knees or behind the lower back. It is the least expensive way to make bridges and ab curls harder.",
    specs: ["9 inch diameter", "Anti-burst, latex-free PVC", "12-month replacement offer from the brand, per the listing"],
  },
  {
    asin: "B0D3443GDS", brand: "CAP", kind: "Weights", name: "CAP Neoprene Dumbbell Pair, 2 lb",
    body: "Light hand weights for the arm series in mat Pilates and for barre-style work. Two pounds is a light place to start.",
    specs: ["Two 2 lb weights (4 lb total)", "Iron core with 3 mm neoprene", "Hex heads that do not roll", "Sold by Amazon.com"],
  },
  {
    asin: "B07WQLDKN2", brand: "Tribe Lifting", kind: "Bands", name: "Tribe Lifting Fabric Resistance Bands (Set of 5)",
    body: "Fabric loops for glute bridges, clams and side-lying leg work on the mat. Five levels in one set means the same routine can get harder through the winter.",
    specs: ["5 bands, 10 lb to 75 lb, per the listing", "Woven fabric that does not roll", "12\" × 2\" loops", "1-year manufacturer warranty"],
  },
  {
    asin: "B00BIBMB70", brand: "TriggerPoint", kind: "Recovery", name: "TriggerPoint GRID Foam Roller, 13 inch",
    body: "A short, firm roller for quads and glutes after reformer or Lagree classes. The hollow core keeps its shape, and at 13 inches it fits beside a mat.",
    specs: ["13\" × 5.5\"", "Multi-density surface over a rigid, hollow core", "500 lb weight limit", "Sold by Amazon.com"],
  },
  // Reserves: shown only when one of the picks above stops qualifying.
  {
    asin: "B0DG6SX3VS", brand: "Therabody", kind: "Recovery", name: "Therabody Theragun Relief",
    body: "Therabody's gentlest massage gun: three speeds, one button and three attachments, for people who want something milder after class.",
    specs: ["3 speeds, one-button control", "3 attachments", "Triangle grip"],
  },
  {
    asin: "B008R6WRFU", brand: "Gaiam", kind: "Props", name: "Gaiam Yoga Block",
    body: "A foam block to bring the floor closer in stretches, or to sit on for seated mat work when the hamstrings are tight.",
    specs: ["9\" × 6\" × 4\"", "Latex-free EVA foam", "Sold by Amazon.com"],
  },
];

export const MAX_SALE_ITEMS = 12;

export type LiveOffer = {
  price: string;
  amount: number;
  was?: string;
  /** "List price" or "Was", from the API's saving basis type. */
  wasLabel?: string;
  pct?: number;
  inStock: boolean;
  lowStock?: boolean;
  soldBy?: string;
  image?: string;
  /** Amazon's own deal badge for the listing, when it has one. */
  deal?: string;
};

export type SaleItem = SalePick & { url: string; offer: LiveOffer };

export type SaleData = {
  /** When the prices were read from the API (ms since epoch). */
  checkedAt: number;
  source: "live" | "snapshot";
  /** Picks that are in stock with a real saving, in page order. */
  onSale: SaleItem[];
  /** Picks that are in stock with a price, saving or not: used once the sale has ended. */
  inStock: SaleItem[];
};

const TAG = "pilatescollective-20";
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=${TAG}`;
const RESOURCES = ["offersV2.listings.price", "offersV2.listings.availability", "offersV2.listings.merchantInfo", "offersV2.listings.dealDetails", "images.primary.large"];

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (v && typeof v === "object" ? (v as Raw) : {});

/** One API item to the fields the page prints. Values are used exactly as returned. */
function toOffer(item: Raw): LiveOffer | null {
  const listing = obj((obj(item.offersV2).listings as unknown[] | undefined)?.[0]);
  const price = obj(listing.price);
  const money = obj(price.money);
  const amount = typeof money.amount === "number" ? money.amount : null;
  if (amount === null) return null;
  const basis = obj(price.savingBasis);
  const basisMoney = obj(basis.money);
  const pct = obj(price.savings).percentage;
  const avail = obj(listing.availability).type;
  const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const hasSaving = typeof basisMoney.amount === "number" && typeof pct === "number" && basisMoney.amount > amount;
  const badge = obj(listing.dealDetails).badge;
  return {
    price: typeof money.displayAmount === "string" ? money.displayAmount : usd(amount),
    amount,
    was: hasSaving ? (typeof basisMoney.displayAmount === "string" ? basisMoney.displayAmount : usd(basisMoney.amount as number)) : undefined,
    wasLabel: hasSaving ? (basis.savingBasisType === "WAS_PRICE" ? "Was" : "List price") : undefined,
    pct: hasSaving ? (pct as number) : undefined,
    inStock: avail === "IN_STOCK" || avail === "IN_STOCK_SCARCE",
    lowStock: avail === "IN_STOCK_SCARCE",
    soldBy: typeof obj(listing.merchantInfo).name === "string" ? (obj(listing.merchantInfo).name as string) : undefined,
    image: obj(obj(obj(item.images).primary).large).url as string | undefined,
    deal: typeof badge === "string" && /deal/i.test(badge) ? badge : undefined,
  };
}

async function fetchLive(): Promise<{ checkedAt: number; offers: Record<string, LiveOffer> } | null> {
  const id = process.env.CREATORS_CREDENTIAL_ID;
  const secret = process.env.CREATORS_CREDENTIAL_SECRET;
  if (!id || !secret) return null;
  try {
    const tokenRes = await fetch("https://api.amazon.com/auth/o2/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grant_type: "client_credentials", client_id: id, client_secret: secret, scope: "creatorsapi::default" }),
      signal: AbortSignal.timeout(15000),
    });
    const token = obj(await tokenRes.json()).access_token;
    if (typeof token !== "string") return null;
    const offers: Record<string, LiveOffer> = {};
    const asins = SALE_PICKS.map((p) => p.asin);
    for (let i = 0; i < asins.length; i += 10) {
      const res = await fetch("https://creatorsapi.amazon/catalog/v1/getItems", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "x-marketplace": "www.amazon.com" },
        body: JSON.stringify({ itemIds: asins.slice(i, i + 10), itemIdType: "ASIN", partnerTag: TAG, marketplace: "www.amazon.com", resources: RESOURCES }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) return null;
      const items = (obj(obj(await res.json()).itemsResult).items as Raw[] | undefined) ?? [];
      for (const it of items) {
        const offer = toOffer(it);
        if (offer && typeof it.asin === "string") offers[it.asin] = offer;
      }
    }
    return { checkedAt: Date.now(), offers };
  } catch {
    return null;
  }
}

// At most one round of API calls an hour, however often the pages are regenerated.
const fetchLiveCached = unstable_cache(fetchLive, ["winter-sale-live"], { revalidate: 3600 });

export async function getWinterSale(): Promise<SaleData> {
  const live = await fetchLiveCached();
  const data = live ?? { checkedAt: snapshot.checkedAt, offers: snapshot.offers as Record<string, LiveOffer> };
  const items: SaleItem[] = SALE_PICKS.flatMap((p) => {
    const offer = data.offers[p.asin];
    return offer && offer.inStock ? [{ ...p, url: amz(p.asin), offer }] : [];
  });
  return {
    checkedAt: data.checkedAt,
    source: live ? "live" : "snapshot",
    onSale: items.filter((it) => it.offer.was && (it.offer.pct ?? 0) >= WINTER_SALE.minSavingPct).slice(0, MAX_SALE_ITEMS),
    inStock: items.slice(0, MAX_SALE_ITEMS),
  };
}

/** "Dec 28, 2:11 PM ET": the time of the last Amazon API check, for the one price line on each page. */
export function asOfLabel(ms: number): string {
  const d = new Date(ms);
  const date = d.toLocaleDateString("en-US", { timeZone: "America/New_York", month: "short", day: "numeric" });
  const time = d.toLocaleTimeString("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });
  return `${date}, ${time} ET`;
}
