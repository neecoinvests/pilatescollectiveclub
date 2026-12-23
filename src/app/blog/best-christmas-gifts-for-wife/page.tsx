import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "best-christmas-gifts-for-wife";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-round-mirror.png";
const TITLE = "Best Christmas Gifts for Wife (2026)";
const DESCRIPTION = "Christmas gifts for your wife she will love: Oura Ring 5, Apple Watch, a Slip silk pillowcase, UGG slippers, an LED face mask, a home reformer and more.";
// Every price on this page was checked with Amazon on this date.
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["christmas gifts for wife", "best christmas gifts for wife", "gifts for wife", "christmas gift ideas for wife", "what to get my wife for christmas", "luxury gifts for wife", "romantic christmas gifts for wife", "gifts for wife who has everything", "christmas gifts for wife 2026"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A round mirror in a boutique studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Christmas Gifts for Wife",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Gifts for Your Wife",
  h1: "Best Christmas Gifts",
  h1Accent: "for Your Wife (2026): 22 Picks",
  readTime: "11 min read",
  updatedLabel: `Prices checked ${CHECKED}`,
  datePublished: "2026-12-05",
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A round mirror in a boutique studio",
  heroCaption: "Big gifts · Skincare and sleep · Cosy · For her Pilates class",
  intro: [
    "The best gift for your wife is the thing she has looked at twice and not bought. It is usually a nicer version of something she uses every day, or something that gives her an hour to herself.",
    "Below are 22 gifts from $11.98 to 17$. 17 of them cost $100 or more, because this is the main present and not the stocking. We leaned toward wellbeing: sleep, skincare, comfort and the Pilates class she never misses. Everything was in stock on Amazon when we checked.",
  ],
  quickPicks: [
    { label: "Best overall", itemId: "oura-ring-5" },
    { label: "Best under $150", itemId: "slip-silk-pillowcase-queen" },
    { label: "Best cosy gift", itemId: "ugg-tasman-ii-slipper" },
    { label: "Best skincare gift", itemId: "irestore-led-face-mask" },
    { label: "The big one", itemId: "paeta-wooden-foldable-reformer" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Gifts by budget",
      columns: ["Gift", "Price", "Good for"],
      rows: [
        ["Kitsch Satin Heatless Curling Set", "$15.98", "A stocking extra"],
        ["Stanley Quencher H2.0 FlowState Tumbler, 30 oz", "$20.00", "Class and the car"],
        ["TAVI Stacy Slouch Grip Socks (2-Pack)", "$40.00", "Her Pilates class"],
        ["Bala Bangles Wrist and Ankle Weights, 1 lb", "$55.00", "Walks and mat work"],
        ["Slip Pure Silk Pillowcase, Queen", "$120.00", "Sleep and hair"],
        ["UGG Women's Tasman II Slipper", "$129.95", "Warm feet"],
        ["Therabody TheraFace Depuffing Wand", "$129.99", "Morning skincare"],
        ["Barefoot Dreams CozyChic Robe", "$138.00", "Slow mornings"],
        ["Hatch Restore 3", "$169.99", "Sleep"],
        ["Apple AirPods Pro 3", "$149.00", "Music and calls"],
        ["Oura Ring 5", "$399.00", "Sleep and health tracking"],
        ["Apple Watch Series 12 (GPS, 42mm)", "$329.00", "Staying active"],
        ["iRestore Illumina LED Face Mask", "$399.00", "Skincare"],
        ["PAETA Wooden Foldable Reformer with Sitting Box", "$749.99", "Pilates at home"],
      ],
      note: `Amazon prices checked on ${CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "big",
      eyebrow: "The main present",
      heading: "Big gifts she will use all year",
      intro: "One of these under the tree and you are done. All six are things people rarely buy for themselves.",
      items: [
        gift("oura5", { badge: "Best Overall" }),
        gift("appleWatch12", { badge: "Best Smartwatch" }),
        gift("paetaWoodFold", { badge: "The Big One" }),
        gift("lagreeMicro", { badge: "Best for Lagree Fans" }),
        gift("normatecHips", { badge: "Best Recovery Gift" }),
        gift("airpodsPro3", { badge: "Best Under $200" }),
      ],
    },
    {
      kind: "products",
      id: "skincare-sleep",
      eyebrow: "Skincare and sleep",
      heading: "Skincare and sleep gifts",
      items: [
        xmas("slipPillowcase", "Best Under $150"),
        xmas("irestoreMask", "Best Skincare Gift"),
        xmas("theraFaceMask", "The Skincare Splurge"),
        xmas("theraFaceWand", "Best Small Luxury"),
        xmas("hatchRestore3", "Best for Sleep"),
        gift("smartGoggles", { badge: "Best for Winding Down" }),
        xmas("vitruviStone", "Best for the Bedroom"),
      ],
    },
    {
      kind: "products",
      id: "cosy",
      eyebrow: "Cosy",
      heading: "Cosy gifts",
      items: [
        xmas("uggTasman", "Best Cosy Gift"),
        xmas("barefootRobe", "Best Robe"),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "For her Pilates class",
      heading: "Gifts for the wife who loves Pilates",
      intro: "If Pilates is her thing, a gift that shows you noticed goes a long way. Pair a small one with a class pack at her studio.",
      items: [
        xmas("liformeClassic", "Best Mat"),
        gift("balaBeam", { badge: "Best for Home Workouts" }),
        xmas("balaBangles1", "Best Under $60"),
        gift("taviSocks", { badge: "Best Grip Socks" }),
        xmas("ultraFitCircle", "Best Small Prop"),
        xmas("stanleyQuencher30", "Best Tumbler"),
        xmas("kitschHeatless", "Best Stocking Extra"),
      ],
    },
  ],
  faqs: [
    { q: "What is the best Christmas gift for a wife?", a: `The Oura Ring 5 ($399.00) is our top pick: it looks like jewelry, tracks sleep and activity, and is not something most people buy for themselves. Under $150, the Slip silk pillowcase ($120.00) and UGG Tasman II slippers ($129.95) are the safe choices.` },
    { q: "What do you get a wife who has everything?", a: `Upgrade something she uses daily. A real silk pillowcase ($120.00), a sunrise alarm ($169.99) or a plush robe ($138.00) all replace an ordinary version of something she already owns.` },
    { q: "What is a good luxury Christmas gift for my wife?", a: `The TheraFace Mask ($519.99), a folding home Pilates reformer ($699.98) and the Normatec Elite Hips ($549.00) are the big-ticket picks on this page.` },
    { q: "How much should I spend on a Christmas gift for my wife?", a: `There is no rule. Most of the gifts on this page sit between $100 and $350, which is where a main present tends to land. A thoughtful $40 gift with a class pack beats an expensive one she will not use.` },
    { q: "What do you get a wife who does Pilates?", a: `A premium mat, a pair of grip socks or, for the big gesture, a home reformer. Our Pilates Christmas gifts for her guide has more ideas at every budget.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${CHECKED}, and favored strong sellers from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Pilates Christmas Gifts for Her", excerpt: "Thoughtful gifts she will use.", href: "/blog/best-pilates-christmas-gifts-for-her", imageUrl: "/pictures/stitch-retail-activewear.png", category: "Gifts", readTime: "10 min read" },
    { title: "Christmas Gifts for Mom", excerpt: "Comfort, sleep and wellness gifts for mom.", href: "/blog/best-christmas-gifts-for-mom", imageUrl: "/pictures/stitch-luxury-studio-wide.png", category: "Gifts", readTime: "10 min read" },
    { title: "Self-Care Christmas Gifts", excerpt: "Sleep, bath and massage gifts for a slower December.", href: "/blog/best-self-care-christmas-gifts", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
    { title: "A Home Pilates Studio for Christmas", excerpt: "How to gift a complete home studio.", href: "/blog/home-pilates-studio-christmas-gift", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
