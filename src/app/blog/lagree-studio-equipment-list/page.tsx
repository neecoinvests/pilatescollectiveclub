import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { gift, GIFTS_CHECKED, GIFTS_CHECKED_ISO } from "@/lib/giftCatalog";
import { item } from "@/lib/reformerCatalog";
import { studio } from "@/lib/studioCatalog";
import { xmas } from "@/lib/xmasCatalog";

const SLUG = "lagree-studio-equipment-list";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-modern-row.png";
const TITLE = "Lagree Studio Equipment List (2026): Everything You Need to Open";
const DESCRIPTION = "A complete Lagree studio equipment list: machines, how licensing works, props, sound, lighting, timers, front desk, lockers and cleaning supplies.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["lagree studio equipment list", "opening a lagree studio", "lagree studio equipment", "how to open a lagree studio", "megaformer studio equipment", "lagree studio startup", "lagree studio supplies", "lagree micro studio"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A modern studio with a row of machines" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Lagree Studio Equipment List",
  eyebrow: "Studio owners",
  eyebrowAccent: "Lagree studio",
  h1: "Lagree Studio Equipment List",
  h1Accent: "(2026): Everything You Need to Open",
  readTime: "14 min read",
  updatedLabel: `Prices checked ${GIFTS_CHECKED}`,
  datePublished: GIFTS_CHECKED_ISO,
  dateModified: GIFTS_CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A modern studio with a row of machines",
  heroCaption: "Machines · Props · Sound and light · Front desk · Cleaning",
  intro: [
    "A Lagree studio is built around one thing: a room of identical machines, loud music and a class that moves on the instructor's count. That makes the equipment list shorter than a Pilates studio's, but the machines come with a difference. Lagree is a licensed method, and its Megaformers are sold by Lagree Fitness directly, not on Amazon.",
    "So this list has two parts. First, how the machines are bought and what you can order on Amazon from Lagree Fitness itself. Second, the 32 products that fit out the rest of the room: sound, an instructor microphone, timers, lighting, props, the front desk, lockers and cleaning supplies. Every Amazon item was available when we checked.",
  ],
  quickPicks: [
    { label: "On Amazon from Lagree Fitness", itemId: "lagree-micro" },
    { label: "Best instructor microphone", itemId: "shure-sm31fh-headset" },
    { label: "Best speaker for a loud room", itemId: "jbl-partybox-330" },
    { label: "Best class timer", itemId: "lucorb-gym-timer" },
    { label: "Best card reader", itemId: "square-reader-2nd-gen" },
  ],
  blocks: [
    { kind: "prose", id: "machines-first", eyebrow: "Start here", heading: "How Lagree machines are bought", paragraphs: ["Lagree Fitness is both a method and a brand. Studios that teach it operate as licensees, and the Megaformer, the machine in a licensed class, is sold by Lagree Fitness directly, mainly to studios and licensees, with pricing quoted on request. Your first step is therefore a conversation with Lagree Fitness about a license, territory and which machines it covers, not a shopping cart.", "What Lagree Fitness does sell on Amazon is The Micro, its compact machine, along with the rear platform, handlebars and pulley cables that complete it. Ask Lagree Fitness whether and how The Micro can be used under a studio license before you plan a room around it.", "Some studios teach slow, spring-resistance classes on other makers' machines without the Lagree name. If you go that way, you cannot call the classes Lagree, and the rest of this list still applies."] },
    {
      kind: "table", id: "checklist", eyebrow: "Checklist", heading: "Equipment checklist for a ten-machine studio", intro: "A planning list for a typical group room. Scale the quantities to your class size.",
      columns: ["Item", "Quantity", "Regular price each"],
      rows: [
        ["Megaformer", "10", "Quoted by Lagree Fitness"],
        ["Instructor headset microphone", "1 to 2", "$115.00"],
        ["Speaker", "1 to 2", "$629.95"],
        ["Wall timer", "1", "$49.99"],
        ["Hand weight set with stand", "3 to 5", "$42.15"],
        ["Sliding discs, pair", "10", "$10.99"],
        ["Loop band set", "10", "$9.98"],
        ["Wall mirror, 3 pack", "2 or more", "$129.99"],
        ["Disinfecting wipes, 3,200", "1 to start", "$103.34"],
        ["Sweat towels, 24 pack", "3 to 4", "$29.99"],
        ["Lockers, 6 door", "2", "$259.99"],
      ],
      note: `Regular Amazon prices checked on ${GIFTS_CHECKED}. Some items are discounted through Cyber Monday. Quantities are a starting point for planning, not a rule.`,
    },
    {
      kind: "products", id: "machines", eyebrow: "Machines", heading: "What Lagree Fitness sells on Amazon",
      intro: "The Micro and its add-ons, sold on Amazon by Lagree Fitness. Stock on these listings is often limited.",
      items: [
        gift("lagreeMicro", { badge: "On Amazon from Lagree Fitness" }),
        gift("microPlatform", { badge: "Completes The Micro" }),
        gift("microHandles", { badge: "Adds Handlebars" }),
        gift("microCables", { badge: "Adds Cable Work" }),
      ],
    },
    {
      kind: "products", id: "sound", eyebrow: "Sound, timing and light", heading: "Sound, microphone, timer and lighting",
      intro: "A Lagree class runs on music and a count. The instructor has to be heard over the playlist, and the room needs a clock everyone can see.",
      items: [
        studio("jblPartyBox330", "Best Speaker for a Loud Room"),
        studio("shureSM31", "Best Instructor Microphone"),
        studio("lucorbTimer", "Best Class Timer"),
        studio("goveeLed", "Best Budget Mood Lighting"),
        studio("trahomeMirror", "Best Starter Mirror"),
        studio("levoitVital200", "Best Air Purifier"),
      ],
    },
    {
      kind: "products", id: "props", eyebrow: "Props", heading: "Weights and small props",
      intro: "Many classes add light hand weights. Sliders and bands cover warm-ups and any work done off the machine.",
      items: [
        studio("basicsDumbbells", "Best Hand Weights"),
        studio("balaBars", "Best-Looking Weights"),
        studio("sportneerAnkle", "Best Ankle Weights"),
        studio("gaiamSliders", "Best Sliders"),
        studio("fitSimplifyBands", "Best Loop Bands"),
        studio("gymOrganizer", "Best Prop Storage"),
      ],
    },
    {
      kind: "products", id: "front-desk", eyebrow: "Front desk and changing", heading: "Front desk, lockers and water",
      intro: "Clients arrive in a rush and leave soaked. Make check-in fast and give them somewhere secure for a bag.",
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
      intro: "A high-sweat class means machines are wiped after every client and towels turn over fast. Ask Lagree Fitness which cleaners are safe on its upholstery and handles.",
      items: [
        studio("unimadeTowels", "Best Sweat Towels"),
        studio("monkWipes", "Best Bulk Wipes"),
        studio("matCleanerGallon", "Best Mat Cleaner"),
        studio("utopiaTowels", "Best Cotton Towels"),
        studio("storageworksHamper", "Best Towel Hamper"),
        studio("sharkCordless", "Best Vacuum"),
        studio("firstAid", "Front Desk Essential"),
      ],
    },
    {
      kind: "products", id: "retail", eyebrow: "Retail", heading: "Grip socks and gloves to sell at the desk",
      intro: "Grip socks are standard in class and some clients like gloves for the handles. Both are easy retail lines.",
      items: [
        gift("taviSocks", { badge: "Best Retail Grip Socks" }),
        gift("taviGloves", { badge: "Best Retail Gloves" }),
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
        { h: "The license and the machines", b: "Megaformers, the license and its terms come from Lagree Fitness directly. Get the agreement, machine pricing and delivery dates in writing before you sign a lease." },
      ],
    },
  ],
  faqs: [
    { q: "What equipment do you need to open a Lagree studio?", a: `A room of Megaformers from Lagree Fitness, a sound system, an instructor headset microphone, a wall timer, light hand weights and small props, mirrors, lockers, a front desk setup and cleaning supplies. The machines come from Lagree Fitness directly; almost everything else can be ordered on Amazon.` },
    { q: "Can you buy a Megaformer on Amazon?", a: `No. Megaformers are sold by Lagree Fitness directly, mainly to studios and licensees, with pricing quoted on request. Lagree Fitness sells The Micro, its compact machine, on Amazon for $990.` },
    { q: "Do I need a license to open a Lagree studio?", a: `Lagree is a trademarked method and studios that teach it operate as licensees. Contact Lagree Fitness for the current terms, fees and territories. We do not publish license costs because they are quoted privately and change.` },
    { q: "How many machines does a Lagree studio need?", a: `It depends on your room and your license. This page plans around ten as an example. Ask Lagree Fitness for the footprint of the model you are buying and plan walkways around it.` },
    { q: "What is the difference between a Lagree studio and a Pilates studio?", a: `Lagree uses the Megaformer for slow, high-intensity, music-led classes; Pilates studios use reformers and other apparatus across a wider range of class styles. Our Lagree vs Pilates guide compares them, and our Pilates studio equipment list covers the Pilates version of this page.` },
    { q: "How did you choose these products?", a: `We searched Amazon for each kind of studio equipment, kept items that were available on ${GIFTS_CHECKED}, and favored strong sellers and established brands. Specs come from each listing or the manufacturer. We have not tested every product ourselves, and several are household-grade items that suit a small studio: where that is the case, the entry says so.` },
  ],
  related: [
    { title: "Pilates Studio Equipment List", excerpt: "The same list for a Pilates studio.", href: "/blog/pilates-studio-equipment-list", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Guide", readTime: "10 min read" },
    { title: "Lagree Fitness: The Complete Guide", excerpt: "The method, the machines and the classes.", href: "/blog/lagree-fitness", imageUrl: "/pictures/stitch-reformer-loops-hooks.png", category: "Guide", readTime: "10 min read" },
    { title: "Lagree Micro vs Megaformer", excerpt: "How the two machines differ.", href: "/blog/lagree-micro-vs-megaformer", imageUrl: "/pictures/stitch-reformer-spring-detail.png", category: "Guide", readTime: "10 min read" },
    { title: "Best Megaformer Machine", excerpt: "Lagree machines compared.", href: "/blog/best-megaformer-machine", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Guide", readTime: "10 min read" },
  ],
  ctaTitle: "See how other studios do it",
  ctaSubtitle: "Browse our city guides to the best Pilates and Lagree studios worldwide.",
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
