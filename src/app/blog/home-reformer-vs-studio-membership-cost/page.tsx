import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "home-reformer-vs-studio-membership-cost";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-reception.png";
const CHECKED = "December 28, 2026";
const CHECKED_ISO = "2026-12-28";
const TITLE = "Home Reformer vs Studio Membership: The Break-Even";
const DESCRIPTION = "When does a home Pilates reformer cost less than studio classes? Real studio prices, real machine prices and the months to break even, with the sums shown.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const a701: GuideItem = {
  id: "aeropilates-701", badge: "Entry tier", name: "Stamina AeroPilates 701 Premier Reformer", brand: "AeroPilates", price: "$539.99", url: amz("B07G5J3SKS"),
  availability: "in-stock", soldBy: "Spreetail",
  specs: ["86.25 in × 20 in × 14 in, 109 lb, per the listing", "Four heavy-duty springs for adjustable resistance, per the listing", "Max user weight 300 lb, per the listing", "Foldable frame with wheels"],
  body: "The kind of machine that pays for itself within a few months of an 8-class membership. It is not a studio reformer, and settings from class will not carry over.",
  pros: ["Breaks even in 3 to 4 months in our example", "Folds for storage"], cons: ["A long way from a studio machine in feel", "Sold by a third-party seller"],
};

const xp: GuideItem = {
  id: "aeropilates-pro-xp-557", badge: "Middle tier", name: "AeroPilates Reformer Pro XP 557", brand: "AeroPilates", price: "$1,329.99", url: amz("B0012TJI8S"),
  availability: "low-stock", soldBy: "Spreetail",
  specs: ["100.5 in long × 23.5 in wide × 15 in high, 133 lb, per the listing", "Up to 300 lb weight capacity, per the listing", "Includes a cardio rebounder, per the listing"],
  body: "A larger, raised frame at a price that takes most of a year of membership savings to recover in our example.",
  pros: ["Longer frame than the entry models", "Breaks even in 6 to 10 months in our example"], cons: ["Low stock when we checked", "Does not fold away small"],
};

