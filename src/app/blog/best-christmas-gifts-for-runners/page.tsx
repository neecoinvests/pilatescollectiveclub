import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "best-christmas-gifts-for-runners";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-water-towel-bench.png";
const TITLE = "Best Christmas Gifts for Runners (2026)";
const DESCRIPTION = "Christmas gifts for runners: Garmin Forerunner watches, Shokz headphones, Nathan belts, Balega and Feetures socks, goodr sunglasses and recovery tools.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["christmas gifts for runners", "running christmas gifts", "gifts for runners", "best gifts for runners 2026", "running gifts for her", "running gifts for him", "marathon runner gifts", "stocking stuffers for runners"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A water bottle and towel on a studio bench" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Christmas Gifts for Runners",
  eyebrow: "Christmas 2026",
  eyebrowAccent: "Running Gifts",
  h1: "Best Christmas Gifts",
  h1Accent: "for Runners (2026): 17 Picks",
  readTime: "11 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A water bottle and towel on a studio bench",
  heroCaption: "Watches · Carry and visibility · Socks · Recovery · Pilates",
  intro: [
    "Runners are particular about shoes, so do not buy shoes. Buy everything around them: the watch that tracks the miles, the belt that carries the phone, the socks they wear out twice a year and the tools that fix their legs afterwards.",
    "Below are 17 gifts from $17 to $749.99, from Garmin, Shokz, Nathan, Balega, Feetures, goodr, Petzl and Therabody. Every one was in stock on Amazon when we checked. Many runners cross-train with Pilates for core strength, so the last section covers Pilates props.",
  ],
  quickPicks: [
    { label: "Best running watch", itemId: "garmin-forerunner-265" },
    { label: "Best first running watch", itemId: "garmin-forerunner-165" },
    { label: "Best headphones", itemId: "shokz-openrun-pro-2" },
    { label: "Best under $50", itemId: "nathan-zipster-max" },
    { label: "Best stocking stuffer", itemId: "balega-hidden-comfort" },
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Running watches compared",
      columns: ["Watch", "Regular price", "Battery (per listing)", "Best for"],
      rows: [
        ["Garmin Forerunner 165", "$249.99", "Up to 11 days", "Newer runners"],
        ["Garmin Forerunner 265", "$449.99", "Up to 13 days", "Club runners"],
        ["Garmin Forerunner 970", "$749.99", "Up to 15 days", "Marathon and trail"],
      ],
      note: `Regular Amazon prices checked on ${GIFTS_CHECKED}. Many of these are discounted through Cyber Monday, so the price on Amazon may be lower today.`,
    },
    {
      kind: "products",
      id: "watches",
      eyebrow: "Watches and audio",
      heading: "Running watches and headphones",
      items: [
        xmas("garminFR265", "Best Running Watch"),
        xmas("garminFR165", "Best First Running Watch"),
        gift("garminFR970", { badge: "The Splurge" }),
        xmas("shokzOpenRunPro2", "Best Headphones"),
      ],
    },
    {
      kind: "products",
      id: "carry",
      eyebrow: "Carry and visibility",
      heading: "Belts, lights and sunglasses",
      items: [
        xmas("nathanZipster", "Best Under $50"),
        xmas("nathanTrailMix", "Best for Long Runs"),
        xmas("petzlTikkina", "Best for Dark Mornings"),
        xmas("goodrOG", "Best Sunglasses"),
      ],
    },
    {
      kind: "products",
      id: "socks",
      eyebrow: "Socks and gloves",
      heading: "Small gifts runners always need",
      items: [
        xmas("balegaHidden", "Best Stocking Stuffer"),
        xmas("feeturesElite", "Best Snug Fit"),
        xmas("nikeBaseGloves", "Best for Cold Mornings"),
      ],
    },
    {
      kind: "products",
      id: "recovery",
      eyebrow: "Recovery",
      heading: "Recovery gifts for tired legs",
      items: [
        xmas("theragunMini3", "Best Massage Gun for Runners"),
        xmas("triggerPointGrid", "Best Foam Roller"),
        gift("jetbootsPrime", { badge: "Best Big Recovery Gift" }),
      ],
    },
    {
      kind: "products",
      id: "pilates",
      eyebrow: "For the Pilates fan",
      heading: "Gifts for the Pilates fan",
      intro: "Plenty of runners add a weekly Pilates class for core and hip strength. These are the props that class uses, and they work at home between runs.",
      items: [
        xmas("ultraFitCircle", "Best for Core Work"),
        xmas("optpRoller", "Best Full-Length Roller"),
        gift("taviSocks", { badge: "Best Grip Socks" }),
      ],
    },
  ],
  faqs: [
    { q: "What is the best Christmas gift for a runner?", a: `A GPS running watch if they do not have one: the Garmin Forerunner 165 for newer runners or the Forerunner 265 for those following a training plan. If they already have a watch, open-ear headphones or a recovery tool are the next best gifts.` },
    { q: "What do you buy a runner who has everything?", a: `Things that wear out. Good running socks, a new headlamp, sunglasses and a running belt are always welcome.` },
    { q: "Should I buy running shoes as a gift?", a: `Usually not. Fit is personal and most runners stick to one model. A gift card to their running store is safer.` },
    { q: "What is a good gift for a marathon runner?", a: `Recovery. A Theragun Mini for travel to races, a foam roller, or compression boots such as the Therabody JetBoots Prime for a big gift.` },
    { q: "How did you choose these gifts?", a: `We searched Amazon for each kind of gift, kept products that were in stock on ${GIFTS_CHECKED}, and favored the ones with the strongest Amazon sales rank from brands people know. Specs come from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the regular Amazon prices we checked on ${GIFTS_CHECKED}. Many of these gifts are discounted through Cyber Monday (November 30), so you may see a lower price on Amazon. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Christmas Gifts for Fitness Lovers", excerpt: "Massage guns, dumbbells, trackers and bottles they will use.", href: "/blog/best-christmas-gifts-for-fitness-lovers", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Gifts", readTime: "10 min read" },
    { title: "Fitness Tech Christmas Gifts", excerpt: "Apple Watch, Garmin, Oura, WHOOP and earbuds compared.", href: "/blog/fitness-tech-christmas-gifts-for-pilates-lovers", imageUrl: "/pictures/stitch-pilates-essentials-logbook.png", category: "Gifts", readTime: "10 min read" },
    { title: "Luxury Recovery Christmas Gifts", excerpt: "Normatec, JetBoots, Theragun and more.", href: "/blog/luxury-recovery-christmas-gifts-for-pilates", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Gifts", readTime: "10 min read" },
    { title: "Fitness Christmas Gifts Under $50", excerpt: "24 useful gifts from $8 to $50.", href: "/blog/best-fitness-christmas-gifts-under-50", imageUrl: "/pictures/stitch-studio-shelf-props.png", category: "Gifts", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
