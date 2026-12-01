// Shared data for the Black Friday / Cyber Monday deal guides.

export const BF_DATES = {
  blackFriday: "Friday, November 27, 2026",
  cyberMonday: "Monday, November 30, 2026",
  blackFridayIso: "2026-11-27",
};

// Date the prices on every Black Friday page were last checked against live
// Amazon listings. Update it whenever prices are refreshed.
export const BF_PRICES_CHECKED = "November 28, 2026";
export const BF_PRICES_CHECKED_ISO = "2026-11-28";

// After the event: date every deal page was re-priced at Amazon's regular prices.
// BF_PRICES_CHECKED above stays as the date of the in-sale snapshot quoted in the copy.
export const POST_SALE_CHECKED = "December 1, 2026";
export const POST_SALE_CHECKED_ISO = "2026-12-01";

// Amazon's Black Friday event (deals badged "Cyber Monday Deal" in the Creators API):
// November 19 to November 30, 2026, 11:59 PM Pacific.
export const BF_DEALS_END = "November 30, 2026";
export const BF_DEALS_END_ISO = "2026-11-30";

export type BfGuide = {
  href: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  group: "Pilates" | "Lagree" | "Spin";
};

export const BF_GUIDES: BfGuide[] = [
  { href: "/blog/black-friday-pilates-deals", title: "Pilates Black Friday and Cyber Monday Deals 2026", excerpt: "2026 recap: the Pilates, Lagree and spin gear Amazon discounted, with sale and regular prices.", imageUrl: "/pictures/stitch-luxury-studio-wide.png", group: "Pilates" },
  { href: "/blog/black-friday-pilates-reformer-deals", title: "Pilates Reformer Black Friday and Cyber Monday Deals", excerpt: "2026 recap: five PAETA and DELAVIN home reformers were up to 26% off.", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", group: "Pilates" },
  { href: "/blog/black-friday-pilates-clothing-deals", title: "Pilates Clothing Black Friday and Cyber Monday Deals", excerpt: "2026 recap: seven leggings, bras and grip socks that were on an Amazon deal.", imageUrl: "/pictures/stitch-retail-activewear.png", group: "Pilates" },
  { href: "/blog/black-friday-pilates-gifts-under-50", title: "Pilates Gifts Under $50 for Black Friday and Cyber Monday", excerpt: "2026 recap: five gifts under $50 that were on a deal, with regular prices.", imageUrl: "/pictures/stitch-props-cork-ring.png", group: "Pilates" },
  { href: "/blog/pilates-equipment-black-friday-guide", title: "Pilates Equipment Black Friday and Cyber Monday Guide", excerpt: "Which equipment actually moves on price in November, and which never does.", imageUrl: "/pictures/stitch-studio-shelf-props.png", group: "Pilates" },
  { href: "/blog/black-friday-cyber-monday-studio-reformer-deals", title: "Black Friday & Cyber Monday Studio Reformer Deals", excerpt: "Balanced Body, Merrithew, Align and PersonalHour: regular prices on 12 studio-grade reformers.", imageUrl: "/pictures/stitch-reformers-aerial-row.png", group: "Pilates" },
  { href: "/blog/black-friday-cyber-monday-recovery-deals", title: "Black Friday & Cyber Monday Recovery Deals", excerpt: "Normatec, JetBoots and Theragun: 2026 sale prices and prices after the sale.", imageUrl: "/pictures/stitch-studio-bench-towels.png", group: "Pilates" },
  { href: "/blog/black-friday-lagree-deals", title: "Lagree Black Friday and Cyber Monday Deals 2026", excerpt: "The Lagree Micro, its add-ons and the home setup, with regular prices.", imageUrl: "/pictures/stitch-reformer-spring-detail.png", group: "Lagree" },
  { href: "/blog/black-friday-lagree-clothing-gear", title: "Lagree Clothing & Gear Black Friday and Cyber Monday Deals", excerpt: "2026 recap: grip socks, fitted kit and a gym bag that were on a deal.", imageUrl: "/pictures/stitch-grip-socks-footbar.png", group: "Lagree" },
  { href: "/blog/black-friday-spin-deals", title: "Spin & Indoor Cycling Black Friday and Cyber Monday Deals", excerpt: "2026 recap: a Sunny smart bike was 33% off, plus COOSPO sensors.", imageUrl: "/pictures/stitch-studio-modern-row.png", group: "Spin" },
];
