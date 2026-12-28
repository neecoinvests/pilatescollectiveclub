import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "pilates-new-years-resolution";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-reformer-morning-light.png";
const TITLE = "Pilates New Year's Resolution (2027): A 4-Week Starter Plan";
const DESCRIPTION = "Starting Pilates in 2027? A realistic 4-week plan for beginners, how to make the habit stick, and the 17 things worth buying, from $8.49 to $799.99.";
// Every price on this page was checked with Amazon on this date.
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["pilates new years resolution", "start pilates in 2027", "new year pilates", "pilates for beginners", "how to start pilates", "pilates new year challenge", "january pilates challenge", "pilates at home for beginners", "how often should you do pilates", "new year fitness resolution"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A Pilates reformer in morning light" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Pilates New Year's Resolution",
  eyebrow: "New Year 2027",
  eyebrowAccent: "Pilates",
  h1: "Pilates New Year's Resolution:",
  h1Accent: "A 4-Week Plan for 2027",
  readTime: "10 min read",
  updatedLabel: `Prices checked ${CHECKED}`,
  datePublished: "2026-12-10",
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A Pilates reformer in morning light",
  heroCaption: "A 4-week plan · Habits that last · What to buy",
  intro: [
    "Most fitness resolutions fail for the same reason: they ask for too much, too soon. Pilates is a good resolution because it asks for little. Two or three sessions a week, a mat, and twenty to fifty minutes is enough to feel a difference in posture and core strength.",
    "This guide gives you a 4-week plan to go from never having done Pilates to a routine you can keep, the habits that stop a resolution fading in February, and 17 things worth buying, from $8.49 to $799.99. You only need the first two to begin.",
    "Joseph Pilates is often quoted as saying that in 10 sessions you feel the difference, in 20 you see it, and in 30 you have a whole new body. At three sessions a week, that first milestone arrives before the end of January.",
  ],
  quickPicks: [
    { label: "Start here", itemId: "gaiam-premium-yoga-mat" },
    { label: "Best starter kit", itemId: "ritfit-pilates-kit" },
    { label: "Best mat upgrade", itemId: "manduka-pro-yoga-mat" },
    { label: "Best first reformer", itemId: "wnpane-77-foldable-reformer" },
    { label: "The big step", itemId: "paeta-wooden-foldable-reformer" },
  ],
  blocks: [
    {
      kind: "steps",
      id: "plan",
      eyebrow: "The plan",
      heading: "A 4-week plan to start Pilates",
      intro: "Three sessions a week, with a day off between them. Mat classes at home, studio classes, or a mix: all of them count.",
      steps: [
        { h: "Week 1: learn the basics", b: "Do three short beginner mat sessions of 15 to 20 minutes. Focus on breathing, a neutral spine and the first exercises: the hundred, the roll up, single leg circles and the bridge. Slow is correct. All you need is a mat." },
        { h: "Week 2: book a class", b: "Keep two home sessions and add one beginner class, mat or reformer, at a local studio. An instructor will fix the small things a video cannot see. Bring grip socks if the studio uses reformers." },
        { h: "Week 3: add resistance", b: "Stretch your sessions to 30 minutes and add a prop: a ring between the knees for bridges, a small ball behind the back for ab work, or light bands for arms. Small props are how a mat class gets harder without getting faster." },
        { h: "Week 4: set your routine", b: "Choose the three time slots you will keep for the rest of the year and put them in your calendar. By now you have done about 12 sessions, which is where most people start to feel the difference." },
      ],
    },
    {
      kind: "cards",
      id: "habit",
      eyebrow: "Make it stick",
      heading: "How to keep a Pilates resolution",
      intro: "The plan is the easy part. These are the things that decide whether you are still going in March.",
      cards: [
        { h: "Pick a time, not a goal", b: "Tuesday, Thursday and Saturday at 7 am is a plan. Getting fit is a wish. Tie your sessions to fixed slots in the week." },
        { h: "Start smaller than you want to", b: "Twenty minutes done three times beats an hour done once. Add time only after the habit feels automatic." },
        { h: "Leave the mat out", b: "A mat that stays unrolled in the corner gets used. One in a closet does not." },
        { h: "Pay for something", b: "A class pack, a studio intro offer or a subscription you would feel bad about wasting adds a nudge on low-energy days." },
        { h: "Track sessions, not results", b: "Tick a calendar each time you practice. The streak becomes the motivation long before your body changes." },
        { h: "Expect a bad week", b: "Missing a week is normal. The resolution only ends if you decide the missed week counts as quitting." },
      ],
    },
    {
      kind: "table",
      id: "budget",
      eyebrow: "At a glance",
      heading: "What to buy, by budget",
      columns: ["Item", "Price", "What it is for"],
      rows: [
        ["Gaiam Grippy Crew Socks", "$8.49", "Your first studio class"],
        ["RitFit Pilates Kit: Ring, Ball, Bands and Strap", "$28.99", "Every small prop in one box"],
        ["Gaiam Premium Print Yoga Mat, 6 mm", "$20.21", "A first mat"],
        ["Balanced Body Ultra-Fit Circle, 15 inch", "$35.00", "Ring work at home"],
        ["Bala Bangles Wrist and Ankle Weights, 1 lb", "$55.00", "Extra load for legs and arms"],
        ["Balanced Body Softie Roller, 36 inch", "$64.00", "Spine and release work"],
        ["Body By Yoga Performance Cork Yoga Mat", "$89.99", "A grippier mat"],
        ["Manduka PRO Yoga Mat, 6 mm", "$144.00", "A mat for life"],
        ["Balanced Body Oov", "$190.00", "Harder core work"],
        ["WNPANE 77-Inch Foldable Pilates Reformer", "$289.99", "A first home reformer"],
        ["Balanced Body Pilates Springboard", "$580.00", "Springs on a wall"],
        ["PAETA Wooden Foldable Reformer with Sitting Box", "$749.99", "A reformer to keep"],
      ],
      note: `Amazon prices checked on ${CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "essentials",
      eyebrow: "Week 1",
      heading: "The two things you need to start",
      intro: "A mat and, if you plan to try a studio, a pair of grip socks. Everything else can wait until week 3.",
      items: [
        xmas("gaiamPremium", "Best First Mat"),
        xmas("gaiamCrewSocks", "Best Budget Grip Socks"),
        gift("taviSocks", { badge: "Best Studio Grip Socks" }),
        xmas("mandukaPro", "Best Mat Upgrade"),
        xmas("bbyCorkMat", "Best Cork Mat"),
      ],
    },
    {
      kind: "products",
      id: "props",
      eyebrow: "Week 3",
      heading: "Small props that make mat work harder",
      intro: "Add one of these once the basic exercises feel controlled.",
      items: [
        xmas("ritfitKit", "Best Starter Kit"),
        xmas("ultraFitCircle", "Best Ring"),
        xmas("bbSoftieRoller", "Best Soft Roller"),
        xmas("optpRoller", "Best Firm Roller"),
        xmas("balaBangles1", "Best Wearable Weights"),
        xmas("bbOov", "Best Core Trainer"),
      ],
    },
    {
      kind: "products",
      id: "reformer",
      eyebrow: "When the habit has stuck",
      heading: "Bringing the reformer home",
      intro: "A home reformer is the purchase to make after the resolution has lasted, not before. If you are still practicing in March and you love reformer classes, these are the three routes.",
      items: [
        xmas("wnpaneReformer", "Best First Reformer"),
        gift("paetaWoodFold", { badge: "The Big Step" }),
        xmas("paetaAluReformer", "Best Aluminum Frame"),
        xmas("bbSpringboard", "Best for Small Spaces"),
      ],
    },
    {
      kind: "products",
      id: "tracking",
      eyebrow: "Stay on track",
      heading: "Tools that help the habit",
      items: [
        gift("appleWatchSE3", { badge: "Best for Tracking Sessions" }),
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
    { q: "Is Pilates a good New Year's resolution?", a: `Yes. It is low impact, needs very little equipment and works in short sessions, which makes it easier to keep than resolutions built on long or intense workouts.` },
    { q: "How often should a beginner do Pilates?", a: `Two to three sessions a week is a common starting point, with a rest day between sessions. Consistency matters more than length: three 20-minute sessions are a better start than one long one.` },
    { q: "How long does it take to see results from Pilates?", a: `It varies by person. Many people notice better posture and body awareness within the first few weeks of regular practice. Visible changes take longer and depend on how often you practice and on the rest of your routine.` },
    { q: "Can I start Pilates at home without equipment?", a: `Yes. Mat Pilates needs only a mat ($29.74 for a good first one). A studio class in week 2 is worth adding so an instructor can check your form.` },
    { q: "What do I need for my first Pilates class?", a: `Comfortable fitted clothing, water and, for reformer studios, grip socks ($8.49 for a budget pair). The studio provides the equipment.` },
    { q: "Should I buy a home reformer as a New Year's resolution?", a: `Wait until the habit has lasted a couple of months. If it has, a foldable reformer such as the WNPANE ($289.99) or the PAETA wooden reformer ($699.98) costs less than a few months of studio classes in many cities.` },
    { q: "How did you choose the products?", a: `We looked for strong sellers from brands people know, kept products that were in stock on Amazon on ${CHECKED}, and took the specs from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Your First Pilates Class: What to Expect, Wear and Bring", excerpt: "What to wear, what to bring, when to arrive and what happens in the room.", href: "/blog/first-pilates-class-what-to-expect", imageUrl: "/pictures/stitch-studio-entryway.png", category: "Beginners", readTime: "9 min read" },
    { title: "Pilates at Home for Beginners: How to Start", excerpt: "The space, mat and first-month plan you need to start at home.", href: "/blog/pilates-at-home-for-beginners", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Beginners", readTime: "10 min read" },
    { title: "Pilates Exercises for Beginners", excerpt: "The first mat exercises to learn, in order.", href: "/blog/pilates-exercises-for-beginners", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guide", readTime: "10 min read" },
    { title: "Beginner's Guide to Reformer Pilates", excerpt: "What to expect in your first reformer class.", href: "/blog/beginners-guide-to-reformer-pilates", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Pilates Starter Kit", excerpt: "Everything a beginner needs, and nothing else.", href: "/blog/best-pilates-starter-kit", imageUrl: "/pictures/stitch-props-cork-ring.png", category: "Gear", readTime: "10 min read" },
    { title: "Yoga New Year's Resolution", excerpt: "A 4-week plan to start yoga in 2027.", href: "/blog/yoga-new-years-resolution", imageUrl: "/pictures/stitch-mats-corner-sunlit.png", category: "Guide", readTime: "10 min read" },
    { title: "Lagree New Year's Resolution", excerpt: "A 4-week plan to start Lagree in 2027.", href: "/blog/lagree-new-years-resolution", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Home Pilates Reformer", excerpt: "Home reformers compared, from budget to studio grade.", href: "/blog/best-home-pilates-reformer", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Gear", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
