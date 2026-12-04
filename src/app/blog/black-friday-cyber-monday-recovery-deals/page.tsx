import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift as catalogGift, type GiftKey } from "@/lib/giftCatalog";
import type { GuideItem } from "@/components/EquipmentGuide";
import { BF_DEALS_END, BF_PRICES_CHECKED, POST_SALE_CHECKED, POST_SALE_CHECKED_ISO } from "@/lib/blackFriday";

const SLUG = "black-friday-cyber-monday-recovery-deals";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-bench-towels.png";
const TITLE = "Black Friday & Cyber Monday Recovery Deals (2026)";
const DESCRIPTION = "Black Friday and Cyber Monday 2026 recap for Normatec, Therabody JetBoots and Theragun: what each cost in the sale, up to 24% off, and the price after it.";

// Amazon prices on December 1, 2026 (Creators API), after the sale ended. These override the gift catalog
// for this page only. The list price and saving are the ones Amazon shows today.
const LIVE: Partial<Record<GiftKey, Partial<GuideItem>>> = {
  jetbootsPrime: { price: "$439.99", availability: "back-order", wasPrice: "$549.99", wasLabel: "List", pctOff: 20 },
  normatec3Legs: { price: "$799.00", availability: "in-stock", wasPrice: "$899.00", wasLabel: "List", pctOff: 11 },
  normatec3Lower: { price: "$999.00", availability: "in-stock", wasPrice: "$1,149.00", wasLabel: "List", pctOff: 13 },
  jetbootsProPlus: { price: "$919.99", availability: "in-stock", wasPrice: "$1,149.99", wasLabel: "List", pctOff: 20 },
  normatec3Full: { price: "$1,349.00", availability: "in-stock", wasPrice: "$1,549.00", wasLabel: "List", pctOff: 13 },
  thermBack: { price: "$259.99", availability: "in-stock", wasPrice: "$329.99", wasLabel: "List", pctOff: 21 },
  theragunPrimePlus: { price: "$349.99", availability: "in-stock", wasPrice: "$429.99", wasLabel: "List", pctOff: 19 },
  theragunProPlus: { price: "$549.99", availability: "in-stock", wasPrice: "$649.99", wasLabel: "List", pctOff: 15 },
};
const gift = (key: GiftKey, overrides: Partial<GuideItem> & { badge: string }): GuideItem => ({ ...catalogGift(key, overrides), ...LIVE[key] });

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["normatec black friday", "theragun black friday", "cyber monday massage gun deals", "jetboots black friday", "recovery deals black friday 2026", "compression boots black friday"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Towels on a studio bench" }] },
  twitter: { card: "summary_large_image", title: "Black Friday & Cyber Monday Recovery Deals 2026", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Recovery Deals",
  eyebrow: "Black Friday & Cyber Monday 2026",
  eyebrowAccent: "Recovery",
  h1: "Black Friday & Cyber Monday",
  h1Accent: "Recovery Deals 2026: What Was on Sale",
  readTime: "11 min read",
  updatedLabel: `Prices checked ${POST_SALE_CHECKED}`,
  datePublished: "2026-10-20",
  dateModified: POST_SALE_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Folded towels on a bench in a Pilates studio",
  heroCaption: "Compression boots · Massage guns · Heat therapy",
  intro: [
    "Recovery tech is one of the most popular categories every Black Friday (November 27) and Cyber Monday (November 30), and the prices are high enough that a discount really matters.",
    `Amazon's 2026 sale ended on ${BF_DEALS_END}. These eight premium recovery products from Hyperice and Therabody were on an Amazon Cyber Monday Deal on ${BF_PRICES_CHECKED}, at 16% to 24% off the list price Amazon showed. Below is each one's price on ${POST_SALE_CHECKED}, after the sale, next to what it cost during it. Several are still below list price.`,
  ],
  quickPicks: [
    { label: "Best compression boots", itemId: "hyperice-normatec-3-legs" },
    { label: "Best value boots", itemId: "therabody-jetboots-prime" },
    { label: "Best massage gun", itemId: "therabody-theragun-pro-plus" },
    { label: "Best heated massage gun", itemId: "therabody-theragun-prime-plus" },
  ],
  blocks: [
    {
      kind: "callout",
      dark: true,
      eyebrow: "The 2026 sale has ended",
      heading: "Black Friday and Cyber Monday are over",
      body: [
        `Amazon's Black Friday and Cyber Monday deals ended on ${BF_DEALS_END}. The prices below are Amazon's on ${POST_SALE_CHECKED}. We kept each product's 2026 sale price in the table as a record of what a good price looks like.`,
        "Shopping for the holidays? Our luxury recovery Christmas gift guide covers the same products as gifts.",
      ],
    },
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Every recovery product, by price",
      columns: ["Product", "Price now", "List price", "2026 sale price"],
      rows: [
        ["Therabody ThermBack LED", "$259.99", "$329.99", "$259.99 (21% off)"],
        ["Therabody Theragun Prime Plus", "$349.99", "$429.99", "$349.99 (19% off)"],
        ["Therabody JetBoots Prime", "$439.99", "$549.99", "$419.99 (24% off)"],
        ["Therabody Theragun PRO Plus", "$549.99", "$649.99", "$519.99 (20% off)"],
        ["Hyperice Normatec 3 Legs", "$799.00", "$899.00", "$719.00 (20% off)"],
        ["Hyperice Normatec 3 Lower Body", "$999.00", "$1,149.00", "$919.00 (20% off)"],
        ["Therabody JetBoots PRO Plus", "$919.99", "$1,149.99", "$919.99 (20% off)"],
        ["Hyperice Normatec 3 Full Body", "$1,349.00", "$1,549.00", "$1,299.00 (16% off)"],
      ],
      note: `Prices now and list prices are Amazon's on ${POST_SALE_CHECKED}. Sale prices are what Amazon showed on ${BF_PRICES_CHECKED}; the sale ended on ${BF_DEALS_END}.`,
    },
    {
      kind: "products",
      id: "boots",
      eyebrow: "Compression",
      heading: "Compression boots and wraps",
      items: [
        gift("jetbootsPrime", { badge: "Best Value Boots", pros: ["Wireless", "Folds into a backpack"], cons: ["Choose the right inseam size"] }),
        gift("normatec3Legs", { badge: "Best Compression Boots", pros: ["The original system", "7 levels"], cons: ["Hose to a control unit"] }),
        gift("normatec3Lower", { badge: "Legs + Hips", pros: ["Hip attachment included"], cons: ["Hose to a control unit"] }),
        gift("jetbootsProPlus", { badge: "Most Advanced Boots", pros: ["Compression, vibration and light"], cons: ["The priciest boots here"] }),
        gift("normatec3Full", { badge: "The Complete System", pros: ["Legs, arms and hips"], cons: ["The most expensive Normatec setup here"] }),
      ],
    },
    {
      kind: "products",
      id: "massage",
      eyebrow: "Percussion and heat",
      heading: "Massage guns and heat therapy",
      items: [
        gift("thermBack", { badge: "Best for Lower Back", pros: ["Heat, infrared, LED and vibration"], cons: ["Lower back only"] }),
        gift("theragunPrimePlus", { badge: "Best Heated Theragun", pros: ["3 heat levels"], cons: ["4 attachments"] }),
        gift("theragunProPlus", { badge: "Best Massage Gun", pros: ["Heat and vibration on top of percussion"], cons: ["Cold attachment sold separately"] }),
      ],
    },
    {
      kind: "cards",
      eyebrow: "Before you buy",
      heading: "How to spot a real recovery deal",
      cards: [
        { h: "Know what the saving is measured against", b: "The savings here are against the list price Amazon shows, which is set by the seller. Treat it as a guide and compare a few days of prices if you can." },
        { h: "Check the version", b: "Normatec 3 and Normatec Elite are different products, and Theragun has several generations. Make sure the deal is for the model you want." },
        { h: "Check the size", b: "JetBoots come in inseam sizes. A deal on the wrong size is no deal." },
        { h: "Check returns", b: "Amazon usually extends holiday returns on many items bought from November. Confirm on the listing, especially for gifts." },
      ],
    },
  ],
  faqs: [
    { q: "Is Normatec on sale for Black Friday?", a: `In 2026, yes. On ${BF_PRICES_CHECKED}, Amazon had the Normatec 3 Legs at $719 (20% off its $899 list price), the Normatec 3 Lower Body at $919 and the Full Body at $1,299, all as Cyber Monday Deals that ended on ${BF_DEALS_END}.` },
    { q: "Which Theragun should I buy on Black Friday?", a: `The Theragun PRO Plus ($519.99, 20% off on ${BF_PRICES_CHECKED}) is the most advanced, with heat and vibration on top of percussion. The Prime Plus ($349.99, 19% off) adds heat at a lower price. Both were Amazon Cyber Monday Deals in 2026.` },
    { q: "Normatec or JetBoots?", a: `Normatec 3 Legs ($719 on ${BF_PRICES_CHECKED}) is the original air-compression system with 7 levels. JetBoots Prime ($419.99) is wireless and portable. JetBoots PRO Plus ($919.99) adds vibration and light therapy. All three were on a Cyber Monday Deal in 2026.` },
    { q: "When are Black Friday and Cyber Monday 2026?", a: `Black Friday is Friday, November 27, 2026 and Cyber Monday is Monday, November 30, 2026. Amazon's Black Friday deals started on November 19 and ended on ${BF_DEALS_END}.` },
  ],
  related: [
    { title: "Luxury Recovery Christmas Gifts", excerpt: "The same products as Christmas gifts, compared.", href: "/blog/luxury-recovery-christmas-gifts-for-pilates", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "11 min read" },
    { title: "Black Friday & Cyber Monday Studio Reformer Deals", excerpt: "Balanced Body, Merrithew and Align: prices after the sale.", href: "/blog/black-friday-cyber-monday-studio-reformer-deals", imageUrl: "/pictures/stitch-reformers-aerial-row.png", category: "Deals", readTime: "Deals" },
    { title: "Pilates Black Friday Deals 2026", excerpt: "The Black Friday hub.", href: "/blog/black-friday-pilates-deals", imageUrl: "/pictures/stitch-luxury-studio-wide.png", category: "Deals", readTime: "Deals" },
    { title: "Best Massage Gun for Pilates", excerpt: "Massage guns compared for Pilates recovery.", href: "/blog/best-massage-gun-for-pilates", imageUrl: "/pictures/stitch-studio-shelf-props.png", category: "Recovery", readTime: "9 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
