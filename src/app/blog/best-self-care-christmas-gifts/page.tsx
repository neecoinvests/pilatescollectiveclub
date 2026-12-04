import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "best-self-care-christmas-gifts";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-bench-towels.png";
const TITLE = "Best Self-Care Christmas Gifts (2026)";
const DESCRIPTION = "Self-care Christmas gifts: Hatch Restore 3, a heated eye massager, a weighted blanket, Dr Teal's soaks, shower steamers and more, priced on Amazon.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["self care christmas gifts", "self-care gifts", "wellness christmas gifts", "relaxation gifts", "self care gifts for her", "spa gifts for christmas", "wellness gifts 2026", "gifts for stress relief"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Folded towels on a bench in a quiet studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Self-Care Christmas Gifts",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Self-Care Gifts",
  h1: "Best Self-Care",
  h1Accent: "Christmas Gifts (2026): 19 Picks",
  readTime: "10 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Folded towels on a bench in a quiet studio",
  heroCaption: "Sleep · Massage and heat · Bath and shower · Pilates",
  intro: [
    "Self-care gifts work when they are things a person wants and would not buy for themselves. That mostly means better sleep, a bit of heat on a tight back and a reason to spend twenty minutes doing nothing.",
    "Below are 19 gifts from $7.95 to $549, covering sleep, massage, the bath and the weekly Pilates class. Every one was in stock on Amazon when we checked, and most are best sellers in their category.",
  ],
  quickPicks: [
    { label: "Best overall", itemId: "hatch-restore-3" },
    { label: "Best under $60", itemId: "renpho-eyeris-1" },
    { label: "Best for sore muscles", itemId: "theragun-relief" },
    { label: "Best under $20", itemId: "dr-teals-epsom-trio" },
    { label: "Best cosy gift", itemId: "cottonblue-weighted-blanket" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Gifts by budget",
      columns: ["Gift", "Price", "Good for"],
      rows: [
        ["Kitsch Satin Heatless Curling Set", "$15.98", "Hair"],
        ["Kitsch Satin Pillowcase with Zipper", "$18.99", "Sleep"],
        ["Dr Teal's Epsom Salt Soak Trio (3 x 3 lbs)", "$19.99", "Bath"],
        ["Body Restore Shower Steamers, 15 Pack", "$24.99", "Shower"],
        ["Pure Enrichment PureRelief XL Heating Pad", "$37.99", "Back and cramps"],
        ["Cottonblue Sherpa Weighted Blanket, 15 lbs", "$44.99", "Sofa"],
        ["Renpho Eyeris 1 Eye Massager with Heat", "$59.99", "Tired eyes"],
        ["Theragun Relief Massage Gun", "$119.99", "Sore muscles"],
        ["Hatch Restore 3", "$169.99", "Sleep"],
        ["Oura Ring 5", "$299.00", "Sleep tracking"],
      ],
      note: `Amazon prices checked on ${GIFTS_CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "sleep",
      eyebrow: "Sleep",
      heading: "Gifts for better sleep",
      items: [
        xmas("hatchRestore3", "Best Overall"),
        xmas("cottonblueBlanket", "Best Cosy Gift"),
        xmas("kitschPillowcase", "Best Small Gift"),
        xmas("fiveMinuteJournal", "Best for a Calm Morning"),
        gift("smartGoggles", { badge: "Best for Winding Down" }),
        gift("oura5", { badge: "The Splurge" }),
      ],
    },
    {
      kind: "products",
      id: "massage",
      eyebrow: "Massage and heat",
      heading: "Massage and heat",
      items: [
        xmas("renphoEyeris", "Best Under $60"),
        xmas("theragunRelief", "Best for Sore Muscles"),
        xmas("theragunMini3", "Best Travel Massager"),
        gift("normatecHips", { badge: "Best Big Gift" }),
        xmas("nekteckNeck", "Best for Desk Necks"),
        xmas("pureReliefXL", "Best Heating Pad"),
        xmas("prosourceAcupressure", "Best Talking Point"),
      ],
    },
    {
      kind: "products",
      id: "bath",
      eyebrow: "Bath and shower",
      heading: "Bath, shower and hair",
      items: [
        xmas("drTealsTrio", "Best Under $20"),
        xmas("bodyRestoreSteamers", "Best for Shower People"),
        xmas("kitschHeatless", "Best Fun Extra"),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "For the Pilates fan",
      heading: "Gifts for the Pilates fan",
      intro: "For many people a Pilates class is the self-care hour of the week. These small gifts make it nicer, in the studio or on a mat at home.",
      items: [
        gift("taviSocks", { badge: "Best Grip Socks" }),
        xmas("proBodyBall", "Best Small Prop"),
        xmas("optpRoller", "Best for Gentle Stretching"),
      ],
    },
  ],
  faqs: [
    { q: "What is a good self-care gift for Christmas?", a: `The Hatch Restore 3 sunrise alarm is the standout if the budget allows. For less, a heated eye massager, a weighted blanket or a set of Dr Teal's Epsom soaks are gifts people use straight away.` },
    { q: "What is a good self-care gift under $20?", a: `The Dr Teal's Epsom Salt Soak Trio ($19.99), the Kitsch satin pillowcase ($18.99) and the Kitsch heatless curling set ($17.99) are all under $20 at regular price.` },
    { q: "What do you put in a self-care gift basket?", a: `Mix one main gift with small extras: a heating pad or eye massager, then bath salts, shower steamers, a satin pillowcase and a journal.` },
    { q: "Is Pilates self-care?", a: `Many people use it that way. A class pack at a local studio pairs well with any gift on this page; our city guides list studios worldwide.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${GIFTS_CHECKED}, and favored the ones with the strongest Amazon sales rank from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${GIFTS_CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Wellness and Self-Care Advent Calendars", excerpt: "Beauty, tea and self-care countdowns.", href: "/blog/best-wellness-self-care-advent-calendars", imageUrl: "/pictures/stitch-studio-windowsill.png", category: "Gifts", readTime: "10 min read" },
    { title: "Christmas Gifts for Yoga Lovers", excerpt: "Mats, props and wind-down gifts from $10 to $299.", href: "/blog/best-christmas-gifts-for-yoga-lovers", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Gifts", readTime: "10 min read" },
    { title: "Luxury Recovery Christmas Gifts", excerpt: "Normatec, JetBoots, Theragun and more.", href: "/blog/luxury-recovery-christmas-gifts-for-pilates", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
    { title: "Pilates Christmas Gifts for Her", excerpt: "Thoughtful gifts she will use.", href: "/blog/best-pilates-christmas-gifts-for-her", imageUrl: "/pictures/stitch-retail-activewear.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
