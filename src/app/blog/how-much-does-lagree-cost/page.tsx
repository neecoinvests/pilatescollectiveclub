import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "how-much-does-lagree-cost";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-reception.png";
const CHECKED = "December 23, 2026";
const CHECKED_ISO = "2026-12-23";
const TITLE = "How Much Does Lagree Cost? Classes, Memberships and Home (2026)";
const DESCRIPTION = "What Lagree costs in 2026: drop-in, class pack and membership prices from two studio menus, the yearly bill by classes per week, and the cost of a home machine.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const micro: GuideItem = {
  id: "lagree-micro", badge: "Home machine", name: "The Micro by Lagree Fitness", brand: "Lagree Fitness", price: "$990.00", url: amz("B0BBT7YV93"),
  availability: "low-stock", soldBy: "Lagree Fitness",
  specs: ["72\" long × 20\" wide × 6\" high, 60 lb", "Comes with 4 springs: red (heavy), gray (medium), black (light), white (extra light)", "Fits users as tall as 6'8\", per the listing", "Stores under a bed, against a wall or on a bike rack, per the listing"],
  body: "Lagree Fitness' own compact machine for home use, and the lowest-priced way to buy Lagree equipment. It is smaller and simpler than the Megaformer used in studios, so treat it as home practice rather than a copy of a studio class.",
  pros: ["Made by Lagree Fitness", "Same $990 price on Amazon and on the Lagree Shop when we checked"], cons: ["No instructor to correct your form", "Smaller than a studio machine"],
};

const platform: GuideItem = {
  id: "lagree-micro-rear-platform", badge: "Micro add-on", name: "Lagree Fitness Micro Rear Platform", brand: "Lagree Fitness", price: "$290.00", url: amz("B0BKN2LSWD"),
  availability: "in-stock", soldBy: "Lagree Fitness",
  specs: ["Adds a rear platform for moves such as express lunge, super crunch and giant wheelbarrow", "10.5\" L × 8.5\" W × 6\" H", "Makes the Micro 81.5\" L × 20\" W × 6\" H"],
  body: "The base Micro has a front platform only. This add-on gives you a second platform at the back, which the listing says opens up more exercises. Budget for it if you want lunges facing both ways.",
  pros: ["More exercise options, per the listing"], cons: ["Adds 9.5 inches to the machine's length"],
};

const handles: GuideItem = {
  id: "lagree-micro-handlebars", badge: "Micro add-on", name: "Lagree Fitness Micro Handlebars (Pair)", brand: "Lagree Fitness", price: "$190.00", url: amz("B0BKMP89SH"),
  availability: "low-stock", soldBy: "Lagree Fitness",
  specs: ["Sold as a pair", "Fit the front or back of the Micro; rear use needs the rear platform", "Pull-pin fitting, no tools required", "Used for moves such as catfish, twister, spoon and runner's lunge, per the listing"],
  body: "Handlebars add stability and wrist support, according to the listing. One pair covers one end of the machine; handles at both ends means buying two pairs.",
  pros: ["Fits in seconds, per the listing"], cons: ["Two pairs needed for front and rear"],
};

const socks: GuideItem = {
  id: "tavi-stacy-slouch-socks", badge: "Class extra", name: "TAVI Stacy Slouch Grip Socks (2-Pack)", brand: "TAVI", price: "$40.00", url: amz("B0GFPGMWWS"),
  availability: "in-stock", soldBy: "The Active Footwear Store",
  specs: ["Two pairs", "Patented triangle grip pattern", "Certified organic cotton knit"],
  body: "Many studios ask for grip socks on the machine, so check your studio's rules before a first class. Bringing your own pair means one less thing to buy at the front desk.",
  pros: ["Two pairs, so one can be in the wash"], cons: ["Pricier than basic grip socks"],
};

