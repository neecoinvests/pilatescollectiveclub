import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "best-christmas-gifts-for-mom";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-luxury-studio-wide.png";
const TITLE = "Best Christmas Gifts for Mom (2026)";
const DESCRIPTION = "Christmas gifts for mom she will use: UGG slippers, a Hatch sunrise alarm, a Barefoot Dreams throw, an Oura Ring, a foot massager and more, priced on Amazon.";
// Every price on this page was checked with Amazon on this date.
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["christmas gifts for mom", "best christmas gifts for mom", "gifts for mom", "christmas gift ideas for mom", "what to get mom for christmas", "gifts for mom who has everything", "luxury gifts for mom", "wellness gifts for mom", "christmas gifts for mom 2026"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A light-filled Pilates studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Christmas Gifts for Mom",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Gifts for Mom",
  h1: "Best Christmas Gifts",
  h1Accent: "for Mom (2026): 19 Picks",
  readTime: "11 min read",
  updatedLabel: `Prices checked ${CHECKED}`,
  datePublished: "2026-12-05",
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A light-filled Pilates studio",
  heroCaption: "Comfort · Sleep and massage · Everyday tech · Pilates",
  intro: [
    "Most moms say they want nothing for Christmas. What they mean is that they do not want more clutter. The gifts that land are the ones that make her own day easier or more comfortable: warm feet, a better night of sleep, a back rub that does not depend on anyone else.",
    "Below are 19 gifts from $14.24 to 12$, and 12 of them are proper main presents at $100 or more. We built the list around comfort and wellbeing, with a section at the end for the mom who loves her Pilates class. Everything was in stock on Amazon when we checked.",
  ],
  quickPicks: [
    { label: "Best overall", itemId: "ugg-tasman-ii-slipper" },
    { label: "Best for sleep", itemId: "hatch-restore-3" },
    { label: "Best for tired feet", itemId: "renpho-foot-massager-heat" },
    { label: "Best under $60", itemId: "renpho-eyeris-1" },
    { label: "The splurge", itemId: "oura-ring-5" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Gifts by budget",
      columns: ["Gift", "Price", "Good for"],
      rows: [
        ["Kitsch Satin Pillowcase with Zipper", "$19.99", "A stocking extra"],
        ["TAVI Stacy Slouch Grip Socks (2-Pack)", "$40.00", "Her Pilates class"],
        ["Renpho Eyeris 1 Eye Massager with Heat", "$59.99", "Tired eyes"],
        ["Renpho Foot Massager with Heat", "$79.98", "Tired feet"],
        ["Ember Mug 3 Smart Heated Mug, 14 oz", "$109.99", "Hot coffee, finally"],
        ["Theragun Relief Massage Gun", "$119.99", "Sore shoulders"],
        ["UGG Women's Tasman II Slipper", "$129.95", "Warm feet"],
        ["Barefoot Dreams CozyChic Throw", "$158.00", "The sofa"],
        ["Hatch Restore 3", "$169.99", "Sleep"],
        ["Apple Watch SE 3 (GPS, 40mm)", "$179.00", "Staying active"],
        ["Amazon Kindle Paperwhite, 16GB", "$169.99", "Readers"],
        ["Oura Ring 5", "$299.00", "Sleep and health tracking"],
        ["PAETA Wooden Foldable Reformer with Sitting Box", "$749.99", "Pilates at home"],
      ],
      note: `Amazon prices checked on ${CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "comfort",
      eyebrow: "Comfort",
      heading: "Cosy gifts she will use every day",
      intro: "Start here if you are not sure. Nobody has ever returned a pair of sheepskin slippers.",
      items: [
        xmas("uggTasman", "Best Overall"),
        xmas("barefootThrow", "Best for the Sofa"),
        xmas("barefootRobe", "Best for Slow Mornings"),
        xmas("bearabyHugger", "Best Weighted Blanket"),
        xmas("emberMug3", "Best Daily-Use Gift"),
        xmas("kitschPillowcase", "Best Stocking Extra"),
      ],
    },
    {
      kind: "products",
      id: "sleep-massage",
      eyebrow: "Sleep and massage",
      heading: "Gifts for better sleep and fewer aches",
      items: [
        xmas("hatchRestore3", "Best for Sleep"),
        xmas("renphoFoot", "Best for Tired Feet"),
        xmas("comfierPad", "Best for Her Back"),
        xmas("theragunRelief", "Best Massage Gun for Mom"),
        xmas("renphoEyeris", "Best Under $60"),
        xmas("pureReliefXL", "Best Heating Pad"),
      ],
    },
    {
      kind: "products",
      id: "tech",
      eyebrow: "Everyday tech",
      heading: "Tech she will not find complicated",
      items: [
        gift("oura5", { badge: "The Splurge" }),
        gift("appleWatchSE3", { badge: "Best Smartwatch for Mom" }),
        xmas("kindlePaperwhite", "Best for Readers"),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "For the Pilates mom",
      heading: "Gifts for the mom who loves Pilates",
      intro: "If her week is built around a Pilates class, lean into it. These range from a pair of grip socks to a folding reformer for the spare room.",
      items: [
        gift("paetaWoodFold", { badge: "Best Big Gift" }),
        xmas("mandukaPro", "Best Mat"),
        xmas("balaBangles1", "Best Under $60 for Class"),
        gift("taviSocks", { badge: "Best Grip Socks" }),
      ],
    },
  ],
  faqs: [
    { q: "What is the best Christmas gift for mom?", a: `The UGG Tasman II slipper ($129.95) is the safest pick: it is one of the best-selling slippers on Amazon and gets worn daily. If she sleeps badly, the Hatch Restore 3 ($169.99) is the one to choose.` },
    { q: "What do you get a mom who has everything?", a: `Go for an upgrade to something she already uses every day. A mug that keeps her coffee hot ($99.99), a softer throw for the sofa ($158.00) or a foot massager ($79.98) all fit, and none of them add clutter.` },
    { q: "What is a good Christmas gift for mom under $100?", a: `The Renpho foot massager ($79.98), the Renpho Eyeris 1 eye massager ($59.99), Bala Bangles ($55.00) and the Ember Mug 3 ($109.99) were all under $100 when we checked.` },
    { q: "What is a good luxury Christmas gift for mom?", a: `The Oura Ring 5 ($299.00) and the Bearaby Hugger weighted blanket ($299.00) are the two that feel most special. For a mom who does Pilates, a folding home reformer ($699.98) is the big one.` },
    { q: "What do you get a mom who does Pilates?", a: `Grip socks and a good mat are always welcome. Our guide to Pilates gifts for mom has more ideas, and a class pack at her local studio pairs well with anything on this page.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${CHECKED}, and favored strong sellers from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Christmas Gifts for Wife", excerpt: "Gifts she will use, from $16 to $990.", href: "/blog/best-christmas-gifts-for-wife", imageUrl: "/pictures/stitch-studio-round-mirror.png", category: "Gifts", readTime: "10 min read" },
    { title: "Pilates Gifts for Mom", excerpt: "Gifts for the mom who loves her Pilates class.", href: "/blog/best-pilates-gifts-for-mom", imageUrl: "/pictures/stitch-pilates-ball-mat.png", category: "Gifts", readTime: "10 min read" },
    { title: "Self-Care Christmas Gifts", excerpt: "Sleep, bath and massage gifts for a slower December.", href: "/blog/best-self-care-christmas-gifts", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
    { title: "Pilates Christmas Gifts for Her", excerpt: "Thoughtful gifts she will use.", href: "/blog/best-pilates-christmas-gifts-for-her", imageUrl: "/pictures/stitch-retail-activewear.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
