import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";
import PartnerBrandEntry from "@/components/PartnerBrandEntry";

const SLUG = "best-fitness-christmas-gifts-under-50";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-shelf-props.png";
const TITLE = "Best Fitness Christmas Gifts Under $50 (2026)";
const DESCRIPTION = "Fitness Christmas gifts under $50: Stanley and Owala bottles, foam rollers, running socks, gym bags, bands and AirTag, with regular Amazon prices.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["fitness gifts under 50", "fitness christmas gifts under $50", "cheap fitness gifts", "gym gifts under 25", "stocking stuffers for fitness lovers", "secret santa fitness gifts", "white elephant fitness gifts", "workout gifts under 30"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Props on a studio shelf" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

// Paid placement: Bodynam (Featured Partner card). Copy, label, button and link supplied by Bodynam.
export const PARTNER_ENTRY = (
  <div id="bodynam" className="scroll-mt-28">
    <PartnerBrandEntry
      variant="brand"
      brandName="Bodynam"
      label="Best Premium Grip Socks"
      imageSrc="/pictures/partners/bodynam-grip-socks.webp"
      imageAlt="Legs raised over a mat in Bodynam sage grip socks, holding a marbled yoga block between the calves"
      imagePosition="center 24%"
      imageHeight={400}
      details={[]}
      description="The pair she'll reach for every class. Bodynam's premium grip socks have an elevated heel that holds the back of the heel on the footbar, grip pressed into the knit so it lasts, and silicone from heel to toe. The Ankle ($24) and The Crew ($26) come by the pair in quiet neutral shades, in sizes S and M. Grip it or send it back. 30 days."
      pointsHeading=""
      points={[]}
      ctaLabel="Shop Bodynam"
      ctaHref="https://bodynam.com/collections/grip-socks?utm_source=pilatescollectiveclub&utm_medium=referral&utm_campaign=gifts-under-50"
      sourceNote="Details from Bodynam."
    />
  </div>
);

