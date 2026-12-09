import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import PartnerBrandEntry from "@/components/PartnerBrandEntry";

// Sponsored article for Bodynam (paid, evergreen). Facts come from Bodynam's brief and its
// product and returns pages, checked on bodynam.com on December 1, 2026. Not tested by us.
// Live at /blog/bodynam-grip-socks since December 7, 2026. The partner preview URL shows the same article.

const SLUG = "bodynam-grip-socks";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/partners/bodynam-grip-socks.webp";
const TITLE = "Bodynam Grip Socks: Why the Elevated Heel Matters on the Reformer";
const DESCRIPTION = "Sponsored: Bodynam's premium grip socks for reformer Pilates, with an elevated heel for the footbar, grip pressed into the knit and silicone from heel to toe.";
const LINK = "https://bodynam.com/collections/grip-socks?utm_source=pilatescollectiveclub&utm_medium=referral&utm_campaign=evergreen-article";
const PUBLISHED = "2026-12-07";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["bodynam grip socks", "bodynam", "elevated heel grip socks", "grip socks for reformer pilates", "premium pilates grip socks", "grip socks for footbar", "grip socks lagree", "grip socks barre"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 1600, alt: "Bodynam grip socks" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const PARTNER_ENTRY = (
  <div id="shop-bodynam" className="scroll-mt-28">
    <PartnerBrandEntry
      variant="brand"
      brandName="Bodynam"
      label="Premium Grip Socks"
      imageSrc={HERO}
      logoSrc="/pictures/partners/bodynam-logo.webp"
      imageAlt="Legs raised over a mat in Bodynam sage grip socks, holding a marbled yoga block between the calves"
      imagePosition="center 24%"
      imageHeight={400}
      details={[
        { label: "The Ankle", value: "$24 a pair, low rise" },
        { label: "The Crew", value: "$26 a pair, mid rise" },
        { label: "Sizes", value: "S and M" },
        { label: "Sold", value: "Direct from Bodynam at bodynam.com" },
      ]}
      description="Premium grip socks made for the reformer: an elevated heel for the footbar, grip pressed into the knit so it lasts, and silicone from heel to toe. Sold by the pair, with a 30-day guarantee."
      pointsHeading="Made for"
      points={["Reformer Pilates", "Lagree", "Barre", "Yoga"]}
      ctaLabel="Shop Bodynam"
      ctaHref={LINK}
      sourceNote="Details from Bodynam."
    />
  </div>
);

export const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Bodynam Grip Socks",
  eyebrow: "Sponsored",
  eyebrowAccent: "Bodynam",
  h1: "Bodynam Grip Socks",
  h1Accent: "Why the Elevated Heel Matters on the Reformer",
  readTime: "5 min read",
  updatedLabel: "Paid partnership with Bodynam",
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  heroImage: HERO,
  heroAlt: "Legs raised over a mat in Bodynam sage grip socks, holding a marbled yoga block between the calves",
  heroPosition: "center 30%",
  intro: [
    "Anyone who takes reformer classes knows the feeling: a pair of grip socks that felt fine on the mat, then a heel that starts to slide halfway through footwork. Studios require grip socks for exactly that reason, but not every pair grips where the reformer asks the most of your feet.",
    "Bodynam is a US brand that makes premium grip socks around one idea: grip in the places a reformer class actually loads. This sponsored article covers the three things Bodynam builds into every pair, who is behind the brand, and what the socks cost.",
  ],
  disclosure: <>Sponsored: Bodynam paid for this article. Product details, prices and the founder&apos;s story come from Bodynam and its website, and we have not tested the socks ourselves. Links to Bodynam are marked as sponsored.</>,
  blocks: [
    {
      kind: "prose",
      id: "elevated-heel",
      eyebrow: "1. The elevated heel",
      heading: "Why the elevated heel matters on the footbar",
      paragraphs: [
        "Footwork on the reformer moves through the toes, the arches and the heels on the bar. In the heels position, the back of the heel presses into the footbar, and that is a spot where many grip socks are plain knit with no silicone at all.",
        "Bodynam carries the grip up onto the back of the heel. According to the brand, that elevated heel holds the back of the heel on footbar presses and on chair pedals, the two places where a sliding heel is most likely to break your focus.",
      ],
      figure: { src: "/pictures/partners/bodynam-elevated-heel.webp", alt: "Close-up of a grey Bodynam grip sock with silicone grip running up the back of the heel", caption: "The grip continues up the back of the heel. Photo: Bodynam.", position: "center 40%" },
    },
    {
      kind: "prose",
      id: "grip-that-lasts",
      eyebrow: "2. Grip that lasts",
      heading: "Silicone pressed into the knit",
      paragraphs: [
        "Grip that peels or wears smooth is the usual reason a pair gets retired. Bodynam says its silicone is pressed into the knit rather than printed on top, so it is built not to peel off.",
        "Care matters too. Bodynam recommends washing the socks cold, inside out, in a mesh bag, then air drying them, with no dryer, bleach or fabric softener.",
      ],
    },
    {
      kind: "prose",
      id: "heel-to-toe",
      eyebrow: "3. Full coverage",
      heading: "Silicone from heel to toe",
      paragraphs: [
        "Many grip socks put silicone on the middle of the sole and stop short of the toes and the heel. Bodynam runs dense, tessellated silicone across the whole sole, heel to toe and edge to edge, so there is no bare zone to slide on.",
        "The rest of the sock is built to stay put: a closed, flexible toe that leaves room for the toes to spread, and 360 compression: the whole sock hugs your foot, snug at the ankle by design, so it stays put through transitions.",
      ],
      figure: { src: "/pictures/partners/bodynam-crew-pilates-ring.webp", alt: "Legs in rust Bodynam crew grip socks pressing a Pilates ring, with grip visible across the soles", caption: "Silicone across the sole, heel to toe. Photo: Bodynam.", position: "center 62%" },
    },
    {
      kind: "callout",
      eyebrow: "Who is behind it",
      heading: "Started after one sock too many slipped",
      body: [
        "“I started Bodynam in the US in 2024, after my socks kept slipping on the reformer,” says Ragan Mills, who founded the brand.",
      ],
    },
    {
      kind: "table",
      id: "price-and-sizes",
      eyebrow: "Price and sizes",
      heading: "The Ankle and The Crew",
      intro: "Both styles share the same grip, fabric and care. The difference is the height of the cuff.",
      columns: ["Style", "Price", "Rise", "Sizes"],
      rows: [
        ["The Ankle", "$24 a pair", "Low rise", "S, M"],
        ["The Crew", "$26 a pair", "Mid rise", "S, M"],
      ],
      note: "Prices from bodynam.com on December 1, 2026. Both come in quiet neutral shades, including Onyx Black, Oat Milk and Desert Sand. Fabric: 55% cotton, 20% nylon, 15% polyester, 10% elastane.",
    },
    {
      kind: "cards",
      id: "what-for",
      eyebrow: "What they are for",
      heading: "Made for the studio",
      intro: "Bodynam makes its socks for four kinds of class.",
      cards: [
        { h: "Reformer Pilates", b: "Footwork, footbar presses and standing work on the carriage and platform." },
        { h: "Lagree", b: "Slow, high-tension work on a machine where feet move between the platform and the carriage." },
        { h: "Barre", b: "Relevés and floor work on studio floors." },
        { h: "Yoga", b: "Standing poses and balances, for anyone who prefers socks to bare feet." },
      ],
      figure: { src: "/pictures/partners/bodynam-studio-bag.webp", alt: "A woman heading to class carrying a yoga mat, a tumbler and a pair of cream Bodynam grip socks", caption: "Photo: Bodynam.", aspect: "4 / 5", position: "center 35%" },
    },
  ],
  partnerEntry: PARTNER_ENTRY,
  partnerPosition: "end",
  faqs: [
    { q: "What is an elevated heel on a grip sock?", a: "It means the grip continues up onto the back of the heel rather than stopping at the sole. On a reformer, the back of the heel presses into the footbar in the heels position, so grip there helps it hold. Bodynam says its elevated heel holds on footbar presses and chair pedals." },
    { q: "How much do Bodynam grip socks cost?", a: "The Ankle is $24 a pair and The Crew is $26 a pair at bodynam.com, as of December 1, 2026." },
    { q: "What sizes do Bodynam grip socks come in?", a: "S and M. Check the sizing on Bodynam's site before you order." },
    { q: "Can I return them if they do not grip?", a: "Bodynam's guarantee is “grip it or send it back”: you can return them within 30 days of delivery for a full refund, and wearing them to class does not void it. You pay the return postage. See Bodynam's refund policy for the full terms." },
    { q: "How do I wash grip socks so the grip lasts?", a: "Bodynam recommends a cold wash, inside out, in a mesh bag, then air drying. Skip the dryer, bleach and fabric softener." },
    { q: "Do I need grip socks for reformer Pilates?", a: "Most reformer studios require them, for hygiene and so your feet hold on the footbar and carriage. Our guide to the best Pilates grip socks compares more options." },
  ],
  related: [
    { title: "Best Pilates Grip Socks", excerpt: "Six options compared across every price point.", href: "/blog/best-pilates-grip-socks", imageUrl: "/pictures/jade-stephens-N21356amsyw-unsplash.jpg", category: "Equipment", readTime: "7 min read" },
    { title: "Best Lagree Grip Socks", excerpt: "Socks that hold on the Megaformer.", href: "/blog/best-lagree-grip-socks", imageUrl: "/pictures/stitch-grip-socks-footbar.png", category: "Equipment", readTime: "8 min read" },
    { title: "What to Wear to Pilates", excerpt: "From leggings to grip socks, what works on the reformer.", href: "/blog/what-to-wear-to-pilates", imageUrl: "/pictures/stitch-retail-activewear.png", category: "Guide", readTime: "8 min read" },
    { title: "Fitness Christmas Gifts Under $50", excerpt: "24 useful gifts from $8 to $50.", href: "/blog/best-fitness-christmas-gifts-under-50", imageUrl: "/pictures/stitch-studio-shelf-props.png", category: "Gifts", readTime: "11 min read" },
  ],
  ctaTitle: "Find a studio near you",
  ctaSubtitle: "Use our curated city guides to find the best Pilates studios worldwide.",
};

export default function Article() {
  return <EquipmentGuide {...GUIDE} />;
}
