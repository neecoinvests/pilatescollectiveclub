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
