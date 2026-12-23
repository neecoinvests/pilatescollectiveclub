import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift } from "@/lib/giftCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "lagree-new-years-resolution";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-modern-row.png";
const TITLE = "Lagree New Year's Resolution (2027): A 4-Week Beginner Plan";
const DESCRIPTION = "Starting Lagree in 2027? What a first class is like, a 4-week plan that builds safely, and 12 things worth buying, from $8.49 grip socks to the $990 Micro.";
// Every price on this page was checked with Amazon on this date.
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["lagree new years resolution", "start lagree in 2027", "lagree for beginners", "first lagree class", "how often should you do lagree", "lagree at home", "what to wear to lagree", "lagree micro", "megaformer for beginners", "new year fitness resolution"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A row of machines in a modern studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Lagree New Year's Resolution",
  eyebrow: "New Year 2027",
  eyebrowAccent: "Lagree",
  h1: "Lagree New Year's Resolution:",
  h1Accent: "A 4-Week Plan for 2027",
  readTime: "10 min read",
  updatedLabel: `Prices checked ${CHECKED}`,
  datePublished: "2026-12-10",
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A row of machines in a modern studio",
  heroCaption: "A 4-week plan · Habits that last · Class kit and home machines",
  intro: [
    "Lagree is the hardest of the three workouts we cover, and that is why it makes a good resolution: the classes are short, the movements are slow, and you will feel it from the first session. It is high intensity but low impact, done on a machine called the Megaformer.",
    "The mistake most beginners make is going too often in week one and being too sore to return in week two. This guide gives you a 4-week plan that builds at a sensible pace, the habits that keep you booking, and 12 things worth buying, from $8.49 to $990. For your first class you need grip socks and water, nothing more.",
  ],
  quickPicks: [
    { label: "Start here", itemId: "tavi-stacy-slouch-socks" },
    { label: "Best budget socks", itemId: "gaiam-grippy-crew-socks" },
    { label: "Best for sore knees", itemId: "body-by-yoga-knee-pad-cushion" },
    { label: "Best recovery tool", itemId: "theragun-relief" },
    { label: "Lagree at home", itemId: "lagree-micro" },
  ],
  blocks: [
    {
      kind: "steps",
      id: "plan",
      eyebrow: "The plan",
      heading: "A 4-week plan to start Lagree",
      intro: "Build up slowly. Lagree works muscles to fatigue, so rest days are part of the plan.",
      steps: [
        { h: "Week 1: one class", b: "Book a beginner or intro class and arrive 10 to 15 minutes early so the instructor can show you the machine. Expect slow counts, shaking legs and soreness for a day or two. That is normal. Do not book a second class until the soreness has gone." },
        { h: "Week 2: two classes", b: "Leave at least one full rest day between classes. Use lighter springs when the instructor offers the option and focus on moving slowly: tempo matters more than load." },
        { h: "Week 3: two or three classes", b: "Add a third class if you are recovering well. Walk or stretch on the days between. Foam rolling or a massage gun helps tight legs." },
        { h: "Week 4: set your routine", b: "Most regulars settle at two to four classes a week. Pick the days you can keep, book them in advance, and buy the class pack or membership that matches." },
      ],
    },
    {
      kind: "cards",
      id: "habit",
      eyebrow: "Make it stick",
      heading: "How to keep a Lagree resolution",
      intro: "Lagree is studio based, which helps: a booked class is harder to skip than a home workout.",
      cards: [
        { h: "Book a week ahead", b: "Popular class times fill up, and a booking with a late-cancel fee is a strong reason to show up." },
        { h: "Tell the instructor you are new", b: "They will set your springs, give you easier options and keep an eye on your form." },
        { h: "Respect the rest days", b: "Soreness is a sign of work done, not a target. Going again too soon is the most common reason people stop." },
        { h: "Go with someone", b: "A friend in the next machine makes the early weeks easier and the cancellations rarer." },
        { h: "Keep a class bag packed", b: "Grip socks, a towel and a bottle in a bag by the door remove the last excuse." },
        { h: "Measure progress in springs and seconds", b: "Holding a plank a little longer, or keeping the same springs with better form, is real progress." },
      ],
    },
    {
      kind: "table",
      id: "budget",
      eyebrow: "At a glance",
      heading: "What to buy, by budget",
      columns: ["Item", "Price", "What it is for"],
      rows: [
        ["Gaiam Grippy Crew Socks", "$8.49", "A first pair of grip socks"],
        ["Amazon Basics High-Density Foam Roller, 18 inch", "$13.49", "Rolling out tight legs"],
        ["Owala FreeSip Stainless Steel Water Bottle, 24 oz", "$29.99", "Water in class"],
        ["Body By Yoga Premium Yoga Knee Pad Cushion", "$29.99", "Kneeling moves"],
        ["Yoga Drip Hot Yoga Mat Towel with Corner Pockets", "$36.99", "Sweaty classes"],
        ["TAVI Stacy Slouch Grip Socks (2-Pack)", "$40.00", "Grip socks that last"],
        ["Theragun Relief Massage Gun", "$119.99", "Sore muscles"],
        ["Hyperice Hypervolt Go 3", "$129.00", "Recovery in your bag"],
        ["WHOOP 5.0 with 12-Month WHOOP One Membership", "$199.00", "Tracking recovery"],
        ["Lagree Fitness Micro Rear Platform", "$290.00", "Adding to the Micro"],
        ["Hyperice Normatec 3 Legs", "$799.00", "Serious leg recovery"],
        ["The Micro by Lagree Fitness", "$990.00", "Lagree at home"],
      ],
      note: `Amazon prices checked on ${CHECKED}. Prices change often, so check the listing before you buy.`,
    },
    {
      kind: "products",
      id: "class",
      eyebrow: "First class",
      heading: "What to bring to class",
      intro: "Most studios require grip socks. The rest makes the hour more comfortable.",
      items: [
        gift("taviSocks", { badge: "Best Grip Socks" }),
        xmas("gaiamCrewSocks", "Best Budget Grip Socks"),
        xmas("bbyKneePad", "Best for Sore Knees"),
        xmas("yogaDripTowel", "Best Towel"),
        xmas("owala24", "Best Bottle"),
      ],
    },
    {
      kind: "products",
      id: "recovery",
      eyebrow: "Weeks 2 and 3",
      heading: "Recovery tools for the days between",
      intro: "Lagree leaves legs and glutes tired. These help you feel ready for the next class.",
      items: [
        xmas("theragunRelief", "Best Recovery Tool"),
        xmas("hypervoltGo3", "Best for the Gym Bag"),
        xmas("amazonBasicsRoller", "Best Under $15"),
        gift("normatec3Legs", { badge: "The Recovery Splurge" }),
        gift("whoopOne", { badge: "Best Recovery Tracker" }),
      ],
    },
    {
      kind: "products",
      id: "home",
      eyebrow: "When the habit has stuck",
      heading: "Lagree at home",
      intro: "The Micro is the home machine made by Lagree Fitness. It is a purchase for someone who already loves the method, not a way to find out whether you do.",
      items: [
        gift("lagreeMicro", { badge: "Lagree at Home" }),
        gift("microPlatform", { badge: "Best Micro Add-On" }),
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
    { q: "Is Lagree good for beginners?", a: `Yes, if you start slowly. Classes are low impact and the springs can be set lighter. Book a beginner or intro class first and tell the instructor it is your first time.` },
    { q: "How often should a beginner do Lagree?", a: `Start with one class in the first week and build to two or three a week, with a rest day between classes. Most regulars settle at two to four a week.` },
    { q: "What should I bring to my first Lagree class?", a: `Grip socks ($8.49 for a budget pair, $40.00 for a TAVI two-pack), water and fitted clothing. A small towel helps.` },
    { q: "How is Lagree different from Pilates?", a: `Both use a spring-loaded carriage, but Lagree is faster to fatigue the muscles: slow, continuous movements with very little rest, aimed at strength and endurance. Pilates puts more emphasis on control, alignment and mobility.` },
    { q: "How sore will I be after my first Lagree class?", a: `Most people are sore for a day or two, especially in the legs, glutes and core. It eases as your body adapts over the first few weeks.` },
    { q: "Can I do Lagree at home?", a: `Yes. The Micro by Lagree Fitness ($990.00) is the brand's home machine. We suggest taking studio classes for a couple of months first so you know the method.` },
    { q: "How did you choose the products?", a: `We looked for strong sellers from brands people know, kept products that were in stock on Amazon on ${CHECKED}, and took the specs from each listing. We have not tested every product ourselves.` },
    { q: "Are these prices final?", a: `They are the Amazon prices we checked on ${CHECKED}. Where Amazon shows a list price, we show it next to the current price. Prices change often, so check the listing before you buy.` },
  ],
  related: [
    { title: "Lagree for Beginners", excerpt: "What a first Lagree class is like.", href: "/blog/lagree-for-beginners", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Grip Socks for Lagree", excerpt: "Socks that hold on the Megaformer.", href: "/blog/best-lagree-grip-socks", imageUrl: "/pictures/stitch-grip-socks-footbar.png", category: "Gear", readTime: "10 min read" },
    { title: "Best Reformer for Lagree at Home", excerpt: "Machines for Lagree-style training at home.", href: "/blog/best-reformer-for-lagree-at-home", imageUrl: "/pictures/stitch-reformers-aerial-row.png", category: "Gear", readTime: "10 min read" },
    { title: "Pilates New Year's Resolution", excerpt: "A 4-week plan to start Pilates in 2027.", href: "/blog/pilates-new-years-resolution", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Guide", readTime: "10 min read" },
    { title: "Yoga New Year's Resolution", excerpt: "A 4-week plan to start yoga in 2027.", href: "/blog/yoga-new-years-resolution", imageUrl: "/pictures/stitch-mats-corner-sunlit.png", category: "Guide", readTime: "10 min read" },
    { title: "Beginner's Guide to Reformer Pilates", excerpt: "What to expect in your first reformer class.", href: "/blog/beginners-guide-to-reformer-pilates", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Guide", readTime: "10 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