export const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Fitness Christmas Gifts Under $50",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Under $50",
  h1: "Best Fitness Christmas Gifts",
  h1Accent: "Under $50 (2026): 24 Picks",
  readTime: "11 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Props on a studio shelf",
  heroCaption: "Under $15 · $15 to $30 · $30 to $50 · Pilates",
  intro: [
    "A fitness gift does not need to be expensive to be used every week. The best cheap gifts are the boring, practical ones: the bottle, the socks, the roller, the bag.",
    "Below are 24 gifts from $7.99 to $50, grouped by budget, for Secret Santa, stockings and everything in between, with a section of Pilates gifts at the end. Prices are regular Amazon prices; every item was in stock when we checked and most are best sellers in their category.",
  ],
  quickPicks: [
    { label: "Best under $10", itemId: "kieba-massage-balls" },
    { label: "Best under $20", itemId: "balega-hidden-comfort" },
    { label: "Best under $30", itemId: "owala-freesip-24-oz" },
    { label: "Best under $50", itemId: "stanley-quencher-40-oz" },
    { label: "Best recovery gift", itemId: "triggerpoint-grid-foam-roller" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Top picks by budget",
      columns: ["Budget", "Gift", "Regular price"],
      rows: [
        ["Under $10", "Kieba Massage Lacrosse Balls, Set of 2", "$7.99"],
        ["Under $15", "Gymreapers Lifting Wrist Straps", "$14.95"],
        ["Under $20", "Balega Hidden Comfort Running Socks", "$17.00"],
        ["Under $30", "Owala FreeSip Stainless Steel Water Bottle, 24 oz", "$29.99"],
        ["Under $40", "TriggerPoint Grid Foam Roller, 13 inch", "$39.99"],
        ["Under $50", "Stanley Quencher H2.0 FlowState Tumbler, 40 oz", "$45.00"],
      ],
      note: `Regular Amazon prices checked on ${GIFTS_CHECKED}. Many of these are discounted through Cyber Monday, so the price on Amazon may be lower today.`,
    },
    {
      kind: "products",
      id: "under-15",
      eyebrow: "Under $15",
      heading: "Fitness gifts under $15",
      intro: "Secret Santa and stocking territory.",
      items: [
        xmas("kiebaBalls", "Best Under $10"),
        xmas("jumpRope", "Best Cardio Gift"),
        xmas("blenderBottleClassic", "Best for Gym Goers"),
        xmas("toeSpacers", "Best for Tired Feet"),
        xmas("gymreapersStraps", "Best for Lifters"),
      ],
    },
    {
      kind: "products",
      id: "under-30",
      eyebrow: "$15 to $30",
      heading: "Fitness gifts from $15 to $30",
      items: [
        xmas("balegaHidden", "Best Under $20"),
        xmas("feeturesElite", "Best Snug Sock"),
        xmas("amazonBasicsRoller", "Best Budget Roller"),
        xmas("gaiamBlock", "Best for Yoga and Pilates"),
        xmas("tribeBands", "Best Bands"),
        xmas("petzlTikkina", "Best for Dark Mornings"),
        xmas("vinsguirAbWheel", "Best Core Gift"),
        xmas("airtag2", "Best Tech Gift"),
        xmas("owala24", "Best Under $30"),
        xmas("goodrOG", "Best Sunglasses"),
      ],
    },
    {
      kind: "products",
      id: "under-50",
      eyebrow: "$30 to $50",
      heading: "Fitness gifts from $30 to $50",
      items: [
        xmas("triggerPointGrid", "Best Recovery Gift"),
        xmas("gaiamPremium", "Best Mat"),
        xmas("nathanZipster", "Best for Runners"),
        xmas("stanleyQuencher", "Best Under $50"),
        xmas("nikeBrasilia", "Best Gym Bag"),
        xmas("adidasDefender", "Best Seller"),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "For the Pilates fan",
      heading: "Gifts for the Pilates fan",
      intro: "Most Pilates kit costs well under $50. Grip socks are required at most reformer studios, so they never go to waste.",
      items: [
        xmas("proBodyBall", "Best Pilates Gift Under $15"),
        xmas("ultraFitCircle", "Best Pilates Prop"),
        gift("taviSocks", { badge: "Best Grip Socks" }),
      ],
    },
  ],
  faqs: [
    { q: "What is a good fitness gift under $50?", a: `The Stanley Quencher 40 oz tumbler ($45.00), the TriggerPoint Grid foam roller ($39.99) and a Nike Brasilia duffel ($45.00) are all useful, well-known gifts at or under $50.` },
    { q: "What is a good fitness gift under $25?", a: `Running socks from Balega or Feetures, a Gaiam yoga block, fabric resistance bands, a Petzl headlamp or a foam roller.` },
    { q: "What is a good Secret Santa gift for a gym lover?", a: `Keep it under $15: massage balls, a speed rope, a BlenderBottle shaker or lifting straps. For Pilates fans, see our Pilates Secret Santa guide.` },
    { q: "What are good stocking stuffers for fitness lovers?", a: `Small and flat things: socks, toe spacers, massage balls, an AirTag for the gym bag and lifting straps.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${GIFTS_CHECKED}, and favored the ones with the strongest Amazon sales rank from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the regular Amazon prices we checked on ${GIFTS_CHECKED}. Many of these gifts are discounted through Cyber Monday (November 30), so you may see a lower price on Amazon. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Christmas Gifts for Fitness Lovers", excerpt: "Massage guns, dumbbells, trackers and bottles they will use.", href: "/blog/best-christmas-gifts-for-fitness-lovers", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Gifts", readTime: "10 min read" },
    { title: "Pilates Christmas Stocking Stuffers", excerpt: "Small, useful gifts under $35.", href: "/blog/pilates-christmas-stocking-stuffers", imageUrl: "/pictures/stitch-grip-socks-footbar.png", category: "Gifts", readTime: "10 min read" },
    { title: "Christmas Gifts for Runners", excerpt: "Watches, belts, socks and recovery gear.", href: "/blog/best-christmas-gifts-for-runners", imageUrl: "/pictures/stitch-water-towel-bench.png", category: "Gifts", readTime: "10 min read" },
    { title: "Christmas Gifts for Yoga Lovers", excerpt: "Mats, props and wind-down gifts from $10 to $399.", href: "/blog/best-christmas-gifts-for-yoga-lovers", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Guide({ showPartner = false }: { showPartner?: boolean }) {
  return <EquipmentGuide {...GUIDE} partnerEntry={showPartner ? PARTNER_ENTRY : undefined} />;
}
