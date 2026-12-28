import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "reformer-spring-settings-studio-vs-home";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-reformer-spring-detail.png";
const CHECKED = "December 28, 2026";
const CHECKED_ISO = "2026-12-28";
const TITLE = "Reformer Springs Explained: Spring Colors and Settings, Studio vs Home";
const DESCRIPTION = "Reformer spring colors by brand, from each maker's own pages: why red on one reformer is not red on another, springs vs cords, and why lighter can be harder.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const metro: GuideItem = {
  id: "balanced-body-metro-iq", badge: "Color-coded springs", name: "Balanced Body Metro IQ Reformer", brand: "Balanced Body", price: "$2,524.00", url: amz("B09HNCMTZL"),
  availability: "back-order", soldBy: "Balanced Body Inc.",
  specs: ["5 Balanced Body Signature Springs: 3 red, 1 blue, 1 yellow, per Balanced Body", "Telescoping frame: 96 in long in use, about 62 in stored", "85 lb; 4-position footbar", "Balanced Body states it is designed for home use and not warranted for commercial settings"],
  body: "This is the same spring set Balanced Body fits to the Allegro 2: three medium, one light and one very light. If your studio uses Balanced Body machines with that set, the colors you know carry over.",
  pros: ["Same colors and levels as other Balanced Body reformers", "Stores under a bed, per the listing"], cons: ["Amazon showed a later ship date, not immediate stock, when we checked", "No green (heavy) spring in the standard set"],
};