const bottle: GuideItem = {
  id: "owala-freesip-24-oz", badge: "Class extra", name: "Owala FreeSip Stainless Steel Water Bottle, 24 oz", brand: "Owala", price: "$29.99", url: amz("B0BZYCJK89"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["Sip through the built-in straw or tilt to swig", "Leakproof when the carry loop is locked", "Triple-wall insulation keeps drinks cold up to 24 hours", "Slim base fits most cup holders"],
  body: "A one-off cost that replaces buying water at the studio. The locking lid matters when the bottle rides in a bag next to your phone.",
  pros: ["Leakproof when locked"], cons: ["Not intended for hot liquids"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "How Much Does Lagree Cost?",
  eyebrow: "Lagree",
  eyebrowAccent: "Cost",
  h1: "How Much Does Lagree Cost?",
  h1Accent: "Classes, Memberships and Home (2026)",
  readTime: "9 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "The reception desk of a boutique fitness studio",
  heroCaption: "Drop-ins · Packs · Memberships · Home",
  intro: [
    "A single Lagree class cost $33 to $37 on the two studio price lists we read for this article, and regular members paid about $15 to $25 a class. A first class is far cheaper: $10 at one studio and $19 at the other.",
    "Lagree studios are licensed businesses that set their own prices, so there is no single price list. Below are two real menus, what they add up to over a year at one, two and three classes a week, and what it costs to buy a Lagree machine for home instead.",
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "Real menus",
      heading: "Lagree class prices at two studios",
      intro: "Prices are taken from each studio's public pricing page on December 23, 2026. They are examples, not a national average: big-city studios can charge more, and your local studio will have its own menu.",
      columns: ["", "Resistance (Chicago)", "Lagree MT (Missoula)"],
      rows: [
        ["First class (new clients)", "$19", "$10"],
        ["Intro offer", "4 classes in a month for $69", "2 weeks unlimited for $99"],
        ["Single class", "$37", "$33"],
        ["10-class pack", "$330 ($33 a class)", "$259 ($25.90 a class)"],
        ["20-class pack", "$499 ($24.95 a class)", "$449 ($22.45 a class)"],
        ["8 classes a month", "$180 ($22.50 a class)", "$159 ($19.88 a class)"],
        ["12 classes a month", "$225 ($18.75 a class)", "$179 ($14.92 a class)"],
        ["Unlimited", "$275 a month", "$199 a month"],
      ],
      note: "Resistance also sells a 4-class membership at $99 a month. Lagree MT's memberships carry a minimum 3-month commitment and need 30 days' written notice to cancel.",
    },
    {
      kind: "prose",
      eyebrow: "How the pricing works",
      heading: "The more you commit, the less each class costs",
      paragraphs: [
        "Both menus follow the same logic. The drop-in is the most expensive way to take a class. Packs lower the per-class price in exchange for paying up front, and they expire: Resistance's 5 and 10 packs last 6 months, and Lagree MT's 10 pack lasts 3 months. Memberships are the cheapest per class but bill every month whether you go or not.",
        "The intro offer is the lowest per-class price either studio sells, and you can only use it once. If you are new, take it before buying anything else. It is also the cheapest way to find out whether you like the workout before you commit to a pack.",
        "Read the small print before you sign up. Lagree MT charges $20 for a late cancellation and $25 for a no-show, and those fees can quietly erase the saving from a membership if your schedule is unpredictable.",
      ],
    },
    {
      kind: "table",
      eyebrow: "The yearly bill",
      heading: "What Lagree costs per year, by classes per week",
      intro: "Calculated from the two menus above, using the cheapest option on each menu that matches the frequency. Twelve months of membership, with no intro offer applied.",
      columns: ["Classes per week", "Resistance (Chicago)", "Lagree MT (Missoula)"],
      rows: [
        ["1 (about 4 a month)", "$1,188 (4-class membership)", "About $1,167 (20-class packs)"],
        ["2 (about 8 a month)", "$2,160", "$1,908"],
        ["3 (about 12 a month)", "$2,700", "$2,148"],
        ["4 or more (unlimited)", "$3,300", "$2,388"],
      ],
      note: "Our arithmetic from the published prices. Unlimited at Lagree MT allows up to one class a day.",
    },
    {
      kind: "cards",
      eyebrow: "Costs people forget",
      heading: "What is not on the price list",
      cards: [
        { h: "Late cancel and no-show fees", b: "Studios with small class sizes protect each spot. Lagree MT lists $20 for a late cancellation and $25 for a no-show." },
        { h: "Expiry dates", b: "A pack you do not finish costs more per class than the menu says. Match the pack size to how often you will really go." },
        { h: "Commitment terms", b: "Some memberships have a minimum term and a notice period. Ask before you give card details." },
        { h: "Private sessions", b: "One-to-one teaching costs more. Lagree MT lists a private lesson at $99 and a duet at $69 per person." },
      ],
    },
    {
      kind: "table",
      id: "home",
      eyebrow: "Buying instead",
      heading: "What a Lagree machine costs for home",
      intro: "Lagree Fitness sells its machines direct through the Lagree Shop, and the Micro is also sold on Amazon. Shop prices were read on December 23, 2026, during a sale the shop advertised as ending December 24.",
      columns: ["Machine", "Price", "Notes"],
      rows: [
        ["The Micro (base model)", "$990", "Same price on the Lagree Shop and on Amazon"],
        ["Micro Foundation Bundle", "$1,590 (regular $1,740)", "Lagree Shop"],
        ["Micro Advanced Bundle", "$1,990 (regular $2,245)", "Lagree Shop"],
        ["Micro Master Bundle", "$2,290 (regular $2,635)", "Lagree Shop"],
        ["The Mini 2", "$3,490 (regular $3,990)", "Lagree Shop"],
        ["The Evo Pro", "From $9,900", "A studio machine, shown for scale"],
      ],
      note: "Bundle contents and shipping are listed on the Lagree Shop. We have not confirmed shipping costs, so they are not included here.",
    },
    {
      kind: "prose",
      eyebrow: "Studio vs home",
      heading: "When does a home machine pay for itself?",
      paragraphs: [
        "On price alone, quickly. The base Micro costs $990, which is about six months of an 8-class membership at either studio above ($954 at Lagree MT, $1,080 at Resistance). Add the rear platform and one pair of handlebars and the total is $1,470, or roughly eight to nine months of the same membership.",
        "Price is not the whole comparison. A studio class gives you a certified instructor, a full-size studio machine and a fixed appointment that gets you there. At home you have a smaller machine, no one correcting your form and only your own discipline. Many people who buy a home machine keep a smaller class pack so an instructor still sees them move now and then.",
        "Video classes are a separate cost. Lagree runs its own on-demand service; we could not confirm its current price, so check it before you budget.",
      ],
    },
    {
      kind: "products",
      id: "home-machine",
      eyebrow: "If you train at home",
      heading: "The Micro and its two main add-ons",
      intro: "Live Amazon prices and stock, checked through Amazon's product API on December 23, 2026.",
      items: [micro, platform, handles],
    },
    {
      kind: "products",
      id: "class-extras",
      eyebrow: "If you train at a studio",
      heading: "Two small one-off costs",
      intro: "Small purchases that you make once and then bring to every class.",
      items: [socks, bottle],
    },
    {
      kind: "steps",
      eyebrow: "Spend less",
      heading: "How to pay less for Lagree",
      steps: [
        { h: "Start with the intro offer", b: "It is the lowest per-class price a studio sells. Use it to test the studio, the instructors and the class times before buying more." },
        { h: "Count your real attendance", b: "Look at your calendar for the next month and count the classes you would actually make. Buy the pack or membership that matches that number, not the one you hope for." },
        { h: "Compare the per-class price, not the total", b: "Divide the price by the number of classes. A 20 pack at $449 is $22.45 a class; a single class at the same studio is $33." },
        { h: "Check the terms", b: "Note the expiry date, the cancellation window and any minimum commitment before you pay." },
      ],
    },
    {
      kind: "callout",
      eyebrow: "Good to know",
      heading: "About the names",
      body: [
        "Lagree and Megaformer are trademarks of Lagree Fitness. Pilates Collective Club is an independent site and is not affiliated with or endorsed by Lagree Fitness or by the studios named here.",
        "Studio prices change. Treat the figures on this page as a snapshot from December 23, 2026 and confirm with the studio before you buy.",
      ],
    },
  ],
  faqs: [
    { q: "How much is one Lagree class?", a: "On the two studio menus we read in December 2026, a single class cost $33 in Missoula and $37 in Chicago. New clients paid $10 and $19 for a first class. Every studio sets its own prices, so check your local menu." },
    { q: "How much is a Lagree membership per month?", a: "On those two menus, 8 classes a month cost $159 to $180, 12 classes a month cost $179 to $225, and unlimited cost $199 to $275." },
    { q: "Why is Lagree more expensive than a gym?", a: "Each person in class needs their own machine, and the method is taught by certified instructors in licensed studios. Lagree Fitness lists its Evo Pro studio machine from $9,900, which gives a sense of the equipment cost behind each spot in class." },
    { q: "Is it cheaper to buy a Lagree machine than to take classes?", a: "Over time, yes on price alone. The Micro costs $990, about six months of an 8-class membership at the studios above. You give up the instructor and the full-size studio machine, so it suits people who already know the method." },
    { q: "How much does the Lagree Micro cost?", a: "$990 for the base model on both Amazon and the Lagree Shop when we checked on December 23, 2026. The rear platform is $290 and a pair of handlebars is $190 on Amazon." },
    { q: "Do Lagree studios charge cancellation fees?", a: "Many do. Lagree MT, for example, lists $20 for a late cancellation and $25 for a no-show. Policies differ by studio." },
  ],
  related: [
    { title: "Switching From Lagree Classes to Lagree at Home", excerpt: "From the Megaformer to the Micro: what changes and a first month plan.", href: "/blog/lagree-at-home-from-studio-classes", imageUrl: "/pictures/stitch-white-reformer-plaster.png", category: "Lagree", readTime: "9 min read" },
    { title: "Lagree at Home", excerpt: "How to set up Lagree-style training at home.", href: "/blog/lagree-at-home", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Lagree", readTime: "10 min read" },
    { title: "Lagree Micro Review", excerpt: "What the Micro is, what it includes and who it suits.", href: "/blog/lagree-micro-review", imageUrl: "/pictures/stitch-hands-on-carriage.png", category: "Lagree", readTime: "10 min read" },
    { title: "How Often Should You Do Lagree?", excerpt: "A weekly schedule by level, and how to plan rest days.", href: "/blog/how-often-should-you-do-lagree", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Lagree", readTime: "9 min read" },
    { title: "Lagree for Beginners", excerpt: "What to expect in a first class.", href: "/blog/lagree-for-beginners", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Lagree", readTime: "9 min read" },
    { title: "How Much Does Pilates Cost?", excerpt: "Mat, reformer and private Pilates prices.", href: "/blog/how-much-does-pilates-cost", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Guides", readTime: "8 min read" },
    { title: "What to Wear to Lagree", excerpt: "Grip socks, fitted kit and what to leave at home.", href: "/blog/what-to-wear-to-lagree", imageUrl: "/pictures/stitch-grip-socks-footbar.png", category: "Lagree", readTime: "8 min read" },
  ],
  sources: [
    { label: "Resistance (Chicago): pricing page, intro offers, memberships and class packs", url: "https://www.resistancechicago.com/pricing" },
    { label: "Lagree MT (Missoula): pricing page, class packs, memberships and fees", url: "https://lagreemt.com/pricing" },
    { label: "Lagree Shop: machines and current prices", url: "https://www.lagreeshop.com/category/machines" },
    { label: "Lagree Shop: The Micro", url: "https://www.lagreeshop.com/product/micro" },
    { label: "Lagree Fitness: what is Lagree Fitness (studios, licensing and certified instructors)", url: "https://www.lagreefitness.com/what-is-lagree-fitness" },
  ],
  ctaTitle: "Find a Lagree studio near you",
  ctaSubtitle: "Use our city guides to compare Lagree and boutique Pilates studios.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["how much does lagree cost", "lagree class price", "lagree membership cost", "lagree cost per class", "is lagree expensive", "lagree micro price", "lagree machine cost", "lagree drop in price"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "The reception desk of a boutique fitness studio" }] },
  twitter: { card: "summary_large_image", title: "How Much Does Lagree Cost?", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
