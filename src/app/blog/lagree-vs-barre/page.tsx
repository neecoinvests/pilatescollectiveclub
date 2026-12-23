import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "lagree-vs-barre";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-round-mirror.png";
const CHECKED = "December 23, 2026";
const CHECKED_ISO = "2026-12-23";
const TITLE = "Lagree vs Barre: Differences, Difficulty and Which to Choose (2026)";
const DESCRIPTION = "Lagree vs barre compared: equipment, tempo, class format, difficulty and what each needs at home, so you can choose the class that fits how you like to train.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const vita: GuideItem = {
  id: "vita-barre-prodigy-4ft", badge: "Barre at home", name: "Vita Barre Prodigy Portable Freestanding Double Ballet Barre, 4 ft", brand: "Vita Vibe", price: "$149.95", url: amz("B00B84IPVS"),
  availability: "in-stock", soldBy: "VITA, Inc.",
  specs: ["Double bars, 1.5\" diameter", "Height adjustable from 6\" to 46\"", "No tools required to set up, per the listing", "Made in South Carolina, with a 10-year warranty on materials and workmanship, per the listing"],
  body: "A freestanding barre is the one piece of equipment a barre class is built around, and it needs no wall fixing. This 4 ft model suits one person in a small room and breaks down for storage.",
  pros: ["Two bars at different heights", "Sold by the manufacturer"], cons: ["Costs more than imported barres of the same length"],
};