const spx: GuideItem = {
  id: "merrithew-at-home-spx", badge: "Percentage springs", name: "Merrithew At Home SPX Reformer Package", brand: "Merrithew", price: "$3,349.00", url: amz("B004FGT0TM"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["5 springs: four 100% and one 50%, per the listing", "96.5 in long × 26 in wide, 115 lb, per the listing", "Package includes a reformer box, roll-up pole, padded platform extender and double-loop straps", "Merrithew's manual gives a 250 lb weight limit for the At Home SPX"],
  body: "Merrithew labels springs by percentage, not by color name, and marks them with a colored ball. The home package swaps the studio set's 25% spring for a fourth 100% spring, so the lightest setting at home is heavier than the lightest setting on a studio SPX Max.",
  pros: ["Uses Merrithew's own spring system", "Sold by Amazon.com"], cons: ["No 25% spring in the home set", "A different labeling system to learn if you come from a color-named brand"],
};

const aero: GuideItem = {
  id: "aeropilates-287", badge: "Elastic cords", name: "Stamina AeroPilates 287 Reformer", brand: "AeroPilates", price: "$349.99", wasPrice: "$369.99", wasLabel: "List", url: amz("B01FMODVAE"),
  availability: "low-stock", soldBy: "Spreetail",
  specs: ["3 elastic bungee cords, per the listing", "85.25 in long × 17.5 in wide, 56 lb", "Foldable frame with wheels", "Padded foot bar and 3-position headrest"],
  body: "An example of the other resistance system. This machine uses elastic cords where a studio reformer uses steel springs, so nothing in a studio spring chart maps onto it. You change the load by the number of cords attached.",
  pros: ["The lowest price of the four", "Folds for storage"], cons: ["Cords, so studio spring settings do not translate", "Narrower carriage than studio reformers"],
};

const micro: GuideItem = {
  id: "lagree-micro", badge: "Lagree springs", name: "The Micro by Lagree Fitness", brand: "Lagree Fitness", price: "$990.00", url: amz("B0BBT7YV93"),
  availability: "low-stock", soldBy: "Lagree Fitness",
  specs: ["4 springs: red (heavy), gray (medium), black (light), white (extra light), per the listing", "72 in long × 20 in wide × 6 in high, 60 lb, per the listing", "Fits users as tall as 6 ft 8 in, per the listing", "Stores under a bed or against a wall, per the listing"],
  body: "Lagree uses its own colors, and they do not match any Pilates brand. They also shift between Lagree's own machines: gray is the medium spring on the Micro and the heavy spring on the studio Mega Pro, according to Lagree Fitness.",
  pros: ["Made by Lagree Fitness", "Four clearly labeled levels"], cons: ["A Lagree machine, not a Pilates reformer", "Half the spring count of a new studio Mega Pro"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Reformer Springs Explained",
  eyebrow: "Reformers",
  eyebrowAccent: "Explained",
  h1: "Reformer Springs Explained",
  h1Accent: "Spring Colors and Settings, Studio vs Home",
  readTime: "9 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Close view of the springs under a Pilates reformer carriage",
  heroCaption: "Same color, different spring",
  intro: [
    "Reformer spring colors are set by each manufacturer, and no two major brands use the same code. A yellow spring is the lightest on a Balanced Body reformer and the medium on a Peak Pilates one. A green spring is the heaviest at Balanced Body and the lightest at Peak. So the setting your instructor calls out in class only means something on that studio's machines.",
    "This page lists what each maker publishes about its own springs, with links to the source. We left out any brand whose own pages do not tie a color to a level. We do not give settings for individual exercises: follow your machine's manual and your instructor.",
  ],
  blocks: [
    {
      kind: "table",
      id: "spring-color-chart",
      eyebrow: "The chart",
      heading: "Reformer spring colors by brand",
      intro: "Colors are listed from lightest to heaviest, in the words each manufacturer uses.",
      columns: ["Brand", "Lightest to heaviest", "Published figures", "Standard set"],
      rows: [
        ["Balanced Body", "Yellow (very light), blue (light), red (medium), green (heavy)", "None published", "Allegro 2 and Metro IQ: 3 red, 1 blue, 1 yellow. Studio Reformer and Rialto: 3 red, 1 blue, 1 green"],
        ["Merrithew (STOTT PILATES)", "White ball (25%), blue ball (50%), red ball (100%), black ball (125%)", "100% spring: 6.0 to 7.5 lb initial tension, then 1.25 lb per inch. 50% spring: 3.0 to 4.0 lb, then 0.625 lb per inch", "Professional reformers: three 100%, one 50%, one 25%. At Home SPX: four 100%, one 50%"],
        ["Align-Pilates", "Yellow (extra light), blue (light), red (medium), green (strong)", "Yellow 1 to 7 kg, blue 3 to 15 kg, red 4 to 20 kg, green 5 to 30 kg, over 5 to 90 cm of extension", "Commercial reformers: 1 strong, 2 medium, 2 light. Home reformers: 2 strong, 1 medium, 1 light"],
        ["Peak Pilates", "Green (extra light), blue (light), yellow (standard), red (heavy)", "None per spring", "fit Reformer: 1 red, 2 yellow, 2 blue"],
        ["Gratz", "No color code: every reformer spring is the same strength", "One spring extended 12 inches gives about 20 lb of force", "Four identical springs"],
        ["Lagree Fitness", "White (super light), black (light), gray (medium on home machines), red (heavy on home machines)", "Micro: white 1 to 6 lb, black 2.5 to 12.5 lb, gray 7.5 to 37.5 lb, red 10 to 70 lb", "Micro: 1 of each color. New Mega Pro: 1 white, 5 black, 2 gray"],
        ["Stamina AeroPilates", "Elastic cords, not springs. Reformer 4420: yellow (light), black (regular), red (extra resistance)", "None published", "Reformer 4420: 2 black, 1 red, 1 yellow"],
      ],
      note: "Each row comes from that manufacturer's own product page, manual or spring chart, read on December 28, 2026 and linked under Sources. BASI Systems and Elina Pilates are left out: BASI's pages list spring colors without tying them to a level, and Elina's pages disagree with each other on green and yellow. Makers change spring sets, so check the page for your own model.",
    },
    {
      kind: "prose",
      eyebrow: "Why it matters",
      heading: "Why the same color is not the same resistance",
      paragraphs: [
        "There is no industry standard. Each maker chose its own colors, and the chart shows where they collide. Yellow means very light at Balanced Body and extra light at Align-Pilates, but standard at Peak Pilates. Green is heavy at Balanced Body, strong at Align-Pilates and extra light at Peak.",
        "Even a shared word hides a difference. Balanced Body and Align-Pilates both call red medium, but only Align publishes a range for it, so there is no way to confirm from the makers' pages that the two reds pull the same. Peak Pilates makes the point about its own range: a blue spring on its classical reformer does not equal a blue spring on its MVe reformer.",
        "Lagree shows the same thing inside one brand. On the Micro, gray is the medium spring at 7.5 to 37.5 lb. On the studio Mega Pro, Lagree Fitness lists gray as heavy at 4 to 80 lb.",
        "Merrithew avoids color names and labels springs as a percentage of its full-tension spring. That makes its system easy to read on a Merrithew machine and impossible to convert to another brand without that brand's own figures.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "How springs behave",
      heading: "A spring gets heavier as it stretches",
      paragraphs: [
        "A spring does not give one fixed load. Merrithew's chart puts numbers on this: a 100% spring starts at 6.0 to 7.5 lb of tension and adds 1.25 lb for every inch it is stretched. Merrithew's own worked example is 6.0 lb plus 1.25 times 12, which is 21 lb at 12 inches of travel.",
        "That is why the same spring feels light at the start of a leg press and heavy at full extension, and why a taller person, who pushes the carriage further, works against more resistance on the same setting. It is also why a spring setting from a studio machine with a long carriage travel may feel different on a shorter home machine.",
        "Where the springs attach changes things too. On reformers with an adjustable spring bar or gear bar, moving the bar changes how far the springs are stretched before you start. Your manual explains the positions on your machine.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Springs vs cords",
      heading: "Springs compared with elastic cords",
      paragraphs: [
        "Studio reformers use steel springs. Many lower-priced home reformers use elastic cords instead. Stamina's AeroPilates machines are the best-known example: its Reformer 4420 has four cords, two regular, one extra resistance and one light.",
        "The practical difference for someone moving from studio to home is that nothing translates. Stamina describes its cords by level name and publishes no tension figures that we could find, so there is no basis for saying how many cords equal a red spring. On a cord machine you start from the lightest setting and work up by feel, in line with its manual.",
        "Cords and springs are also maintained differently. Balanced Body and Merrithew both tell owners to replace all springs every two years. For cords, follow the replacement advice in the machine's manual.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "The counterintuitive part",
      heading: "Why a lighter spring can make a move harder",
      paragraphs: [
        "On a reformer the springs do two jobs. In some exercises they are the load you push or pull against. In others they hold the carriage steady so that you can balance on it. Take springs away in the second kind of exercise and your body has to do the stabilizing.",
        "The manufacturers say this themselves. Balanced Body's Allegro 2 manual states that adding spring resistance makes some exercises easier and others more difficult. Peak Pilates writes that sometimes the less resistance there is in the springs against the carriage, the more difficult the exercise is to perform. Gratz says reducing spring resistance can make an exercise more demanding because the body must supply more of the control.",
        "This is the main reason not to copy a setting from memory onto a different machine. If a plank or a kneeling exercise felt manageable on a studio reformer with one spring, the same count on a home machine with lighter springs or cords may leave the carriage far less stable.",
      ],
    },
    {
      kind: "steps",
      eyebrow: "At home",
      heading: "How to set springs on a different machine",
      intro: "A cautious routine for the first sessions on a home reformer or a new studio's machines.",
      steps: [
        { h: "Read the spring page of your manual", b: "It lists which color or percentage is which on your model, and how the spring bar positions work. That is the only chart that applies to your machine." },
        { h: "Think in light, medium and heavy", b: "Translate what you did in class into a level, not a color. Then find the springs your manual gives for that level." },
        { h: "Start lighter where the springs are the load", b: "For pushing and pulling work, begin below what you expect and add resistance once the movement is smooth." },
        { h: "Start heavier where the springs are the support", b: "For exercises where you balance on the carriage, more spring means a steadier carriage. Reduce only when you can control it." },
        { h: "Keep the carriage quiet", b: "Balanced Body's safety guide says there should never be slack in the ropes or bouncing of the springs, and the carriage should never bang against the bumpers. If it does, the setting or the pace is wrong." },
        { h: "Ask an instructor when unsure", b: "Balanced Body's manual says to consult a certified Pilates instructor if you are unsure of the proper spring resistance. One private session on your own machine settles most questions." },
      ],
    },
    {
      kind: "products",
      id: "examples",
      eyebrow: "On Amazon",
      heading: "Four home machines, four spring systems",
      intro: "Examples of each system, with prices and stock from Amazon on December 28, 2026. This is not a ranking.",
      items: [metro, spx, aero, micro],
    },
    {
      kind: "callout",
      eyebrow: "Looking after them",
      heading: "Springs wear out",
      body: [
        "Balanced Body's Allegro 2 manual says to inspect springs for gaps and kinks weekly or monthly depending on use, and to replace all springs at least every two years. Merrithew's At Home SPX manual says to inspect springs weekly and replace them every two years.",
        "Our guide to reformer maintenance and spring replacement covers how to check and change them.",
      ],
    },
  ],
  faqs: [
    { q: "What do the spring colors on a reformer mean?", a: "They mark resistance levels, but each manufacturer uses its own code. On Balanced Body reformers, yellow is very light, blue is light, red is medium and green is heavy. On Peak Pilates reformers, green is extra light, blue is light, yellow is standard and red is heavy. Check the manual for your own machine." },
    { q: "Are reformer spring colors universal?", a: "No. There is no shared standard. Yellow is the lightest spring at Balanced Body and Align-Pilates but the medium spring at Peak Pilates, and Merrithew labels springs by percentage instead of by color name." },
    { q: "How heavy is a red spring?", a: "It depends on the brand. Merrithew publishes 6.0 to 7.5 lb of initial tension plus 1.25 lb per inch for its red-ball 100% spring. Align-Pilates publishes 4 to 20 kg for its red medium spring over 5 to 90 cm of extension. Balanced Body calls red medium and publishes no figure." },
    { q: "What springs come on a home reformer?", a: "It varies by model. Balanced Body lists 3 red, 1 blue and 1 yellow for the Metro IQ. Merrithew's At Home SPX comes with four 100% springs and one 50% spring. Align-Pilates lists 2 strong, 1 medium and 1 light for its home reformers." },
    { q: "Can I use my studio spring settings on a home reformer?", a: "Only as a starting idea, and only if the home machine is the same brand with the same spring set. On another brand, or on a machine with elastic cords, the colors and counts do not carry over. Work in light, medium and heavy, and follow your machine's manual." },
    { q: "Why does an exercise feel harder on a lighter spring?", a: "Because in many exercises the springs support you. Balanced Body's Allegro 2 manual says adding spring resistance makes some exercises easier and others more difficult. With less spring, the carriage moves more freely and you have to control it yourself." },
    { q: "How often should reformer springs be replaced?", a: "Balanced Body and Merrithew both say every two years. Balanced Body's safety guide gives one year for springs used in group fitness classes." },
  ],
  related: [
    { title: "Reformer Maintenance and Spring Replacement", excerpt: "How to inspect, clean and replace springs, ropes and wheels.", href: "/blog/pilates-reformer-maintenance-and-spring-replacement", imageUrl: "/pictures/stitch-reformer-loops-hooks.png", category: "Reformers", readTime: "10 min read" },
    { title: "Reformer Pilates at Home: Moving From Studio Classes", excerpt: "What changes when you leave the studio machine for your own.", href: "/blog/reformer-pilates-at-home-from-studio-classes", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Reformers", readTime: "11 min read" },
    { title: "Commercial vs Home Pilates Reformer", excerpt: "Frame, weight rating, warranty and duty cycle compared.", href: "/blog/commercial-vs-home-pilates-reformer", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Reformers", readTime: "13 min read" },
    { title: "Best Home Pilates Reformer", excerpt: "Home reformers at every budget.", href: "/blog/best-home-pilates-reformer", imageUrl: "/pictures/stitch-white-reformer-plaster.png", category: "Equipment", readTime: "11 min read" },
    { title: "Best Pilates Reformer Brands", excerpt: "Who makes what, and how the brands differ.", href: "/blog/best-pilates-reformer-brands", imageUrl: "/pictures/stitch-reformers-aerial-row.png", category: "Reformers", readTime: "12 min read" },
    { title: "Lagree Micro Review", excerpt: "Specs and real cost of Lagree's home machine.", href: "/blog/lagree-micro-review", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Lagree", readTime: "12 min read" },
  ],
  sources: [
    { label: "Balanced Body: Signature Springs (colors, levels and standard sets)", url: "https://www.pilates.com/products/pilates-reformer-signature-springs/" },
    { label: "Balanced Body: Metro IQ Reformer", url: "https://www.pilates.com/products/metro-iq-pilates-reformer" },
    { label: "Balanced Body: Allegro 2 instructions for use", url: "https://s3.amazonaws.com/s3.pilates.com/resources/10828_Allegro2_CE_CompleteManual_web_5_24_24.pdf" },
    { label: "Balanced Body: Reformer usage safety guide", url: "https://s3.amazonaws.com/s3.pilates.com/resources/instructions/Reformer_safety_document_print_12_28_23.pdf" },
    { label: "Merrithew: spring resistance chart", url: "https://www.merrithew.com/docs/default-source/distributors---customer-service/spring-resistance-chart.pdf" },
    { label: "Merrithew: reformer manual (spring ball colors)", url: "https://www.merrithew.com/docs/distributors---customer-service/reformer.pdf" },
    { label: "Align-Pilates: spring information", url: "https://align-pilates.com/resources/spring-information/" },
    { label: "Peak Pilates: reformer spring resistance, the basics", url: "https://www.peakpilates.com/blogs/theteaser/reformer-spring-resistance-the-basics" },
    { label: "Peak Pilates: fit Reformer", url: "https://www.peakpilates.com/products/fit-reformer" },
    { label: "Gratz: understanding Gratz springs", url: "https://www.gratzpilates.com/blogs/pilates-resources/understanding-gratz-springs-resistance-support" },
    { label: "Lagree Fitness: master spring comparison", url: "https://www.lagreefitness.com/brochures/master-spring-comparison.pdf" },
    { label: "Lagree Fitness: spring changes", url: "https://www.lagreefitness.com/spring-changes" },
    { label: "Stamina: AeroPilates Reformer 4420", url: "https://staminaproducts.com/products/aeropilates-reformer-4420" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our city guides to find reformer studios worldwide.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["reformer springs", "pilates reformer spring settings", "reformer spring colors", "pilates reformer spring colors", "balanced body spring colors", "merrithew spring colors", "reformer springs vs cords"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Close view of the springs under a Pilates reformer carriage" }] },
  twitter: { card: "summary_large_image", title: "Reformer Springs Explained", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
