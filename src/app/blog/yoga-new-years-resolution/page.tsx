import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "yoga-new-years-resolution";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-mats-corner-sunlit.png";
const TITLE = "Yoga New Year's Resolution (2027): A 4-Week Beginner Plan";
const DESCRIPTION = "Starting yoga in 2027? A realistic 4-week plan for beginners, tips to keep the habit, and 16 things worth buying, from $9.99 to $449.99.";
// Every price on this page was checked with Amazon on this date.
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["yoga new years resolution", "start yoga in 2027", "new year yoga", "yoga for beginners", "how to start yoga at home", "30 day yoga challenge", "january yoga challenge", "yoga new year challenge", "best yoga mat for beginners", "how often should you do yoga"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Yoga mats in a sunlit corner of a studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Yoga New Year's Resolution",
  eyebrow: "New Year 2027",
  eyebrowAccent: "Yoga",
  h1: "Yoga New Year's Resolution:",
  h1Accent: "A 4-Week Plan for 2027",
  readTime: "10 min read",
  updatedLabel: `Prices checked ${CHECKED}`,
  datePublished: "2026-12-10",
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Yoga mats in a sunlit corner of a studio",
  heroCaption: "A 4-week plan · Habits that last · Mats and props",
  intro: [
    "Yoga is one of the most popular resolutions every January, and one of the easiest to drop by February. The people who keep going usually did the same thing: they started with ten minutes, at the same time each day, on a mat that stayed unrolled.",
    "This guide gives you a 4-week plan that starts small and builds, the habits that keep a practice alive, and 16 things worth buying, from $9.99 to $449.99. A mat is the only one you need on day one.",
    "If you are deciding between yoga and Pilates, you do not have to choose. Many people do both, and the same mat works for each.",
  ],
  quickPicks: [
    { label: "Start here", itemId: "gaiam-premium-yoga-mat" },
    { label: "Best mat for life", itemId: "manduka-pro-yoga-mat" },
    { label: "Best for sweaty hands", itemId: "body-by-yoga-performance-cork-mat" },
    { label: "Best for sore knees", itemId: "body-by-yoga-knee-pad-cushion" },
    { label: "The fun one", itemId: "yoga-trapeze-swing" },
  ],
  blocks: [
    {
      kind: "steps",
      id: "plan",
      eyebrow: "The plan",
      heading: "A 4-week plan to start yoga",
      intro: "Short and often beats long and rare. This plan builds from 10 minutes a day to a routine you can keep all year.",
      steps: [
        { h: "Week 1: ten minutes a day", b: "Follow a short beginner flow every day at the same time. Learn mountain pose, downward dog, child's pose, cat and cow, and a low lunge. Ten minutes is enough; the goal this week is only to show up." },
        { h: "Week 2: learn sun salutations", b: "Move to 15 or 20 minutes and learn a slow sun salutation, which links the poses from week 1. Use a block under your hands if the floor feels far away." },
        { h: "Week 3: take a class", b: "Book one beginner class at a studio, in person or live online. Keep your short home sessions on the other days. A teacher will spot habits you cannot see yourself." },
        { h: "Week 4: find your style", b: "Try one slower class, such as yin or restorative, and one stronger class, such as vinyasa. Then set your routine for the year: for most people that is two or three longer sessions and a few short ones." },
      ],
    },
    {
      kind: "cards",
      id: "habit",
      eyebrow: "Make it stick",
      heading: "How to keep a yoga resolution",
      intro: "A yoga habit is built on small things done at the same time each day.",
      cards: [
        { h: "Attach it to something you already do", b: "Straight after your morning coffee, or straight after work. An existing habit is the best reminder there is." },
        { h: "Keep the mat unrolled", b: "If the mat is already on the floor, ten minutes feels easy. If it is in a cupboard, it feels like a project." },
        { h: "Use props without guilt", b: "Blocks, a bolster and a knee pad make poses fit your body. Experienced teachers use them every day." },
        { h: "Count days, not poses", b: "Mark each day you practice on a calendar. A long row of ticks is hard to break." },
        { h: "Have a five-minute version", b: "On a bad day, do child's pose and three slow breaths in downward dog. It still counts, and it keeps the streak." },
        { h: "Find a teacher you like", b: "People stay for the teacher more than for the style. Try a few until one clicks." },
      ],
    },
    {
      kind: "table",
      id: "budget",
      eyebrow: "At a glance",
      heading: "What to buy, by budget",
      columns: ["Item", "Price", "What it is for"],
      rows: [
        ["Mind Bodhi Toe Separators", "$9.99", "Tired feet"],
        ["Gaiam Yoga Block", "$12.35", "Bringing the floor closer"],
        ["Manduka Commuter Yoga Mat Carrier", "$22.00", "Carrying your mat"],
        ["Retrospec Sedona Zafu Meditation Cushion", "$26.99", "Seated breathing and meditation"],
        ["Gaiam Premium Print Yoga Mat, 6 mm", "$20.21", "A first mat"],
        ["Body By Yoga Premium Yoga Knee Pad Cushion", "$29.99", "Kneeling poses"],
        ["Gaiam Dry-Grip Yoga Mat", "$34.96", "Hot yoga"],
        ["Yoga Drip Hot Yoga Mat Towel with Corner Pockets", "$36.99", "Sweaty classes"],
        ["Mantra Yoga Travel PRO Mat, 1.5 mm, with Knee Pad and Bag", "$64.00", "Travel"],
        ["Body By Yoga Performance Cork Yoga Mat", "$89.99", "Sweaty hands"],
        ["Yoga Trapeze Swing", "$99.97", "Inversions at home"],
        ["Manduka PRO Yoga Mat, 6 mm", "$144.00", "A mat for life"],
        ["Liforme Classic Yoga Mat", "$140.00", "Alignment"],
        ["Apple Watch SE 3 (GPS, 40mm)", "$179.00", "Tracking sessions"],
      ],
      note: `Amazon prices checked on ${CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "mats",
      eyebrow: "Day one",
      heading: "The mat: the only thing you need",
      intro: "Buy one mat and start. You can upgrade later if the habit lasts, and the first mat becomes your travel or spare mat.",
      items: [
        xmas("gaiamPremium", "Best First Mat"),
        xmas("mandukaPro", "Best Mat for Life"),
        xmas("bbyCorkMat", "Best for Sweaty Hands"),
        xmas("liformeClassic", "Best for Alignment"),
        xmas("gaiamDryGrip", "Best for Hot Yoga"),
        xmas("mantraTravelMat", "Best for Travel"),
      ],
    },
    {
      kind: "products",
      id: "props",
      eyebrow: "Week 2",
      heading: "Props that make poses fit your body",
      items: [
        xmas("gaiamBlock", "Best First Prop"),
        xmas("bbyKneePad", "Best for Sore Knees"),
        xmas("yogaDripTowel", "Best Mat Towel"),
        xmas("retrospecZafu", "Best for Meditation"),
        xmas("mandukaCommuter", "Best Mat Carrier"),
        xmas("toeSpacers", "Best Under $10"),
      ],
    },
    {
      kind: "products",
      id: "next",
      eyebrow: "When the habit has stuck",
      heading: "Going further",
      items: [
        xmas("yogaTrapeze", "The Fun One"),
        gift("appleWatchSE3", { badge: "Best for Tracking Sessions" }),
        gift("garminVenu4", { badge: "Best Fitness Watch" }),
        xmas("owala24", "Best Bottle"),
      ],
    },
    {
      kind: "callout",
      eyebrow: "Before you start",
      heading: "Check with a doctor first if you need to",
      body: ["Pilates, yoga and Lagree are low impact, but they are still exercise. If you are pregnant, recovering from an injury or surgery, or managing a health condition, talk to your doctor before you begin, and tell your instructor before class.", "Pain is a signal to stop, not to push through. A good instructor will always offer an easier version of an exercise."],
    },
  ],
  faqs: [
    { q: "Is yoga a good New Year's resolution?", a: `Yes. It needs one piece of equipment, works in sessions as short as ten minutes and suits almost every fitness level, so it is easier to keep than most resolutions.` },
    { q: "How often should a beginner do yoga?", a: `A short daily practice of 10 to 20 minutes works well for building the habit. If you prefer longer sessions, two or three a week is a common starting point.` },
    { q: "What do I need to start yoga at home?", a: `A mat. The Gaiam Premium ($20.21) is a good first one. A block ($15.61) is the most useful second purchase.` },
    { q: "What is the best yoga mat for beginners?", a: `A 5 or 6 mm mat with a grippy surface. The Gaiam Premium ($20.21) is the budget pick; the Manduka PRO ($144.00) is the one to buy if you want a mat that lasts for many years.` },
    { q: "Is a 30-day yoga challenge a good idea?", a: `It can be, as long as the daily sessions are short. Ten minutes every day for 30 days builds a stronger habit than an hour that you skip after the first week.` },
    { q: "Should I do yoga or Pilates?", a: `They overlap. Yoga leans toward flexibility, balance and breath; Pilates leans toward core strength and control. Our Pilates vs yoga guide compares them, and many people do both.` },
    { q: "How did you choose the products?", a: `We looked for strong sellers from brands people know, kept products that were in stock on Amazon on ${CHECKED}, and took the specs from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Pilates vs Yoga", excerpt: "How they differ, and how to choose.", href: "/blog/pilates-vs-yoga", imageUrl: "/pictures/stitch-mats-corner-sunlit.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Pilates Mat", excerpt: "Mats compared on thickness, grip and price.", href: "/blog/best-pilates-mat", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Gear", readTime: "10 min read" },
    { title: "Pilates New Year's Resolution", excerpt: "A 4-week plan to start Pilates in 2027.", href: "/blog/pilates-new-years-resolution", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Guide", readTime: "10 min read" },
    { title: "Lagree New Year's Resolution", excerpt: "A 4-week plan to start Lagree in 2027.", href: "/blog/lagree-new-years-resolution", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Pilates Starter Kit", excerpt: "Everything a beginner needs, and nothing else.", href: "/blog/best-pilates-starter-kit", imageUrl: "/pictures/stitch-props-cork-ring.png", category: "Gear", readTime: "10 min read" },
    { title: "Pilates Exercises for Beginners", excerpt: "The first mat exercises to learn, in order.", href: "/blog/pilates-exercises-for-beginners", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guide", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
