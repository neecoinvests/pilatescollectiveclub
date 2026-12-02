import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { item } from "@/lib/reformerCatalog";
import { studio } from "@/lib/studioCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "pilates-studio-equipment-list";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-reformer-row-studio.png";
const TITLE = "Pilates Studio Equipment List (2026): Everything You Need to Open";
const DESCRIPTION = "A complete Pilates studio equipment list: reformers, apparatus, mat props, sound, mirrors, front desk, lockers and cleaning supplies, with Amazon prices.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["pilates studio equipment list", "opening a pilates studio equipment", "pilates studio equipment", "what equipment do you need to open a pilates studio", "pilates studio startup equipment", "commercial pilates reformer", "pilates studio supplies", "pilates studio checklist"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A row of reformers in a Pilates studio" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Pilates Studio Equipment List",
  eyebrow: "Studio owners",
  eyebrowAccent: "Pilates studio",
  h1: "Pilates Studio Equipment List",
  h1Accent: "(2026): Everything You Need to Open",
  readTime: "16 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A row of reformers in a Pilates studio",
  heroCaption: "Reformers · Apparatus · Props · Room · Front desk · Cleaning",
  intro: [
    "Opening a Pilates studio means buying two very different kinds of thing. The first is the equipment clients pay to use: reformers, towers, chairs and barrels. The second is everything that makes the room work as a business: the sound, the mirrors, somewhere to put shoes, a way to take payment and a way to keep it all clean.",
    "This list covers both, with 42 products you can order on Amazon, from studio reformers sold by Balanced Body and Align-Pilates to towels and disinfecting wipes. Every item was available when we checked. Use the checklist table to plan quantities, then work through each section.",
  ],
  quickPicks: [
    { label: "The studio reformer", itemId: "balanced-body-studio-reformer" },
    { label: "Best value reformer", itemId: "align-c8-pro" },
    { label: "First apparatus to add", itemId: "balanced-body-exo-chair" },
    { label: "Best instructor microphone", itemId: "shure-sm31fh-headset" },
    { label: "Best card reader", itemId: "square-reader-2nd-gen" },
  ],
  blocks: [
    { kind: "prose", id: "start", eyebrow: "Before you buy", heading: "Three decisions that set the whole list", paragraphs: ["First, your format. A reformer group studio needs one identical machine per client and little else. A classical or fully equipped studio adds a Cadillac, chairs and barrels and teaches smaller groups. A mat studio needs almost no large equipment at all.", "Second, your class size. Six to twelve reformers is typical for a group room. Measure before you order: allow roughly 8 feet by 3 feet per reformer in use, plus space to walk between machines and for the instructor to reach every client.", "Third, how you buy. Amazon is useful for single machines, props and supplies, and several manufacturers sell there directly. If you are ordering six or more reformers, also ask the manufacturer for a studio quote, since bulk pricing, delivery and installation are often arranged direct."] },
    {
      kind: "table", id: "checklist", eyebrow: "Checklist", heading: "Equipment checklist for a six-reformer studio", intro: "A planning list for a small group studio. Scale the quantities to your class size.",
      columns: ["Item", "Quantity", "Price each"],
      rows: [
        ["Studio reformer", "6", "$2,750 to $4,850"],
        ["Sitting box", "6", "$150.00"],
        ["Jumpboard", "6 if you run jump classes", "$280.00"],
        ["Chair, barrel or Cadillac", "1 or more, if you teach privates", "$1,255 to $5,030"],
        ["Pilates mat", "6 to 8", "$70.00"],
        ["Magic circle", "6", "$35.00"],
        ["Small ball", "6", "$13.95"],
        ["Foam roller, 36 inch", "6", "$31.29"],
        ["Hand weight set with stand", "2 to 3", "$42.15"],
        ["Loop band set", "6", "$9.98"],
        ["Speaker", "1 to 2", "$189.00"],
        ["Wall mirror, 3 pack", "2 or more", "$129.99"],
        ["Disinfecting wipes, 3,200", "1 to start", "$103.34"],
        ["Towels, 24 pack", "2 to 3", "$46.99"],
      ],
      note: `Amazon prices checked on ${GIFTS_CHECKED}. Quantities are a starting point for planning, not a rule.`,
    },
    {
      kind: "products", id: "reformers", eyebrow: "Reformers", heading: "Studio reformers",
      intro: "The biggest line in the budget. Buy one model for the whole room so every client has the same machine and instructors cue one set of settings. Balanced Body machines are built to order, so order well ahead of your opening date.",
      items: [
        item("studioRevo", { badge: "The Studio Standard" }),
        item("studioXsr", { badge: "Best with Sitting Box Included" }),
        item("allegroStretch", { badge: "Best Aluminum Reformer" }),
        item("alignC8Pro", { badge: "Best Value" }),
        item("studioTower", { badge: "Best for Private Sessions" }),
      ],
    },
    {
      kind: "products", id: "accessories", eyebrow: "Reformer accessories", heading: "Boxes, jumpboards and extenders",
      intro: "Most reformer repertoire uses a sitting box, and jump classes need a jumpboard for each machine. Check that each accessory fits your reformer model before ordering.",
      items: [
        item("sittingBoxLite", { badge: "Essential for Every Reformer" }),
        item("bbJumpboard", { badge: "For Jump Classes" }),
        item("studioPlatformExtender", { badge: "For Standing Work" }),
      ],
    },
    {
      kind: "products", id: "apparatus", eyebrow: "Apparatus", heading: "Chairs, barrels and the Cadillac",
      intro: "Not needed for a reformer-only group studio. Add them if you teach private sessions, rehabilitation clients or the full classical repertoire.",
      items: [
        item("exoChair", { badge: "First Apparatus to Add" }),
        item("ladderBarrel", { badge: "Best Barrel" }),
        item("cadillac", { badge: "For a Fully Equipped Studio" }),
        studio("bbArc", "Best Low-Cost Barrel"),
      ],
    },
    {
      kind: "products", id: "props", eyebrow: "Mat and small props", heading: "Mats and small props",
      intro: "Plan one of each prop per reformer or mat, plus a spare or two. Props get lost and wear out.",
      items: [
        studio("bbAeromat", "Best Studio Mat"),
        xmas("ultraFitCircle", "Best Magic Circle"),
        xmas("proBodyBall", "Best Small Ball"),
        studio("basicsRoller36", "Best Roller to Buy in Bulk"),
        studio("basicsDumbbells", "Best Hand Weights"),
        studio("fitSimplifyBands", "Best Loop Bands"),
        xmas("gaiamBlock", "Best Block"),
        studio("proBodyYogaBall", "Best Stability Ball"),
        studio("gymOrganizer", "Best Prop Storage"),
      ],
    },
    {
      kind: "products", id: "room", eyebrow: "The room", heading: "Mirrors, sound and air",
      items: [
        studio("trahomeMirror", "Best Starter Mirror"),
        studio("sonosEra100", "Best Speaker for a Calm Room"),
        studio("jblPartyBox330", "Best Speaker for a Loud Room"),
        studio("shureSM31", "Best Instructor Microphone"),
        studio("levoitVital200", "Best Air Purifier"),
      ],
    },
    {
      kind: "products", id: "front-desk", eyebrow: "Front desk and changing", heading: "Front desk, lockers and water",
      intro: "What clients see first. A bench, a place for shoes and bags, and a fast check-in matter more to reviews than most owners expect.",
      items: [
        studio("squareReader", "Best Card Reader"),
        studio("abovetekStand", "Best Check-In Stand"),
        studio("vasagleBench", "Best Entry Bench"),
        studio("viyetLockers", "Best Lockers"),
        studio("cubeStorage", "Best Budget Cubbies"),
        studio("brioCooler", "Best Water Station"),
        studio("airScent", "Best for Reception Scent"),
      ],
    },
    {
      kind: "products", id: "cleaning", eyebrow: "Cleaning and laundry", heading: "Cleaning, towels and safety",
      intro: "Machines are wiped after every client. Buy cleaning supplies in bulk from day one.",
      items: [
        studio("monkWipes", "Best Bulk Wipes"),
        studio("matCleanerGallon", "Best Mat Cleaner"),
        studio("utopiaTowels", "Best Cotton Towels"),
        studio("unimadeTowels", "Best Microfiber Towels"),
        studio("storageworksHamper", "Best Towel Hamper"),
        studio("sharkCordless", "Best Vacuum"),
        studio("firstAid", "Front Desk Essential"),
      ],
    },
    {
      kind: "products", id: "retail", eyebrow: "Retail", heading: "Grip socks to sell or lend at the desk",
      intro: "Most reformer studios require grip socks, and new clients forget them. Stock a few pairs to sell.",
      items: [
        gift("taviSocks", { badge: "Best Retail Grip Socks" }),
        studio("bulkGripSocks", "Best Loaner Socks"),
      ],
    },
    {
      kind: "cards", id: "not-on-amazon", eyebrow: "Beyond the shopping list", heading: "What this list does not cover", intro: "Six things to arrange that you cannot add to a cart.",
      cards: [
        { h: "Insurance and waivers", b: "Liability insurance and a signed waiver for every client come before the first class. Talk to an insurer that covers fitness studios in your area." },
        { h: "Booking software", b: "Class booking, memberships and payments run through studio software. Choose it first, then buy card readers and tablets that work with it." },
        { h: "Flooring", b: "Commercial flooring is usually supplied and fitted by a contractor. Our flooring guide covers the materials; ask your machine maker what its equipment needs underfoot." },
        { h: "Music licensing", b: "Playing recorded music in a business usually needs a license. Check the rules where you operate." },
        { h: "Instructor training", b: "Equipment is the smaller part of the job. Budget for certified instructors and ongoing training." },
        { h: "Bulk reformer orders", b: "For six or more machines, ask Balanced Body, Merrithew or Align-Pilates for a studio quote. Compare it with the Amazon price, including delivery and installation." },
      ],
    },
  ],
  faqs: [
    { q: "What equipment do you need to open a Pilates studio?", a: `For a reformer group studio: one reformer per client, a sitting box for each, small props (mats, magic circles, balls, light weights), a sound system, mirrors, storage for shoes and bags, a way to take payment, and cleaning supplies. A fully equipped studio adds a Cadillac, chairs and barrels.` },
    { q: "How many reformers do I need?", a: `Most group studios run six to twelve. Start from your room: allow roughly 8 feet by 3 feet per reformer in use, plus walkways. A smaller, fuller class is usually better than a large half-empty one.` },
    { q: "How much does it cost to equip a Pilates studio?", a: `The reformers dominate. At the Amazon prices on this page, six reformers cost from about $16,500 (six Align-Pilates C8-PRO at $2,750) to about $28,200 (six Balanced Body Studio Reformers at $4,700), before boxes, props and the rest of the room. Our Pilates studio equipment cost breakdown goes line by line.` },
    { q: "Can I buy commercial Pilates reformers on Amazon?", a: `Yes. Balanced Body sells its Studio Reformer, Allegro and apparatus on Amazon itself, and the Align-Pilates C8-PRO is sold there too. Balanced Body machines are built to order and ship after a lead time, so check the delivery estimate.` },
    { q: "Which reformer brand do most studios use?", a: `Balanced Body and Merrithew (STOTT PILATES) are the two names you will see most in studios. Our guide to the best Pilates reformer brands compares them.` },
    { q: "How did you choose these products?", a: `We searched Amazon for each kind of studio equipment, kept items that were available on ${GIFTS_CHECKED}, and favored strong sellers and established brands. Specs come from each listing or the manufacturer. We have not tested every product ourselves, and several are household-grade items that suit a small studio: where that is the case, the entry says so.` },
  ],
  related: [
    { title: "How to Open a Pilates Studio", excerpt: "Planning, costs, licensing and launch.", href: "/blog/how-to-open-a-pilates-studio", imageUrl: "/pictures/stitch-studio-reception.png", category: "Guide", readTime: "10 min read" },
    { title: "Pilates Studio Equipment Cost Breakdown", excerpt: "What each line of the budget costs.", href: "/blog/pilates-studio-equipment-cost-breakdown", imageUrl: "/pictures/stitch-reformers-aerial-row.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Studio Pilates Reformers", excerpt: "Studio-grade reformers compared.", href: "/blog/best-studio-pilates-reformers", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Guide", readTime: "10 min read" },
    { title: "Lagree Studio Equipment List", excerpt: "The same list for a Lagree studio.", href: "/blog/lagree-studio-equipment-list", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Guide", readTime: "10 min read" },
  ],
  ctaTitle: "See how other studios do it",
  ctaSubtitle: "Browse our city guides to the best Pilates and Lagree studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
