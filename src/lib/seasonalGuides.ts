// Shared data for the Cyber Monday deal guides and Christmas gift guides.
// The Black Friday equivalents live in blackFriday.ts.

export const CM_DATE = "Monday, November 30, 2026";
export const XMAS_DATE = "Friday, December 25, 2026";

// Date the prices on the Christmas pages were last
// checked against live Amazon listings. Update it whenever prices are refreshed.
export const SEASONAL_PRICES_CHECKED = "December 14, 2026";
export const SEASONAL_PRICES_CHECKED_ISO = "2026-12-14";

// Cyber Monday pages were re-checked separately, once Amazon's Black Friday deals went live.
export const CM_PRICES_CHECKED = "November 28, 2026";
export const CM_PRICES_CHECKED_ISO = "2026-11-28";

export type SeasonalGuide = {
  href: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  group: string;
};

export const CM_GUIDES: SeasonalGuide[] = [
  { href: "/blog/cyber-monday-pilates-deals", title: "Cyber Monday Pilates Deals 2026", excerpt: "2026 recap: reformers, equipment, clothing and gifts, with sale and regular prices.", imageUrl: "/pictures/stitch-luxury-studio-wide.png", group: "Cyber Monday" },
  { href: "/blog/cyber-monday-pilates-reformer-deals", title: "Cyber Monday Pilates Reformer Deals", excerpt: "Home reformers from under $300 to studio-grade, with 2026 sale and regular prices.", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", group: "Cyber Monday" },
  { href: "/blog/black-friday-cyber-monday-studio-reformer-deals", title: "Black Friday & Cyber Monday Studio Reformer Deals", excerpt: "Balanced Body, Merrithew, Align and PersonalHour: regular prices on 12 studio-grade reformers.", imageUrl: "/pictures/stitch-reformers-aerial-row.png", group: "Cyber Monday" },
  { href: "/blog/black-friday-cyber-monday-recovery-deals", title: "Black Friday & Cyber Monday Recovery Deals", excerpt: "Normatec, JetBoots and Theragun: 2026 sale prices and prices after the sale.", imageUrl: "/pictures/stitch-studio-bench-towels.png", group: "Cyber Monday" },
  { href: "/blog/cyber-monday-pilates-equipment-deals", title: "Cyber Monday Pilates Equipment Deals", excerpt: "Mats, rings, balls, rollers, weights and recovery tools for a home setup.", imageUrl: "/pictures/stitch-studio-shelf-props.png", group: "Cyber Monday" },
  { href: "/blog/cyber-monday-pilates-clothing-deals", title: "Cyber Monday Pilates Clothing Deals", excerpt: "Leggings, bras, layers, grip socks and bags for class.", imageUrl: "/pictures/stitch-retail-activewear.png", group: "Cyber Monday" },
  { href: "/blog/cyber-monday-pilates-gift-deals", title: "Cyber Monday Pilates Gift Deals", excerpt: "Pilates gifts at every budget, from stocking fillers to big-ticket, with 2026 sale prices.", imageUrl: "/pictures/stitch-props-cork-ring.png", group: "Cyber Monday" },
];

export const XMAS_GUIDES: SeasonalGuide[] = [
  { href: "/blog/pilates-christmas-gifts-over-500", title: "Pilates Christmas Gifts Over $500", excerpt: "13 splurge gifts: reformers, the Lagree Micro, Normatec and Theragun.", imageUrl: "/pictures/stitch-luxury-studio-wide.png", group: "Christmas" },
  { href: "/blog/home-pilates-studio-christmas-gift", title: "Home Pilates Studio Christmas Gift", excerpt: "Reformers with towers, a Cadillac, barrel and chair.", imageUrl: "/pictures/stitch-reformer-row-studio.png", group: "Christmas" },
  { href: "/blog/luxury-recovery-christmas-gifts-for-pilates", title: "Luxury Recovery Christmas Gifts", excerpt: "Compression boots, massage guns, a sauna blanket and Oura Ring 5.", imageUrl: "/pictures/stitch-studio-bench-towels.png", group: "Christmas" },
  { href: "/blog/best-home-workout-machine-christmas-gift", title: "Home Workout Machine Christmas Gifts", excerpt: "Reformer, Lagree Micro or indoor bike? Compared.", imageUrl: "/pictures/stitch-reformer-spring-detail.png", group: "Christmas" },
  { href: "/blog/lagree-micro-christmas-gift", title: "The Lagree Micro Christmas Gift Guide", excerpt: "The complete home Lagree setup, with bundle prices.", imageUrl: "/pictures/stitch-reformer-loops-hooks.png", group: "Christmas" },
  { href: "/blog/fitness-tech-christmas-gifts-for-pilates-lovers", title: "Fitness Tech Christmas Gifts", excerpt: "Apple Watch, Garmin, Oura, WHOOP and earbuds compared.", imageUrl: "/pictures/stitch-pilates-essentials-logbook.png", group: "Christmas" },
  { href: "/blog/luxury-fitness-christmas-gifts-for-him", title: "Luxury Fitness Christmas Gifts for Him", excerpt: "14 premium gifts, from watches to home machines.", imageUrl: "/pictures/stitch-studio-modern-row.png", group: "Christmas" },
  { href: "/blog/best-pilates-christmas-gifts", title: "Best Pilates Christmas Gifts", excerpt: "Our main Christmas gift guide for Pilates lovers.", imageUrl: "/pictures/stitch-props-cork-ring.png", group: "Christmas" },
  { href: "/blog/pilates-christmas-stocking-stuffers", title: "Pilates Christmas Stocking Stuffers", excerpt: "Small, useful gifts under $35 that fit in a stocking.", imageUrl: "/pictures/stitch-grip-socks-footbar.png", group: "Christmas" },
  { href: "/blog/pilates-secret-santa-christmas-gifts", title: "Pilates Secret Santa Christmas Gifts", excerpt: "Crowd-pleasing Pilates gifts under $30 for office and studio swaps.", imageUrl: "/pictures/stitch-studio-shelf-props.png", group: "Christmas" },
  { href: "/blog/best-pilates-christmas-gifts-for-her", title: "Pilates Christmas Gifts for Her", excerpt: "Thoughtful gifts for the woman who lives in her grip socks.", imageUrl: "/pictures/stitch-retail-activewear.png", group: "Christmas" },
  { href: "/blog/reformer-pilates-christmas-gifts", title: "Reformer Pilates Christmas Gifts", excerpt: "From grip socks to a home reformer, gifts for reformer regulars.", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", group: "Christmas" },
  { href: "/blog/best-christmas-gifts-for-fitness-lovers", title: "Christmas Gifts for Fitness Lovers", excerpt: "Massage guns, dumbbells, trackers and bottles they will use.", imageUrl: "/pictures/stitch-studio-modern-row.png", group: "Christmas" },
  { href: "/blog/best-christmas-gifts-for-yoga-lovers", title: "Christmas Gifts for Yoga Lovers", excerpt: "Mats, props and wind-down gifts from $10 to $299.", imageUrl: "/pictures/stitch-mat-setup-beige.png", group: "Christmas" },
  { href: "/blog/best-christmas-gifts-for-runners", title: "Christmas Gifts for Runners", excerpt: "Watches, belts, socks and recovery gear.", imageUrl: "/pictures/stitch-water-towel-bench.png", group: "Christmas" },
  { href: "/blog/best-self-care-christmas-gifts", title: "Self-Care Christmas Gifts", excerpt: "Sleep, bath and massage gifts for a slower December.", imageUrl: "/pictures/stitch-studio-bench-towels.png", group: "Christmas" },
  { href: "/blog/best-christmas-gifts-for-mom", title: "Christmas Gifts for Mom", excerpt: "Comfort, sleep and wellness gifts for mom.", imageUrl: "/pictures/stitch-luxury-studio-wide.png", group: "Christmas" },
  { href: "/blog/best-christmas-gifts-for-wife", title: "Christmas Gifts for Your Wife", excerpt: "Main presents she will use all year.", imageUrl: "/pictures/stitch-studio-round-mirror.png", group: "Christmas" },
  { href: "/blog/best-christmas-gifts-for-men", title: "Christmas Gifts for Men", excerpt: "Tech, recovery and home-gym gifts for him.", imageUrl: "/pictures/stitch-reformer-row-studio.png", group: "Christmas" },
  { href: "/blog/best-fitness-christmas-gifts-under-50", title: "Fitness Christmas Gifts Under $50", excerpt: "24 useful gifts from $8 to $50.", imageUrl: "/pictures/stitch-studio-shelf-props.png", group: "Christmas" },
];

// ─── Seasons ────────────────────────────────────────────────────────────────
// One place for what the site treats as "in season". Everything seasonal on the
// homepage, header, footer and banner reads from here.

/** Christmas and gift guides are promoted from mid October to Christmas Day. Outside that
 *  window they stay live and indexed but leave the homepage, the header menu and "latest" lists. */
export const GIFT_SEASON = { start: { month: 10, day: 15 }, end: { month: 12, day: 25 } };

export function isGiftSeason(now: Date = new Date()): boolean {
  const md = (now.getUTCMonth() + 1) * 100 + now.getUTCDate();
  return md >= GIFT_SEASON.start.month * 100 + GIFT_SEASON.start.day && md <= GIFT_SEASON.end.month * 100 + GIFT_SEASON.end.day;
}

/** True for Christmas, gift, stocking stuffer, Secret Santa and advent content. */
export function isGiftContent(item: { href: string; title?: string; category?: string }): boolean {
  return /christmas|xmas|gift|stocking|secret-santa|santa|advent/i.test(`${item.href} ${item.title ?? ""} ${item.category ?? ""}`);
}

/** Drops gift content from a list while gifts are out of season. */
export function inSeason<T extends { href: string; title?: string; category?: string }>(items: T[], now: Date = new Date()): T[] {
  return isGiftSeason(now) ? items : items.filter((it) => !isGiftContent(it));
}

/** Amazon's Winter Sale. The banner, the homepage strip and the links from guides show only
 *  between start and end, and only while `enabled` is true. The end date is never printed on
 *  the site: Amazon can change it. The hub at `hubHref` stays online all year and switches to
 *  an "ended" state by itself. */
export const WINTER_SALE = {
  enabled: true,
  startIso: "2026-12-26T08:00:00Z", // December 26, 2026, 12:00 AM Pacific
  endIso: "2027-01-12T07:59:59Z", // January 11, 2027, 11:59 PM Pacific
  hubHref: "/winter-sale",
  /** Guides that carry a short link back to the hub while the sale runs. */
  linkFromGuides: ["lagree-vs-barre", "how-often-should-you-do-lagree", "how-much-does-lagree-cost", "best-pilates-reformer-under-3000"],
  /** Prices older than this are hidden and replaced by "Check price on Amazon". */
  maxPriceAgeMs: 24 * 60 * 60 * 1000,
  /** A pick stays on the hub during the sale only while Amazon reports at least this saving. */
  minSavingPct: 10,
};

export type SaleState = "off" | "on" | "ended";

export function winterSaleState(now: number = Date.now()): SaleState {
  if (now > Date.parse(WINTER_SALE.endIso)) return "ended";
  if (!WINTER_SALE.enabled || now < Date.parse(WINTER_SALE.startIso)) return "off";
  return "on";
}

// Runs in the browser before the page paints: pages are prerendered, so the HTML can be older
// than the sale's end. It tags <html> so sale-only parts are hidden without a layout shift.
export const WINTER_SALE_FLAG_JS = `(function(){var n=Date.now(),d=document.documentElement,s=${Date.parse(WINTER_SALE.startIso)},e=${Date.parse(WINTER_SALE.endIso)};if(!(${WINTER_SALE.enabled}&&n>=s&&n<=e))d.classList.add("ws-off");if(n>e)d.classList.add("ws-ended")})();`;
