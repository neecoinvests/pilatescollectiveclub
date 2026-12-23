import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "best-christmas-gifts-for-men";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-reformer-row-studio.png";
const TITLE = "Best Christmas Gifts for Men (2026)";
const DESCRIPTION = "Christmas gifts for men who are hard to buy for: Garmin and Apple watches, Bose headphones, Theragun, a Concept2 rower, adjustable dumbbells and more.";
// Every price on this page was checked with Amazon on this date.
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["christmas gifts for men", "best christmas gifts for men", "christmas gifts for him", "christmas gifts for husband", "christmas gifts for dad", "christmas gifts for boyfriend", "gift ideas for men", "gifts for men who have everything", "fitness gifts for men", "christmas gifts for men 2026"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A row of reformers in a Pilates studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Christmas Gifts for Men",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Gifts for Men",
  h1: "Best Christmas Gifts",
  h1Accent: "for Men (2026): 22 Picks",
  readTime: "11 min read",
  updatedLabel: `Prices checked ${CHECKED}`,
  datePublished: "2026-12-05",
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A row of reformers in a Pilates studio",
  heroCaption: "Tech · Recovery · Home gym · Pilates and mobility",
  intro: [
    "Men are hard to buy for because they tend to buy what they want when they want it. What is left is the upgrade he keeps putting off: the proper headphones, the watch, the machine for the garage.",
    "Below are 22 gifts from $39.99 to 16$ for a husband, dad, boyfriend or brother who likes to stay active. 16 of them cost $100 or more. There is a section on Pilates and mobility too, because more men are taking it up every year. Everything was in stock on Amazon when we checked.",
  ],
  quickPicks: [
    { label: "Best overall", itemId: "bose-quietcomfort-headphones-2nd-gen" },
    { label: "Best watch", itemId: "garmin-instinct-3-amoled-45mm" },
    { label: "Best recovery gift", itemId: "therabody-theragun-prime-plus" },
    { label: "Best home gym gift", itemId: "bowflex-selecttech-552" },
    { label: "The splurge", itemId: "concept2-rowerg" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Gifts by budget",
      columns: ["Gift", "Price", "Good for"],
      rows: [
        ["TriggerPoint Grid Foam Roller, 13 inch", "$33.90", "Tight legs"],
        ["YETI Rambler 26 oz Bottle with Flip Chug Cap", "$40.00", "Gym and car"],
        ["OOFOS OOahh Recovery Slide", "$59.95", "After training"],
        ["CAP Barbell Adjustable Weighted Vest, 60 lb", "$99.99", "Harder walks"],
        ["Ember Mug 3 Smart Heated Mug, 14 oz", "$109.99", "Hot coffee"],
        ["BowFlex SelectTech 840 Adjustable Kettlebell", "$149.00", "Small home gym"],
        ["Hyperice Hypervolt Go 3", "$129.00", "Gym bag"],
        ["Manduka PRO Yoga Mat, 6 mm", "$144.00", "Pilates and stretching"],
        ["Bose QuietComfort Headphones (2nd Gen)", "$199.00", "Commute and travel"],
        ["Apple AirPods Pro 3", "$199.00", "Everyday listening"],
        ["Garmin Instinct 3 AMOLED, 45mm", "$249.99", "Outdoors"],
        ["Oura Ring 5", "$399.00", "Sleep and health tracking"],
        ["BowFlex Results Series 552 SelectTech Adjustable Dumbbells (Pair)", "$379.99", "Home gym"],
        ["Therabody Theragun Prime Plus (Heated)", "$319.99", "Sore muscles"],
        ["Concept2 RowErg Indoor Rowing Machine", "$990.00", "The garage"],
      ],
      note: `Amazon prices checked on ${CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "tech",
      eyebrow: "Tech",
      heading: "Watches, headphones and trackers",
      intro: "The safest category for a man who says he does not need anything.",
      items: [
        xmas("boseQC2", "Best Overall"),
        xmas("garminInstinct3", "Best Watch"),
        gift("appleWatchUltra4", { badge: "Best Apple Watch for Sport" }),
        gift("airpodsPro3", { badge: "Best Earbuds" }),
        xmas("shokzOpenRunPro2", "Best for Runners"),
        gift("whoopOne", { badge: "Best Screen-Free Tracker" }),
        gift("oura5", { badge: "Best Sleep Tracker" }),
      ],
    },
    {
      kind: "products",
      id: "recovery",
      eyebrow: "Recovery",
      heading: "Recovery gifts for sore muscles",
      items: [
        gift("theragunPrimePlus", { badge: "Best Recovery Gift" }),
        xmas("hypervoltGo3", "Best for the Gym Bag"),
        gift("normatec3Legs", { badge: "The Recovery Splurge" }),
        gift("thermBack", { badge: "Best for a Bad Back" }),
        xmas("oofosSlide", "Best Under $60"),
      ],
    },
    {
      kind: "products",
      id: "home-gym",
      eyebrow: "Home gym",
      heading: "Home gym gifts",
      items: [
        xmas("bowflex552", "Best Home Gym Gift"),
        xmas("concept2", "The Splurge"),
        gift("schwinnIC4", { badge: "Best Indoor Bike" }),
        xmas("bowflexKettlebell", "Best for Small Spaces"),
        xmas("capVest", "Best Under $100"),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "Pilates and mobility",
      heading: "Gifts for Pilates and mobility",
      intro: "Plenty of athletes use Pilates for core strength and mobility, and a good mat and roller are all he needs to start at home.",
      items: [
        xmas("mandukaPro", "Best Mat"),
        xmas("optpRoller", "Best Full-Length Roller"),
        xmas("triggerPointGrid", "Best Small Roller"),
      ],
    },
    {
      kind: "products",
      id: "everyday",
      eyebrow: "Everyday",
      heading: "Small gifts he will use daily",
      items: [
        xmas("emberMug3", "Best Daily-Use Gift"),
        xmas("yetiRambler26", "Best Bottle"),
      ],
    },
  ],
  faqs: [
    { q: "What is the best Christmas gift for a man?", a: `Bose QuietComfort Headphones ($199.00) are our top pick, because almost every man will use them. For someone who trains, the Theragun Prime Plus ($319.99) or a pair of BowFlex adjustable dumbbells ($379.99) are the stronger choices.` },
    { q: "What do you get a man who has everything?", a: `Pick an upgrade or something he would not think of. A mug that keeps coffee hot ($99.99), recovery slides ($59.95) or a heated massage gun ($319.99) tend to be new to him.` },
    { q: "What is a good Christmas gift for my husband?", a: `Think about what he does most. A Garmin Instinct 3 ($249.99) for the outdoors, a Concept2 RowErg ($990.00) for the garage, or AirPods Pro 3 ($199.00) for everyday use.` },
    { q: "What is a good Christmas gift for dad?", a: `Comfort and recovery gifts go down well: the Therabody ThermBack LED ($329.99) for a sore back, the Ember Mug 3 ($109.99) for his coffee, or OOFOS recovery slides ($59.95) for around the house.` },
    { q: "What is a good Christmas gift for men under $100?", a: `The CAP Barbell weighted vest ($99.99), OOFOS recovery slides ($59.95), the OPTP PRO-Roller ($62.99) and the YETI Rambler ($40.00) were all under $100 when we checked.` },
    { q: "Is Pilates a good gift idea for men?", a: `Yes. Many men use Pilates for core strength, mobility and injury prevention. A mat and a foam roller cover home practice, and our Pilates for men guide explains how to start.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${CHECKED}, and favored strong sellers from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Luxury Fitness Christmas Gifts for Him", excerpt: "Big-ticket fitness and recovery gifts.", href: "/blog/luxury-fitness-christmas-gifts-for-him", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Gifts", readTime: "10 min read" },
    { title: "Pilates for Men", excerpt: "Why more men are taking up Pilates, and how to start.", href: "/blog/pilates-for-men", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Gifts", readTime: "10 min read" },
    { title: "Fitness Tech Christmas Gifts", excerpt: "Apple Watch, Garmin, Oura, WHOOP and earbuds compared.", href: "/blog/fitness-tech-christmas-gifts-for-pilates-lovers", imageUrl: "/pictures/stitch-pilates-essentials-logbook.png", category: "Gifts", readTime: "10 min read" },
    { title: "Luxury Recovery Christmas Gifts", excerpt: "Normatec, JetBoots, Theragun and more.", href: "/blog/luxury-recovery-christmas-gifts-for-pilates", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
