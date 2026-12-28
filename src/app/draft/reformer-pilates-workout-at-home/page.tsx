import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

// DRAFT. Not published: this page is noindex, sits outside /blog (so it is not in the
// sitemap, the blog index or site search) and nothing links to it.
// To publish after a qualified Pilates instructor has checked the sessions:
// 1. move this folder to src/app/blog/reformer-pilates-workout-at-home
// 2. set robots to index: true and add the canonical
// 3. remove the draft callout, add the blog index entry and internal links.
const SLUG = "reformer-pilates-workout-at-home";
const HERO = "/pictures/stitch-hands-on-carriage.png";
const CHECKED = "December 28, 2026";
const CHECKED_ISO = "2026-12-28";
const TITLE = "Reformer Pilates Workout at Home: 20 and 40 Minute Sessions";
const DESCRIPTION = "A reformer Pilates workout at home for people who already take classes: a 20 minute session, a 40 minute session, a simple week and the checks to do first.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const box: GuideItem = {
  id: "balanced-body-sitting-box-lite", badge: "For the long box work", name: "Balanced Body Sitting Box Lite", brand: "Balanced Body", price: "$150.00", url: amz("B0723DT2JP"),
  availability: "in-stock", soldBy: "Balanced Body Inc.",
  specs: ["31 in × 17 in × 10.75 in, 4.5 lb, per the listing", "High-density foam with a textured non-slip top", "Fits all Balanced Body reformers, per the listing"],
  body: "The 40 minute session uses a box for one exercise. Skip that exercise if your machine has no box that fits it securely.",
  pros: ["Light to lift on and off", "Made by a reformer manufacturer"], cons: ["Sized for Balanced Body reformers; check fit on other brands"],
};

const socks: GuideItem = {
  id: "tucketts-toeless-grip-socks", badge: "Grip on the footbar", name: "Tucketts Toeless Grip Socks", brand: "Tucketts", price: "$14.99", wasPrice: "$17.99", wasLabel: "List", url: amz("B072F6QR84"),
  availability: "in-stock", soldBy: "Tucketts.",
  specs: ["Open-toe design with grip dots", "70% recycled cotton, 29% nylon, 1% spandex", "Machine washable; S/M fits US 6 to 9", "One pair"],
  body: "Many studios require grip socks. At home they are optional, but they help on the footbar and on the standing platform.",
  pros: ["Toes free for feel on the bar", "Machine washable"], cons: ["Two sizes only"],
};

