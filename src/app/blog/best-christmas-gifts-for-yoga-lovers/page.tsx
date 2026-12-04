import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";
import { studio } from "@/lib/studioCatalog";

const SLUG = "best-christmas-gifts-for-yoga-lovers";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-mat-setup-beige.png";
const TITLE = "Best Christmas Gifts for Yoga Lovers (2026)";
const DESCRIPTION = "Christmas gifts for yoga lovers: Manduka PRO and Liforme mats, Gaiam blocks and bolsters, a meditation cushion, an acupressure mat and more, priced on Amazon.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["christmas gifts for yoga lovers", "yoga christmas gifts", "gifts for yogis", "yoga gifts for her", "best yoga gifts 2026", "yoga mat gift", "meditation gifts", "gifts for yoga teachers"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A mat laid out in a calm, beige studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Christmas Gifts for Yoga Lovers",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Yoga Gifts",
  h1: "Best Christmas Gifts",
  h1Accent: "for Yoga Lovers (2026): 16 Picks",
  readTime: "10 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A mat laid out in a calm, beige studio",
  heroCaption: "Mats · Props · Rest and recovery",
  intro: [
    "The best yoga gifts are simple: a better mat than the one they would buy themselves, the props a studio has and a home practice lacks, or something that makes the hour after class feel as good as the class.",
    "Below are 16 gifts from $9.99 to $299, from Manduka, Liforme, Gaiam, Retrospec, Therabody, Apple and Oura. Many double up for Pilates, which uses the same mats, blocks and bolsters. Every one was in stock on Amazon when we checked.",
  ],
  quickPicks: [
    { label: "Best mat to gift", itemId: "manduka-pro-yoga-mat" },
    { label: "Best luxury mat", itemId: "liforme-classic-yoga-mat" },
    { label: "Best for hot yoga", itemId: "gaiam-dry-grip-yoga-mat" },
    { label: "Best prop", itemId: "gaiam-yoga-bolster" },
    { label: "Best under $30", itemId: "retrospec-sedona-zafu" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Yoga mats compared",
      columns: ["Mat", "Price", "Thickness", "Stands out for"],
      rows: [
        ["Gaiam Premium Print Yoga Mat, 6 mm", "$29.74", "6 mm", "Cushioning and prints"],
        ["Gaiam Dry-Grip Yoga Mat", "$34.96", "See listing", "Grip when damp"],
        ["Manduka PRO Yoga Mat, 6 mm", "$144.00", "6 mm", "Lifetime guarantee"],
        ["Liforme Classic Yoga Mat", "$165.00", "4.2 mm", "Alignment markings"],
      ],
      note: `Amazon prices checked on ${GIFTS_CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "mats",
      eyebrow: "Mats",
      heading: "Yoga mats worth gifting",
      intro: "A good mat is the one gift every yogi uses every time. If you do not know their taste, black or a neutral color is the safe choice.",
      items: [
        xmas("mandukaPro", "Best Mat to Gift"),
        xmas("liformeClassic", "Best Luxury Mat"),
        xmas("gaiamDryGrip", "Best for Hot Yoga"),
        xmas("gaiamPremium", "Best First Mat"),
      ],
    },
    {
      kind: "products",
      id: "props",
      eyebrow: "Props",
      heading: "Props for a home practice",
      items: [
        xmas("gaiamBolster", "Best Prop"),
        xmas("gaiamBlock", "Best Stocking Stuffer"),
        xmas("retrospecZafu", "Best Under $30"),
        xmas("mandukaCommuter", "Best Add-On"),
        studio("bbArc", "Best for Backbends"),
      ],
    },
    {
      kind: "products",
      id: "rest",
      eyebrow: "Rest and recovery",
      heading: "For after class",
      items: [
        xmas("prosourceAcupressure", "Best Talking Point"),
        xmas("toeSpacers", "Best Under $10"),
        xmas("fiveMinuteJournal", "Best for Mindfulness"),
        xmas("owala24", "Best Bottle"),
        xmas("theragunMini3", "Best Recovery Gift"),
        gift("appleWatchSE3", { badge: "Best Tech Gift" }),
        gift("oura5", { badge: "The Splurge" }),
      ],
    },
  ],
  faqs: [
    { q: "What is a good Christmas gift for a yoga lover?", a: `A quality mat. The Manduka PRO ($144.00) comes with a lifetime guarantee from Manduka and is the mat many teachers use. For a smaller gift, a bolster, a pair of blocks or a meditation cushion fills the gaps in a home practice.` },
    { q: "What do you get a yogi who has everything?", a: `Props and consumables: a bolster for restorative practice, a mat carrier, toe spacers or a guided journal. An acupressure mat is a good surprise because few people buy one for themselves.` },
    { q: "Is a yoga mat good for Pilates?", a: `Yes for most mat work. Pilates involves more rolling on the spine, so a thicker mat (6 mm or more) is more comfortable. Our guide to the best Pilates mats has thicker choices.` },
    { q: "How many yoga blocks should I buy?", a: `Two. Most poses that use a block use a pair, and the Gaiam block is sold singly.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${GIFTS_CHECKED}, and favored the ones with the strongest Amazon sales rank from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${GIFTS_CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Self-Care Christmas Gifts", excerpt: "Sleep, bath and massage gifts for a slower December.", href: "/blog/best-self-care-christmas-gifts", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
    { title: "Best Pilates Christmas Gifts", excerpt: "Our main Christmas gift guide for Pilates lovers.", href: "/blog/best-pilates-christmas-gifts", imageUrl: "/pictures/stitch-props-cork-ring.png", category: "Gifts", readTime: "10 min read" },
    { title: "Christmas Gifts for Fitness Lovers", excerpt: "Massage guns, dumbbells, trackers and bottles they will use.", href: "/blog/best-christmas-gifts-for-fitness-lovers", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Gifts", readTime: "10 min read" },
    { title: "Pilates Christmas Stocking Stuffers", excerpt: "Small, useful gifts under $35.", href: "/blog/pilates-christmas-stocking-stuffers", imageUrl: "/pictures/stitch-grip-socks-footbar.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