const vevor: GuideItem = {
  id: "vevor-ballet-barre-6ft", badge: "Barre at home", name: "VEVOR Freestanding Portable Ballet Barre, 6 ft", brand: "VEVOR", price: "$104.90", url: amz("B0FLP7ZG97"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["Two 6 ft beechwood bars on an aluminum frame", "Height adjustable from 6.7\" to 46\" with a knob", "Supports up to 300 lb, per the listing", "Non-slip foot pads; rotating feet for storage"],
  body: "A longer barre for less money, sold by Amazon.com. Six feet gives room for wider positions or for two people, at the cost of more floor space.",
  pros: ["Longer bar for a lower price", "Sold by Amazon.com"], cons: ["Takes up more room than a 4 ft barre"],
};

const weights: GuideItem = {
  id: "cap-neoprene-dumbbells-2lb", badge: "Barre props", name: "CAP Neoprene Dumbbell Pair, 2 lb", brand: "CAP", price: "$7.64", url: amz("B0D3443GDS"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["Two 2 lb hand weights (4 lb total)", "Iron core with a 3 mm neoprene coating", "Hex heads to stop them rolling", "Weight marked on the ends"],
  body: "Barre arm sections use very light weights for many repetitions. Pure Barre lists a set of light weights among its class equipment; a 2 lb pair is a light place to start.",
  pros: ["Very low price", "Will not roll away between sets"], cons: ["You may want a 3 lb pair later"],
};

const ball: GuideItem = {
  id: "probody-pilates-ball", badge: "Barre props", name: "ProBody Pilates Ball, 9 inch", brand: "ProBody Pilates", price: "$8.95", url: amz("B010TJC4IM"),
  availability: "in-stock", soldBy: "ProBody Pilates",
  specs: ["9 inch small exercise ball", "Anti-burst PVC", "Used between the knees, behind the back or under the feet"],
  body: "The small soft ball that barre classes squeeze between the thighs or place behind the lower back for core work. Pure Barre names a ball in its standard class equipment.",
  pros: ["Costs very little", "Packs flat when deflated"], cons: ["Needs inflating"],
};

const bala: GuideItem = {
  id: "bala-bangles-1-lb", badge: "Barre props", name: "Bala Bangles Wrist and Ankle Weights, 1 lb", brand: "Bala", price: "$55.00", url: amz("B0BQCJRL6Q"),
  availability: "in-stock", soldBy: "Bala Bangles",
  specs: ["Pair of 1 lb wearable weights", "Steel core wrapped in silicone", "Adjustable elastic with hook-and-loop closure", "Worn on wrists or ankles"],
  body: "Wearable weights add a small load to leg lifts and arm work while leaving your hands free for the barre. An optional extra, not something a studio class requires.",
  pros: ["Hands stay free", "Wrist or ankle"], cons: ["A light load for the price"],
};

const micro: GuideItem = {
  id: "lagree-micro", badge: "Lagree at home", name: "The Micro by Lagree Fitness", brand: "Lagree Fitness", price: "$990.00", url: amz("B0BBT7YV93"),
  availability: "low-stock", soldBy: "Lagree Fitness",
  specs: ["72\" long × 20\" wide × 6\" high, 60 lb", "Comes with 4 springs: red (heavy), gray (medium), black (light), white (extra light)", "Fits users as tall as 6'8\", per the listing", "Stores under a bed or against a wall, per the listing"],
  body: "Lagree is a machine-based method, so practicing it at home means buying a machine. The Micro is Lagree Fitness' own compact model for home use. It is smaller and simpler than the Megaformer in studios, so think of it as home practice rather than a studio class.",
  pros: ["Made by Lagree Fitness", "Stores flat"], cons: ["A far bigger outlay than barre equipment", "No instructor to correct your form"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Lagree vs Barre",
  eyebrow: "Lagree",
  eyebrowAccent: "Compared",
  h1: "Lagree vs Barre",
  h1Accent: "Differences, Difficulty and Which to Choose (2026)",
  readTime: "10 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A bright studio with a round mirror on the wall",
  heroCaption: "Machine and springs · Barre and bodyweight",
  intro: [
    "Lagree and barre are both low-impact classes that work muscles until they shake, but they get there differently. Lagree uses a spring-loaded machine and very slow repetitions under resistance. Barre uses a ballet barre, your body weight and light props, with small, fast, repeated movements set to music.",
    "Choose Lagree if you want heavier resistance and a strength-training feel without jumping. Choose barre if you want a lighter-load, music-led class that is easier to start and far cheaper to repeat at home. The rest of this page explains why, and where the two overlap.",
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "At a glance",
      heading: "Lagree vs barre: the main differences",
      columns: ["", "Lagree", "Barre"],
      rows: [
        ["Roots", "Bodybuilding and resistance-training techniques, combined with low-impact movement", "Ballet-inspired; Pure Barre describes classes inspired by yoga, Pilates and ballet"],
        ["Main equipment", "The Megaformer, Lagree's spring-loaded machine with a moving carriage", "A ballet barre, a mat and light props: light weights, a ball and a tube"],
        ["Resistance", "Adjustable springs, plus body weight", "Body weight, with very light added load"],
        ["Tempo", "Very slow: instructors typically start at 4 counts out and 4 counts in", "Small, repeated movements driven by the music"],
        ["Class length", "Varies by studio; Lagree Fitness says the method works in as little as 20 minutes a session", "Up to 50 minutes at Pure Barre; its intro class is 30 minutes"],
        ["Footwear", "Grip socks at many studios; check yours", "Grip socks; Pure Barre requires them"],
        ["Practising at home", "Needs a machine", "Needs a barre or a sturdy chair, a mat and light props"],
      ],
      note: "Lagree details from Lagree Fitness. Barre details from Pure Barre, a barre studio chain; other barre studios vary. Both describe their classes as low-impact and high-intensity.",
    },
    {
      kind: "prose",
      eyebrow: "The method",
      heading: "What a Lagree class is",
      paragraphs: [
        "Lagree is a workout method created by Sebastien Lagree and taught in licensed studios on the company's own machines. Lagree Fitness describes it as high-intensity and low-impact, focused on core, strength and endurance, and built on bodybuilding principles rather than on Pilates.",
        "The defining feature is tempo. According to Lagree Fitness, an instructor typically starts at a count of four to push the carriage out and four to bring it back, which makes one repetition last 16 to 20 seconds. The springs keep the muscles under tension the whole time, transitions between exercises are kept short, and muscular fatigue is the goal of each block.",
        "The machine matters. A Megaformer may look like a Pilates reformer because both have springs, platforms and a moving carriage, but Lagree Fitness is clear that it is proprietary equipment engineered for its own method.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "The method",
      heading: "What a barre class is",
      paragraphs: [
        "Barre is a group class that uses a ballet barre for balance and support while you work through small, controlled movements. Pure Barre describes its classes as low-impact, small movements, set to music, that target every major muscle group in 50 minutes or less.",
        "There is no machine. Pure Barre lists the equipment for a class as a set of light weights, a ball and a tube, with a mat brought out partway through. Movements are small and repeated many times, which is why muscles shake even though the load is light.",
        "Unlike Lagree, barre is not one licensed method. Each chain and independent studio has its own format, so a class at one barre studio can feel quite different from a class at another.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Where they overlap",
      heading: "What Lagree and barre have in common",
      cards: [
        { h: "Low impact", b: "Neither involves jumping or running. Both brands describe their classes as low-impact and high-intensity." },
        { h: "The shake", b: "Both aim to bring a muscle group to fatigue. Pure Barre tells clients that shaking means the muscle is reaching that point." },
        { h: "Group classes in grip socks", b: "Both are instructor-led group classes done without shoes. Pure Barre requires grip socks, and many Lagree studios ask for them." },
        { h: "Full-body sessions", b: "Pure Barre says its classes target every major muscle group. Lagree Fitness describes exercises that work many muscles at once, with a focus on core, strength and endurance." },
      ],
    },
    {
      kind: "prose",
      eyebrow: "Difficulty",
      heading: "Is Lagree harder than barre?",
      paragraphs: [
        "We found no study that compares the two, so there is no measured answer. What can be said is that they are hard in different ways.",
        "Lagree is harder in the strength-training sense. The springs add real resistance, the tempo is very slow, and there is little rest between exercises. One Lagree studio tells new clients to expect soreness for up to three days after a first class.",
        "Barre is hard through repetition. The load is light, but you hold a position and repeat a small movement until the muscle burns. It is also easier to scale down, because you can come out of a position, hold the barre and rejoin, with no springs or carriage to manage.",
        "For a complete beginner, barre is usually the gentler first class because there is no machine to learn. If you want the feeling of lifting heavier with less strain on the joints, Lagree is the closer fit.",
      ],
    },
    {
      kind: "table",
      eyebrow: "Choose by goal",
      heading: "Which one fits what you want",
      columns: ["If you want", "Better fit", "Why"],
      rows: [
        ["More resistance and a strength focus", "Lagree", "Adjustable springs and slow repetitions under constant tension"],
        ["An easier first class", "Barre", "No machine to learn; positions are simple to modify"],
        ["A workout you can repeat at home cheaply", "Barre", "A barre and light props cost a fraction of a machine"],
        ["A short, intense session", "Lagree", "The method is designed around working to fatigue quickly"],
        ["Music-led, dance-flavoured classes", "Barre", "Classes are choreographed to the music"],
        ["Both", "Mix them", "Use barre as a lighter day between Lagree classes"],
      ],
      note: "Neither method can promise a particular change in weight or body shape. Results depend on consistency, nutrition, sleep and your starting point.",
    },
    {
      kind: "prose",
      eyebrow: "Cost and access",
      heading: "Price and how easy each is to start",
      paragraphs: [
        "Lagree needs a machine for every person in class, which is part of what you pay for. On two studio price lists we read in December 2026, a single Lagree class was $33 to $37 and a first class was $10 to $19. Our Lagree cost guide has the full breakdown.",
        "Barre prices vary by studio and we have not surveyed them. Pure Barre advertises a free intro class for newcomers, which makes a first try low-risk.",
        "The gap is widest at home. A freestanding barre, a pair of light weights and a ball come to well under $200 at the prices below. Practising Lagree at home means buying a machine, and Lagree Fitness' smallest model costs $990.",
      ],
    },
    {
      kind: "products",
      id: "barre-at-home",
      eyebrow: "Barre at home",
      heading: "What you need to practice barre at home",
      intro: "A barre plus the light props a studio hands out. Live Amazon prices and stock, checked through Amazon's product API on December 23, 2026. Descriptions come from each listing; we have not tested these products.",
      items: [vita, vevor, weights, ball, bala],
    },
    {
      kind: "products",
      id: "lagree-at-home",
      eyebrow: "Lagree at home",
      heading: "What you need to practice Lagree at home",
      intro: "There is no low-cost substitute for the machine. Sliders, bands and reformers from other brands can be used for slow resistance training, but they are not Lagree equipment and do not give the same workout.",
      items: [micro],
    },
    {
      kind: "callout",
      eyebrow: "Good to know",
      heading: "About the names",
      body: [
        "Lagree and Megaformer are trademarks of Lagree Fitness, and Pure Barre is a trademark of its owner. Pilates Collective Club is an independent site and is not affiliated with or endorsed by either company. None of the Amazon products on this page is endorsed by them, apart from the Micro, which is made and sold by Lagree Fitness.",
        "This is general fitness information, not medical advice. Check with a doctor before starting a new class if you are pregnant, injured or managing a health condition.",
      ],
    },
  ],
  faqs: [
    { q: "What is the difference between Lagree and barre?", a: "Lagree is done on a spring-loaded machine, the Megaformer, with very slow repetitions under resistance. Barre is done at a ballet barre with body weight and light props, using small repeated movements set to music. Both are low-impact." },
    { q: "Is Lagree harder than barre?", a: "No study compares them. Lagree adds spring resistance and a very slow tempo, so it feels closer to strength training. Barre uses light loads and high repetition. Most beginners find barre easier to start because there is no machine to learn." },
    { q: "Is Lagree a type of barre or Pilates?", a: "No. Lagree Fitness describes it as a separate method built on bodybuilding and resistance-training techniques, taught on its own machines." },
    { q: "Can I do Lagree and barre in the same week?", a: "Yes. They load the same areas in different ways, so many people use barre as a lighter session between Lagree classes. Leave a rest day if your legs are still sore." },
    { q: "Do I need grip socks for both?", a: "Pure Barre requires grip socks, and many Lagree studios ask for them on the machine. Check your studio's rules before a first class." },
    { q: "Which is cheaper to do at home, Lagree or barre?", a: "Barre. A freestanding barre and light props cost under $200 at current Amazon prices. Lagree needs a machine; the Micro, Lagree Fitness' smallest model, is $990." },
  ],
  related: [
    { title: "Lagree vs Pilates", excerpt: "How the two methods and machines differ.", href: "/blog/lagree-vs-pilates", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Lagree", readTime: "10 min read" },
    { title: "Lagree vs Solidcore", excerpt: "Two machine-based workouts compared.", href: "/blog/lagree-vs-solidcore", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Lagree", readTime: "10 min read" },
    { title: "Pilates vs Barre", excerpt: "Which low-impact class suits you.", href: "/blog/pilates-vs-barre", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guides", readTime: "9 min read" },
    { title: "How Much Does Lagree Cost?", excerpt: "Class, membership and home machine prices.", href: "/blog/how-much-does-lagree-cost", imageUrl: "/pictures/stitch-studio-reception.png", category: "Lagree", readTime: "9 min read" },
    { title: "How Often Should You Do Lagree?", excerpt: "A weekly schedule by level.", href: "/blog/how-often-should-you-do-lagree", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Lagree", readTime: "9 min read" },
    { title: "Lagree for Beginners", excerpt: "What to expect in a first class.", href: "/blog/lagree-for-beginners", imageUrl: "/pictures/stitch-hands-on-carriage.png", category: "Lagree", readTime: "9 min read" },
  ],
  sources: [
    { label: "Lagree Fitness: what is Lagree Fitness (the method, tempo and machines)", url: "https://www.lagreefitness.com/what-is-lagree-fitness" },
    { label: "Lagree Fitness: Lagree vs Pilates (bodybuilding roots; the Megaformer is not a reformer)", url: "https://www.lagreefitness.com/lagree-vs-pilates" },
    { label: "Pure Barre: class formats and the Pure Barre technique", url: "https://www.purebarre.com/" },
    { label: "Pure Barre: new to barre FAQ (equipment, grip socks, why muscles shake)", url: "https://www.purebarre.com/faq" },
    { label: "Resistance (Chicago): Lagree FAQ, soreness after a first class", url: "https://www.resistancechicago.com/blog/lagree-faq-results" },
    { label: "Lagree Shop: The Micro", url: "https://www.lagreeshop.com/product/micro" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our city guides to compare Lagree and boutique Pilates studios.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["lagree vs barre", "lagree or barre", "is lagree harder than barre", "difference between lagree and barre", "lagree vs pure barre", "barre vs megaformer", "lagree vs barre for beginners"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A bright studio with a round mirror on the wall" }] },
  twitter: { card: "summary_large_image", title: "Lagree vs Barre", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