const stand: GuideItem = {
  id: "lamicall-tablet-floor-stand", badge: "For following a class", name: "Lamicall Tablet Floor Stand", brand: "Lamicall", price: "$34.99", wasPrice: "$46.99", wasLabel: "List", url: amz("B08TC36KJL"),
  availability: "in-stock", soldBy: "Lamicall Store",
  specs: ["Height adjusts from 16.7 in to 65 in", "Holds tablets and phones from 4 in to 13 in", "Aluminum pole and tripod; folds to 24 in", "Bluetooth remote included"],
  body: "Puts a screen where you can see it lying down and sitting up, without propping a tablet on the frame.",
  pros: ["Wide height range", "Folds away"], cons: ["A tripod base needs floor space beside the machine"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Reformer Pilates Workout at Home",
  eyebrow: "Reformers",
  eyebrowAccent: "Workouts",
  h1: "Reformer Pilates Workout at Home",
  h1Accent: "20 and 40 Minute Sessions",
  readTime: "10 min read",
  updatedLabel: `Draft of ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Hands resting on a Pilates reformer carriage",
  heroCaption: "Familiar exercises, your own pace",
  intro: [
    "A reformer workout at home works best when it is built from exercises you already know from class. This page gives two sessions, 20 minutes and 40 minutes, made of standard reformer exercises, plus a simple week and the checks to do before you start alone. It is for people who take reformer classes now. If you have never used a reformer, learn in a studio first.",
    "Resistance is given as light, medium or heavy, never as a spring count or color, because those differ on every machine. Follow your own machine's manual for what each level means and for its safety instructions.",
  ],
  blocks: [
    {
      kind: "callout",
      eyebrow: "Draft",
      heading: "Not yet reviewed",
      body: [
        "This page is an unpublished draft. The sessions below have not yet been checked by a qualified Pilates instructor and should not be followed until they have.",
      ],
    },
    {
      kind: "steps",
      id: "before-you-start",
      eyebrow: "First",
      heading: "Setup and safety checks before starting alone",
      intro: "These come from the manufacturers' own manuals. Your machine's manual takes priority.",
      steps: [
        { h: "Clear the space", b: "Merrithew's home manual says to allow at least two feet of clear space on either side of the reformer. Keep children and pets away while you work." },
        { h: "Check the springs", b: "Balanced Body's manual says to make sure the springs are securely attached before use and to inspect them for gaps and kinks. Do not use a damaged spring." },
        { h: "Check the footbar", b: "Balanced Body's safety guide says to always check that the footbar is in a secure position and that any locking mechanism is locked." },
        { h: "Check ropes and straps", b: "Make sure the ropes are secure and even before you move, and look for wear." },
        { h: "Set, then get on", b: "Make every adjustment before you start an exercise. Merrithew's manual says not to sit on the carriage while adjusting the gearbar." },
        { h: "Stay in control", b: "Balanced Body's guide says there should never be slack in the ropes or bouncing of the springs, and the carriage should never bang against the bumpers. Slow down or change the setting if either happens." },
        { h: "Stop if something is wrong", b: "Stop if you feel pain, dizziness or anything unusual. If you are pregnant, injured or have a health condition, ask a medical professional and your instructor before practicing alone." },
      ],
    },
    {
      kind: "table",
      id: "20-minute",
      eyebrow: "Session one",
      heading: "The 20 minute reformer workout",
      intro: "Seven exercises, lying, kneeling and seated. Nothing standing on the carriage. Move slowly enough to control the return of the carriage.",
      columns: ["Exercise", "Resistance", "Amount", "Note"],
      rows: [
        ["Footwork: heels, toes, small V", "Medium to heavy", "10 of each", "Lying on your back. Even pressure through both feet"],
        ["Bridge on the footbar", "Medium to heavy", "8", "Keep the carriage still as you roll up and down"],
        ["Arms in straps, lying on your back", "Light to medium", "8 to 10", "Legs in tabletop or feet down, whichever you hold steadily"],
        ["Feet in straps: lowers and circles", "Light to medium", "8 lowers, 6 circles each way", "Keep the pelvis still; keep the circles small"],
        ["Elephant", "Medium", "8", "Standing on the carriage with hands on the footbar, heels down. Skip if this is new to you"],
        ["Kneeling knee stretches, round back", "Medium", "10", "Hands on the footbar. Move from the hips; hold the back shape"],
        ["Mermaid side stretch", "Light", "3 each side", "Seated. Slow, with the breath"],
      ],
      note: "Light, medium and heavy are relative to your machine. Use your manual's spring chart. If a setting does not let you move smoothly, change it.",
    },
    {
      kind: "table",
      id: "40-minute",
      eyebrow: "Session two",
      heading: "The 40 minute reformer workout",
      intro: "The 20 minute session with more on each side of it. One exercise uses a box.",
      columns: ["Exercise", "Resistance", "Amount", "Note"],
      rows: [
        ["Footwork: heels, toes, small V, wide", "Medium to heavy", "10 of each", "Add single leg, 8 each side, if you do it in class"],
        ["Bridge on the footbar", "Medium to heavy", "8, then 8 small presses out and in", "Hips level throughout"],
        ["The Hundred", "Light to medium", "Up to 10 breaths", "Head down and legs in tabletop is a full option"],
        ["Arms in straps, lying on your back", "Light to medium", "8 to 10 pulls, 6 circles each way", "Ribs heavy on the carriage"],
        ["Feet in straps: lowers, circles, frog", "Light to medium", "8 of each", "Control the way back up"],
        ["Pulling straps on the long box", "Light", "6 to 8", "Lying face down on the box. Skip without a secure box"],
        ["Elephant", "Medium", "8", "As in the short session"],
        ["Kneeling knee stretches, round back then flat back", "Medium", "10 of each", "Keep the shoulders over the wrists"],
        ["Side-lying leg press", "Light to medium", "8 to 10 each side", "One foot on the footbar, lying on your side"],
        ["Scooter", "Light to medium", "8 to 10 each side", "One foot on the floor, one against the shoulder rest, hands on the footbar"],
        ["Mermaid side stretch", "Light", "3 each side", "Seated"],
        ["Kneeling hip stretch on the carriage", "Light", "3 slow breaths each side", "One knee on the carriage, front foot on the floor or the platform as your manual allows"],
      ],
      note: "Balanced Body's safety guide says not to sit on the edges of the box because it will tip. Use only a box made to fit your reformer.",
    },
    {
      kind: "table",
      id: "week",
      eyebrow: "Schedule",
      heading: "A simple week",
      columns: ["Day", "Session"],
      rows: [
        ["Monday", "20 minute workout"],
        ["Tuesday", "Rest or a walk"],
        ["Wednesday", "Studio class"],
        ["Thursday", "Rest"],
        ["Friday", "40 minute workout"],
        ["Saturday", "20 minute workout or mat work"],
        ["Sunday", "Rest"],
      ],
      note: "An example, not a prescription. Change the days to suit your week and how you feel, and keep at least one studio class if you can.",
    },
    {
      kind: "cards",
      eyebrow: "Not at home",
      heading: "Which moves to keep for the studio",
      intro: "Leave these for a class or a private session, where an instructor can set you up and spot you.",
      cards: [
        { h: "Anything new", b: "If you have not done it under an instructor's eye, do not teach it to yourself from a list." },
        { h: "Standing work on the moving carriage", b: "Balanced Body's safety guide calls standing on a moving carriage complex and potentially dangerous." },
        { h: "Advanced exercises", b: "Balanced Body's guide says advanced exercises require spotting and instruction, and names the Long Back Stretch, Jackknife, Control Back and Tendon Stretch." },
        { h: "Inversions and overhead work", b: "Exercises that take the hips over the head, such as short spine and overhead, belong with a spotter." },
        { h: "Jump board, at first", b: "Learn landing and spring choice in class before jumping alone." },
        { h: "Positions the maker warns against", b: "Balanced Body's guide says standing facing the risers with hands in straps is not recommended. Check your manual for its own list." },
      ],
    },
    {
      kind: "products",
      id: "useful",
      eyebrow: "On Amazon",
      heading: "Three things that help at home",
      intro: "Prices and stock from Amazon on December 28, 2026.",
      items: [box, socks, stand],
    },
  ],
  faqs: [
    { q: "Can I do a reformer Pilates workout at home?", a: "Yes, if you have a reformer and already know the exercises from classes. Manufacturers advise that inexperienced users work under a trained professional, so learn in a studio first." },
    { q: "How long should a reformer workout at home be?", a: "Twenty minutes is enough for a focused session of six or seven exercises. Forty minutes allows a fuller session. Shorter, regular sessions are easier to keep up than occasional long ones." },
    { q: "How many times a week should I use a reformer at home?", a: "A simple pattern is two or three home sessions and one studio class, with rest days between. Adjust to how you feel." },
    { q: "What resistance should I use?", a: "This page gives light, medium or heavy for each exercise. What that means in springs or cords depends on your machine, so use the chart in its manual and choose a setting that lets you move smoothly without the springs bouncing." },
    { q: "Which reformer exercises are best left for the studio?", a: "New exercises, standing work on the moving carriage, inversions, jump board work at first, and the advanced exercises that Balanced Body says require spotting, such as the Long Back Stretch and Tendon Stretch." },
    { q: "Do I need a box for a home reformer workout?", a: "Only for long-box and short-box exercises. The 20 minute session here uses none, and the 40 minute session uses it once." },
  ],
  related: [
    { title: "Reformer Pilates at Home: Moving From Studio Classes", excerpt: "What changes, what to keep and a first month checklist.", href: "/blog/reformer-pilates-at-home-from-studio-classes", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Reformers", readTime: "11 min read" },
    { title: "Reformer Springs Explained: Studio vs Home", excerpt: "Spring colors by brand, from each maker's own pages.", href: "/blog/reformer-spring-settings-studio-vs-home", imageUrl: "/pictures/stitch-reformer-spring-detail.png", category: "Reformers", readTime: "9 min read" },
    { title: "Best Home Pilates Reformer", excerpt: "Home reformers at every budget.", href: "/blog/best-home-pilates-reformer", imageUrl: "/pictures/stitch-white-reformer-plaster.png", category: "Equipment", readTime: "11 min read" },
    { title: "Best Online Pilates Classes", excerpt: "Platforms compared, including reformer libraries.", href: "/blog/best-online-pilates-classes", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guides", readTime: "9 min read" },
  ],
  sources: [
    { label: "Balanced Body: Reformer usage safety guide", url: "https://s3.amazonaws.com/s3.pilates.com/resources/instructions/Reformer_safety_document_print_12_28_23.pdf" },
    { label: "Balanced Body: Allegro 2 instructions for use", url: "https://s3.amazonaws.com/s3.pilates.com/resources/10828_Allegro2_CE_CompleteManual_web_5_24_24.pdf" },
    { label: "Merrithew: At Home SPX Reformer owner's manual", url: "https://mobilecontent.costco.com/live/resource/img/static-ca-pdf/4000217313-EN.pdf" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our city guides to find reformer studios worldwide.",
};

export const metadata: Metadata = {
  title: `${TITLE} (Draft)`,
  description: DESCRIPTION,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