const spx: GuideItem = {
  id: "merrithew-at-home-spx", badge: "Studio-brand tier", name: "Merrithew At Home SPX Reformer Package", brand: "Merrithew", price: "$3,349.00", url: amz("B004FGT0TM"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["96.5 in long × 26 in wide, 115 lb, per the listing", "5 springs: four 100% and one 50%", "Includes a reformer box, roll-up pole, platform extender and double-loop straps", "250 lb weight limit, per Merrithew's manual"],
  body: "A studio brand's home machine with the accessories included. At this price the break-even is measured in years unless you replace an expensive membership.",
  pros: ["Closest of the three to a studio reformer", "Box and loops included"], cons: ["15 to 24 months to break even in our example", "Needs permanent floor space"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Home Reformer vs Studio Membership",
  eyebrow: "Reformers",
  eyebrowAccent: "Cost",
  h1: "Home Reformer vs Studio Membership",
  h1Accent: "The Break-Even",
  readTime: "9 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "The reception desk of a Pilates studio",
  heroCaption: "Machine price divided by monthly saving",
  intro: [
    "A home reformer pays for itself in about 3 months to 2 years if it fully replaces an 8-class studio membership. Against a $169 a month membership, a $540 machine breaks even in 4 months and a $3,349 one in 24. If you keep going to the studio once a week, the saving shrinks and the break-even can stretch past four years.",
    "The sum is simple: machine price divided by what you save each month. This page uses prices published by studios and prices from Amazon on December 28, 2026, and shows the working so you can put in your own numbers. Cost is only half the decision: a home machine does not include an instructor.",
  ],
  blocks: [
    {
      kind: "table",
      id: "studio-prices",
      eyebrow: "What studios charge",
      heading: "Reformer class prices from studios' own price lists",
      columns: ["Studio", "Single class", "4 classes a month", "8 classes a month", "Unlimited"],
      rows: [
        ["Club Pilates (national ranges)", "$25 to $52", "$79 to $169", "$139 to $305", "$189 to $397"],
        ["JETSET Pilates, Buckhead, Atlanta", "$35", "$99", "$169", "$269"],
        ["The Studio Pilates, Atlanta", "$38", "$145", "$245", "$400"],
        ["Ellie Herman Pilates, Narberth, Pennsylvania", "$40", "$140", "$256", "$279"],
      ],
      note: "From each studio's own pricing page, read on December 28, 2026. Club Pilates figures are the national ranges it publishes. JETSET memberships carry a 3-month minimum and Ellie Herman's a 6-month commitment; The Studio Pilates prices shown are its month-to-month, both-studio rates. Prices vary by city and change often.",
    },
    {
      kind: "steps",
      eyebrow: "The sum",
      heading: "How to work out your break-even",
      steps: [
        { h: "Add up the machine cost", b: "The reformer, delivery if charged, and any accessories your classes use that are not included, such as a sitting box." },
        { h: "Work out the monthly saving", b: "Your current studio spend, minus whatever you will still spend on classes, minus any online class subscription you add." },
        { h: "Divide", b: "Machine cost divided by monthly saving gives the months to break even. Round up." },
        { h: "Check it against your habits", b: "The sum only holds if you use the machine as often as you went to class. A reformer used once a month never breaks even." },
      ],
    },
    {
      kind: "table",
      id: "break-even",
      eyebrow: "Worked examples",
      heading: "Months to break even if the machine replaces 8 classes a month",
      intro: "Each example assumes you stop the membership and add a $24 a month online class subscription, which is what Pilates Anytime charges.",
      columns: ["Machine (Amazon price)", "Against $169 a month (saving $145)", "Against $256 a month (saving $232)"],
      rows: [
        ["AeroPilates 287, $349.99", "3 months", "2 months"],
        ["AeroPilates 701, $539.99", "4 months", "3 months"],
        ["AeroPilates Pro XP 557, $1,329.99", "10 months", "6 months"],
        ["Balanced Body Metro IQ, $2,524.00", "18 months", "11 months"],
        ["Merrithew At Home SPX package, $3,349.00", "24 months", "15 months"],
        ["NordicTrack Ultra 1, $4,999.99", "See the note", "See the note"],
      ],
      note: "$169 is JETSET Buckhead's 8-class price and $256 is Ellie Herman's. Months are rounded up. Delivery, accessories and tax are not included. The NordicTrack Ultra 1 needs its own paid iFIT membership for classes, whose price we could not confirm, so we have not calculated it. Amazon prices from December 28, 2026.",
    },
    {
      kind: "prose",
      eyebrow: "The realistic case",
      heading: "If you keep some studio classes",
      paragraphs: [
        "Most people who buy a reformer keep going to the studio, and they should: it is where you get correction and learn new work. That changes the sum a great deal.",
        "Take JETSET Buckhead's prices. Dropping from 8 classes a month ($169) to 4 ($99) saves $70. Take off a $24 online subscription and the saving is $46 a month. At that rate a $539.99 machine takes 12 months to pay back and a $2,524 Metro IQ takes 55.",
        "Seen this way, an expensive home reformer bought alongside a studio habit is rarely a saving. It is a way to practice more often for the same monthly spend. That can be a good reason to buy one, but it is a different reason.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Not in the sum",
      heading: "Costs and benefits the calculation leaves out",
      cards: [
        { h: "Springs wear out", b: "Balanced Body and Merrithew both say to replace all springs every two years. Budget for a set, plus ropes and loops over time." },
        { h: "Accessories", b: "A sitting box and a jump board are often extra. The Balanced Body Sitting Box Lite was $150 on Amazon when we checked." },
        { h: "Online classes", b: "Pilates Anytime is $24 a month or $264 a year. Merrithew Connect is $24.99 a month or $250 a year. Balanced Body's streaming service is $19.99 a month or $199.99 a year." },
        { h: "Resale", b: "A studio-brand reformer can be sold on. We have no reliable resale figures, so the examples assume none." },
        { h: "Floor space", b: "About 8 ft by 2 ft plus clearance, permanently, unless the machine folds or shortens." },
        { h: "Instruction", b: "The membership pays for a teacher as well as a machine. A home reformer replaces only the machine." },
      ],
    },
    {
      kind: "prose",
      eyebrow: "The decision",
      heading: "When a home reformer is worth it",
      paragraphs: [
        "On cost alone, the case is strong when you take 8 or more classes a month, already know the repertoire, and would be content with an entry or middle-tier machine. It breaks even inside a year.",
        "The case is weak when you take 4 classes a month or fewer, when you are still learning, or when only a studio-brand machine will do and you intend to keep your membership as well.",
        "If you are close to the line, count the hours instead. A machine at home removes the travel and the fixed timetable. For many people that, more than the money, is what makes the practice regular.",
      ],
    },
    {
      kind: "products",
      id: "tiers",
      eyebrow: "On Amazon",
      heading: "One machine from each price tier",
      intro: "Three of the machines used in the examples. Prices and stock from Amazon on December 28, 2026. This is not a ranking; our home reformer guide compares more models.",
      items: [a701, xp, spx],
    },
  ],
  faqs: [
    { q: "Is it cheaper to buy a reformer than to go to classes?", a: "Over time, yes, if it replaces most of your classes. Against an 8-class membership of $169 a month, a $539.99 reformer breaks even in 4 months and a $3,349 one in 24 months, allowing $24 a month for online classes." },
    { q: "How much do reformer Pilates classes cost?", a: "Club Pilates publishes national ranges of $25 to $52 for a single class, $139 to $305 for 8 classes a month and $189 to $397 for unlimited. The independent studios we checked charged $35 to $40 for a single class." },
    { q: "How long does a home reformer take to pay for itself?", a: "From about 2 months for a $350 machine to about 2 years for a $3,349 one, if it fully replaces an 8-class membership. Much longer if you keep some classes." },
    { q: "What if I keep going to the studio once a week?", a: "The saving falls sharply. Dropping from 8 to 4 classes at one Atlanta studio saves $70 a month, or $46 after an online subscription. A $2,524 reformer then takes 55 months to pay back." },
    { q: "What other costs come with a home reformer?", a: "Delivery, accessories such as a box or jump board, an online class subscription if you want one, and replacement springs every two years according to Balanced Body and Merrithew." },
    { q: "Is a home reformer worth it for a beginner?", a: "Not on cost grounds alone. Manufacturers advise learning under an instructor first, so a beginner needs classes either way. See our guide to moving from studio classes to a home reformer." },
  ],
  related: [
    { title: "Reformer Pilates at Home: Moving From Studio Classes", excerpt: "What changes, what to keep and a first month checklist.", href: "/blog/reformer-pilates-at-home-from-studio-classes", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Reformers", readTime: "11 min read" },
    { title: "Best Home Pilates Reformer", excerpt: "Home reformers at every budget.", href: "/blog/best-home-pilates-reformer", imageUrl: "/pictures/stitch-white-reformer-plaster.png", category: "Equipment", readTime: "11 min read" },
    { title: "Is Reformer Pilates Worth It?", excerpt: "What you get for the money.", href: "/blog/is-reformer-pilates-worth-it", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Guides", readTime: "9 min read" },
    { title: "How Much Does Pilates Cost?", excerpt: "Mat, reformer and private session prices.", href: "/blog/how-much-does-pilates-cost", imageUrl: "/pictures/stitch-studio-entryway.png", category: "Guides", readTime: "9 min read" },
    { title: "How Much Does Lagree Cost?", excerpt: "Class prices and the Micro break-even.", href: "/blog/how-much-does-lagree-cost", imageUrl: "/pictures/stitch-studio-round-mirror.png", category: "Lagree", readTime: "10 min read" },
    { title: "Best Online Pilates Classes", excerpt: "Platforms compared, including reformer libraries.", href: "/blog/best-online-pilates-classes", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guides", readTime: "9 min read" },
  ],
  sources: [
    { label: "Club Pilates: how membership works (national price ranges)", url: "https://www.clubpilates.com/blog/how-membership-works" },
    { label: "JETSET Pilates Buckhead: pricing", url: "https://jetsetpilates.com/ga/buckhead/pricing/" },
    { label: "The Studio Pilates (Atlanta): pricing", url: "https://thestudiopilates.com/?p=989224" },
    { label: "Ellie Herman Pilates: class prices", url: "https://elliesitemain.squarespace.com/classprices" },
    { label: "Pilates Anytime: subscription price", url: "https://www.pilatesanytime.com/" },
    { label: "Merrithew Connect: pricing", url: "https://www.merrithewconnect.com/pages/pricing" },
    { label: "Balanced Body: streaming video", url: "https://video.pilates.com/" },
    { label: "Balanced Body: Allegro 2 instructions for use (spring replacement)", url: "https://s3.amazonaws.com/s3.pilates.com/resources/10828_Allegro2_CE_CompleteManual_web_5_24_24.pdf" },
    { label: "Merrithew: At Home SPX Reformer owner's manual", url: "https://mobilecontent.costco.com/live/resource/img/static-ca-pdf/4000217313-EN.pdf" },
  ],
  ctaTitle: "Compare studio prices near you",
  ctaSubtitle: "Use our city guides to find reformer studios worldwide.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["home reformer vs studio", "is a home pilates reformer worth it", "home reformer vs studio membership", "reformer pilates cost at home", "pilates reformer break even", "buy a reformer or take classes"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "The reception desk of a Pilates studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
