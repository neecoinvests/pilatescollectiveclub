import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "best-christmas-gifts-for-fitness-lovers";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-modern-row.png";
const TITLE = "Best Christmas Gifts for Fitness Lovers (2026)";
const DESCRIPTION = "Christmas gifts for fitness lovers: Theragun, BowFlex adjustable dumbbells, Bala Bangles, Fitbit, Shokz, Stanley and Owala, with prices checked on Amazon.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["christmas gifts for fitness lovers", "fitness christmas gifts", "gifts for gym lovers", "gym gifts for christmas", "fitness gifts for her", "fitness gifts for him", "workout gifts", "best fitness gifts 2026"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A modern studio with a row of reformers" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Christmas Gifts for Fitness Lovers",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Fitness Gifts",
  h1: "Best Christmas Gifts",
  h1Accent: "for Fitness Lovers (2026): 19 Picks",
  readTime: "12 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A modern studio with a row of reformers",
  heroCaption: "Recovery · Training gear · Tech · Hydration · Pilates",
  intro: [
    "Fitness people are easy to buy for once you stop guessing at clothes sizes. The gifts that land are the ones that get used every week: something that helps them recover, something that makes training at home easier, or a better version of a thing they already carry to class.",
    "Below are 19 gifts from $13.95 to $549.99, from Therabody, BowFlex, Bala, Fitbit, Apple, Shokz, Stanley and Owala, with a section of Pilates gifts for the reformer and mat regulars. Every one was in stock on Amazon when we checked, and we favored the best sellers in each category.",
  ],
  quickPicks: [
    { label: "Best overall gift", itemId: "theragun-relief" },
    { label: "Best big gift", itemId: "bowflex-selecttech-552" },
    { label: "Best for Pilates fans", itemId: "bala-bangles-1-lb" },
    { label: "Best tracker under $200", itemId: "fitbit-charge-6" },
    { label: "Best under $50", itemId: "stanley-quencher-40-oz" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Gifts by budget",
      columns: ["Gift", "Regular price", "Best for"],
      rows: [
        ["Gymreapers Lifting Wrist Straps", "$14.95", "Lifters"],
        ["Owala FreeSip Stainless Steel Water Bottle, 24 oz", "$29.99", "Anyone"],
        ["Stanley Quencher H2.0 FlowState Tumbler, 40 oz", "$45.00", "Anyone"],
        ["Bala Bangles Wrist and Ankle Weights, 1 lb", "$55.00", "Pilates and walking"],
        ["Theragun Relief Massage Gun", "$159.99", "Sore muscles"],
        ["Google Fitbit Charge 6", "$159.95", "Tracking"],
        ["Shokz OpenRun Pro 2", "$179.95", "Runners and cyclists"],
        ["BowFlex Results Series 552 SelectTech Adjustable Dumbbells (Pair)", "$399.99", "Home gyms"],
        ["Therabody JetBoots Prime", "$549.99", "Serious recovery"],
      ],
      note: `Regular Amazon prices checked on ${GIFTS_CHECKED}. Many of these are discounted through Cyber Monday, so the price on Amazon may be lower today.`,
    },
    {
      kind: "products",
      id: "recovery",
      eyebrow: "Recovery",
      heading: "Recovery gifts",
      intro: "Recovery gifts are the safest choice: no sizes, and everybody who trains is sore somewhere.",
      items: [
        xmas("theragunRelief", "Best Overall Gift"),
        xmas("theragunMini3", "Best for Travel"),
        xmas("triggerPointGrid", "Best Foam Roller"),
        gift("jetbootsPrime", { badge: "The Splurge" }),
      ],
    },
    {
      kind: "products",
      id: "training",
      eyebrow: "Training gear",
      heading: "Gear for training at home and at the gym",
      items: [
        xmas("bowflex552", "Best Big Gift"),
        xmas("balaBangles1", "Best for Pilates Fans"),
        xmas("tribeBands", "Best Bands"),
        xmas("gymreapersStraps", "Best for Lifters"),
        xmas("adidasDefender", "Best Gym Bag"),
      ],
    },
    {
      kind: "products",
      id: "tech",
      eyebrow: "Tech",
      heading: "Trackers and headphones",
      items: [
        xmas("fitbitCharge6", "Best Tracker Under $200"),
        gift("appleWatchSE3", { badge: "Best for iPhone Users" }),
        xmas("shokzOpenRunPro2", "Best Open-Ear Headphones"),
        gift("airpodsPro3", { badge: "Best Earbuds" }),
      ],
    },
    {
      kind: "products",
      id: "hydration",
      eyebrow: "Hydration",
      heading: "Bottles and shakers",
      items: [
        xmas("stanleyQuencher", "Best Under $50"),
        xmas("owala24", "Best Leakproof Bottle"),
        xmas("blenderBottleSteel", "Best Shaker"),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "For the Pilates fan",
      heading: "Gifts for the Pilates fan",
      intro: "Pilates kit is small, useful and easy to wrap. If they have a reformer or mat class in their week, start here.",
      items: [
        xmas("ultraFitCircle", "Best Pilates Prop"),
        gift("taviSocks", { badge: "Best Grip Socks" }),
        xmas("proBodyBall", "Best Pilates Stocking Stuffer"),
      ],
    },
  ],
  faqs: [
    { q: "What is a good Christmas gift for someone who loves fitness?", a: `A recovery tool is the safest choice. The Theragun Relief (regular price $159.99) suits almost anyone, and a TriggerPoint Grid foam roller does a similar job for under $40. For a bigger gift, BowFlex 552 adjustable dumbbells replace 15 pairs of weights.` },
    { q: "What do you buy a gym lover who has everything?", a: `Go for things that wear out or get lost: lifting straps, a shaker, a new bottle, a gym bag. Or upgrade something they already use, such as open-ear headphones for running outside.` },
    { q: "What is a good fitness gift under $50?", a: `The Stanley Quencher 40 oz ($45.00), the Owala FreeSip 24 oz ($29.99), the TriggerPoint Grid roller ($39.99) and the adidas Defender duffel ($50.00) are all at or under $50 at regular price. Our guide to fitness gifts under $50 has more.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${GIFTS_CHECKED}, and favored the ones with the strongest Amazon sales rank from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "When should I order for Christmas delivery?", a: `Christmas is Friday, December 25, 2026. Delivery dates vary by item and address, so check the date Amazon shows at checkout and order early for anything sold by a third-party seller.` },
    { q: "Are these prices final?", a: `They are the regular Amazon prices we checked on ${GIFTS_CHECKED}. Many of these gifts are discounted through Cyber Monday (November 30), so you may see a lower price on Amazon. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Fitness Christmas Gifts Under $50", excerpt: "24 useful gifts from $8 to $50.", href: "/blog/best-fitness-christmas-gifts-under-50", imageUrl: "/pictures/stitch-studio-shelf-props.png", category: "Gifts", readTime: "10 min read" },
    { title: "Christmas Gifts for Runners", excerpt: "Watches, belts, socks and recovery gear.", href: "/blog/best-christmas-gifts-for-runners", imageUrl: "/pictures/stitch-water-towel-bench.png", category: "Gifts", readTime: "10 min read" },
    { title: "Fitness Tech Christmas Gifts", excerpt: "Apple Watch, Garmin, Oura, WHOOP and earbuds compared.", href: "/blog/fitness-tech-christmas-gifts-for-pilates-lovers", imageUrl: "/pictures/stitch-pilates-essentials-logbook.png", category: "Gifts", readTime: "10 min read" },
    { title: "Luxury Recovery Christmas Gifts", excerpt: "Normatec, JetBoots, Theragun and more.", href: "/blog/luxury-recovery-christmas-gifts-for-pilates", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
