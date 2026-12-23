import type { Metadata } from "next";
import AffiliateNote from "@/components/AffiliateNote";
import Image from "next/image";
import Header from "@/components/Header";
import QuickPicks from "@/components/QuickPicks";
import TopPick from "@/components/TopPick";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import CTASection from "@/components/CTASection";
import { jsonLdHtml, productItemList } from "@/lib/schema";

export const metadata: Metadata = {
  title: "How to Set Up a Home Pilates Studio (2026): Complete Guide",
  description: "How to set up a home Pilates studio: space planning, reformer selection, flooring, lighting, and essential accessories covered in a complete 2026 guide.",
  keywords: ["home pilates studio setup", "home pilates studio guide 2026", "how to set up pilates room", "home reformer pilates room", "pilates studio at home", "best home pilates equipment", "pilates studio room design", "home pilates space setup"],
  openGraph: {
    title: "How to Set Up a Home Pilates Studio (2026)",
    description: "What equipment to buy, in what order, for what budget: the complete home Pilates studio guide.",
    type: "article",
    url: "https://pilatescollectiveclub.com/blog/home-pilates-studio-setup",
    images: [{ url: "https://pilatescollectiveclub.com/pictures/ginny-rose-stewart-UxkcSzRWM2s-unsplash.jpg", width: 1200, height: 630, alt: "Home Pilates studio setup guide: Pilates Collective Club" }],
  },
  twitter: { card: "summary_large_image", title: "How to Set Up a Home Pilates Studio (2026)", description: "The complete equipment guide: what to buy, in what order, for what budget.", images: ["https://pilatescollectiveclub.com/pictures/ginny-rose-stewart-UxkcSzRWM2s-unsplash.jpg"] },
  alternates: { canonical: "https://pilatescollectiveclub.com/blog/home-pilates-studio-setup" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "How to Set Up a Home Pilates Studio (2026): The Complete Equipment Guide",
      "description": "The complete guide to setting up a home Pilates studio: what equipment to buy, in what order, for what budget, and how much space you actually need.",
      "url": "https://pilatescollectiveclub.com/blog/home-pilates-studio-setup",
      "datePublished": "2026-05-16",
      "dateModified": "2026-10-20",
      "image": { "@type": "ImageObject", "url": "https://pilatescollectiveclub.com/pictures/ginny-rose-stewart-UxkcSzRWM2s-unsplash.jpg", "width": 1200, "height": 630 },
      "author": { "@type": "Organization", "name": "Pilates Collective Club", "url": "https://pilatescollectiveclub.com" },
      "publisher": { "@type": "Organization", "name": "Pilates Collective Club", "url": "https://pilatescollectiveclub.com" },
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://pilatescollectiveclub.com/blog/home-pilates-studio-setup" },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://pilatescollectiveclub.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://pilatescollectiveclub.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "How to Set Up a Home Pilates Studio", "item": "https://pilatescollectiveclub.com/blog/home-pilates-studio-setup" },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need a dedicated room for a home Pilates studio?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. A foldable reformer stores upright against a wall in a living room or bedroom. The mat equipment (mat, bands, ring, roller) stores in a bag. A full home studio with non-folding apparatus benefits from a dedicated room, but most home practitioners set up and fold away in a shared space." },
        },
        {
          "@type": "Question",
          "name": "In what order should I buy Pilates equipment?",
          "acceptedAnswer": { "@type": "Answer", "text": "Mat first, always. Then small accessories (socks, bands, ring, roller). Then reformer when you have studio experience. Then box (immediately with the reformer). Then tower or jump board as the practice deepens. Never buy a reformer as a first piece of equipment before studio experience." },
        },
        {
          "@type": "Question",
          "name": "What is the minimum space for a home reformer?",
          "acceptedAnswer": { "@type": "Answer", "text": "Approximately 3m × 4m for comfortable reformer use with safe exit clearance on all sides. The reformer itself is approximately 244cm × 61cm; you need 90cm+ of clear space either end and to the sides for mounting and dismounting safely." },
        },
        {
          "@type": "Question",
          "name": "Is rubber flooring necessary for a home Pilates studio?",
          "acceptedAnswer": { "@type": "Answer", "text": "Not strictly necessary, but strongly recommended for any space with a reformer. Rubber flooring prevents the reformer base from sliding, cushions mat work, and reduces noise. 8mm interlocking gym tiles are the most practical solution: installed in an afternoon, removable if you move." },
        },
      ],
    },
  ],
};

const EQUIPMENT_STAGES = [
  {
    stage: "01",
    item: "Mat",
    cost: "$100–$140",
    unlocks: "The entire mat repertoire: The Hundred, Roll Up, Single Leg Circles, Rolling Like a Ball, and the full classical sequence. This is the foundation for every other piece of apparatus. No other equipment purchase is worth making before you have a quality mat and a consistent mat practice.",
  },
  {
    stage: "02",
    item: "grip socks + resistance bands + magic circle",
    cost: "$80–$150 total",
    unlocks: "Extended mat work with resistance: hip abductor and adductor work with the ring, shoulder and leg resistance band exercises, and the grip socks you will need for safe reformer footwork later. These three items represent the most cost-efficient expansion of any Pilates practice.",
  },
  {
    stage: "03",
    item: "Foam roller or Arc barrel",
    cost: "$35–$265",
    unlocks: "Thoracic mobility and extension work that the flat mat cannot provide. The foam roller addresses thoracic extension and self-myofascial release. The arc barrel goes further: it supports extension exercises, Breaststroke, and Swan variations, and introduces balance challenge to mat exercises. A foam roller is the budget entry; the arc barrel is the functional upgrade.",
  },
  {
    stage: "04",
    item: "Reformer",
    cost: "$300–$3,500+",
    unlocks: "The full reformer repertoire: Footwork, Leg Circles, Elephant, Long Stretch, Short Spine, and the hundreds of exercises that define the Pilates system beyond the mat. This is the most significant equipment step, and the one that requires prior studio experience to use safely and effectively.",
  },
  {
    stage: "05",
    item: "Reformer Box",
    cost: "$150",
    unlocks: "The Long Box and Short Box series: Pulling Straps, T-Pull, Rowing, Swan, Teaser variations on the box. The box should be purchased with the reformer; these series are part of the basic reformer repertoire and are not optional add-ons. The Balanced Body Sitting Box Lite ($150) is a real, currently-sold Amazon listing that works across most reformer brands.",
  },
  {
    stage: "06",
    item: "Jump Board",
    cost: "$280–$470",
    unlocks: "Cardio intervals on the reformer: jumping footwork sequences that elevate heart rate while maintaining spring-loaded feedback. A lower-impact complement to the standard footwork sequence. Most useful for practitioners looking to add cardiovascular conditioning to their reformer sessions. The Balanced Body Padded Jumpboard ($280) and the Merrithew Jumpboard 22\" ($521.83) are both real, currently-sold Amazon listings.",
  },
  {
    stage: "07",
    item: "Tower or Vertical Stand",
    cost: "$700–$900",
    unlocks: "Push-through bar exercises, roll-down bar, arm springs, and leg spring work: the full mat tower repertoire. The tower attaches to the foot end of the reformer and does not require additional floor space, though it does require a ceiling height of at least 2.1m for push-through bar exercises.",
  },
  {
    stage: "08",
    item: "Pilates chair (EXO-style, single-pedal)",
    cost: "$1,255+",
    unlocks: "Advanced balance, hip flexor, and standing work, including Pumping, Swan, Washerwoman, and Tendon Stretch. The most demanding apparatus in the Pilates system. Note: Balanced Body's own chair sold on Amazon is the single-pedal EXO Pilates Chair ($1,255); a real budget-tier two-pedal option also exists on Amazon (e.g. VEVOR's split-pedal combo chair, ~$250) if the classic design matters more to you than the brand. The chair requires genuine proficiency on the mat and reformer before it is used safely, and it is the least essential apparatus for home setups.",
  },
];

const SPACE_REQUIREMENTS = [
  { scenario: "Mat-only practice", space: "2m × 2m minimum", note: "The length of a yoga mat plus arm extension width. Sufficient for the full classical mat sequence." },
  { scenario: "Mat + accessories (bands, ring, roller)", space: "2m × 2m minimum", note: "Same footprint as mat-only. The accessories do not require additional floor area." },
  { scenario: "Foldable reformer (stored upright)", space: "244cm × 240cm working area + 110cm × 25cm wall clearance when folded", note: "The working area accounts for 90cm+ clearance either side for safe mounting and dismounting. The wall footprint when upright is minimal." },
  { scenario: "Non-folding reformer", space: "244cm × 61cm permanent footprint + approx. 244cm × 200cm total working area", note: "A non-folding reformer requires a permanent installation. The working clearance around the apparatus is the practical limiting factor." },
  { scenario: "Reformer + Chair", space: "Add approx. 60cm × 50cm to the reformer working area", note: "A Pilates chair has a small footprint but requires clearance on all sides for safe use. Note: Balanced Body's own chair sold on Amazon is the single-pedal EXO Pilates Chair; budget two-pedal options (e.g. VEVOR) are also genuinely sold on Amazon." },
  { scenario: "Reformer + Tower", space: "Same floor footprint as the reformer", note: "The tower attaches to the reformer foot end. No additional floor space required, but ceiling height must be 2.1m+ for push-through bar exercises." },
  { scenario: "Full apparatus (reformer + chair + barrel + tower)", space: "Minimum 4m × 5m room, 2.4m+ ceiling", note: "A dedicated room of this size covers approximately 80% of a professional studio's offering." },
];

const BUDGET_SCENARIOS = [
  {
    label: "01",
    title: "Minimal setup",
    cost: "$250–$500",
    items: ["Quality Pilates mat (6mm)", "Grip socks (2–3 pairs)", "Resistance bands (set)", "Magic circle / Pilates ring", "Foam roller"],
    covers: "The full mat repertoire: all classical mat exercises, hip and shoulder accessory work, thoracic mobility. A complete and challenging practice at a fraction of the cost of any apparatus.",
  },
  {
    label: "02",
    title: "Serious mat practitioner",
    cost: "$400–$700",
    items: ["Everything in the Minimal setup", "Arc barrel (upgrade from foam roller)", "Quality mat bag for storage and organization"],
    covers: "Everything the minimal setup covers, plus extension work, Swan and Breaststroke variations, and balance challenges that the flat mat cannot provide. The arc barrel is the most versatile single upgrade to a mat-only practice.",
  },
  {
    label: "03",
    title: "Home reformer practitioner",
    cost: "$4,000–$5,000",
    items: ["Premium home reformer", "Reformer box (essential: buy with the reformer)", "Jump board", "Quality mat", "Grip socks (multiple pairs)"],
    covers: "The full reformer and mat repertoire: footwork, all spring-based exercises, Long Box and Short Box series, cardio jump board intervals. This is the setup that covers 90% of what a weekly studio visitor experiences.",
  },
  {
    label: "04",
    title: "Full home apparatus",
    cost: "$10,000–$15,000",
    items: ["Premium reformer + box", "Tower / Vertical stand", "Pilates chair (EXO-style, single-pedal)", "Arc barrel", "Mat, grip socks, bands, ring"],
    covers: "Approximately 80% of a professional studio's full offering. The tower adds the complete mat tower repertoire; the chair adds advanced balance and standing work. Note: Balanced Body's own chair sold on Amazon is the single-pedal EXO Pilates Chair ($1,255); budget two-pedal options are also genuinely sold on Amazon if the classic design matters more than the brand. A setup of this scale genuinely replicates a studio environment.",
  },
];

const FAQS = [
  {
    q: "Do I need a dedicated room for a home Pilates studio?",
    a: "No. A foldable reformer stores upright against a wall in a living room or bedroom. The mat equipment (mat, bands, ring, roller) stores in a bag. A full home studio with non-folding apparatus benefits from a dedicated room, but most home practitioners set up and fold away in a shared space.",
  },
  {
    q: "In what order should I buy Pilates equipment?",
    a: "Mat first, always. Then small accessories (socks, bands, ring, roller). Then reformer when you have studio experience. Then box (immediately with the reformer). Then tower or jump board as the practice deepens. Never buy a reformer as a first piece of equipment before studio experience.",
  },
  {
    q: "What is the minimum space for a home reformer?",
    a: "Approximately 3m × 4m for comfortable reformer use with safe exit clearance on all sides. The reformer itself is approximately 244cm × 61cm; you need 90cm+ of clear space either end and to the sides for mounting and dismounting safely.",
  },
  {
    q: "Is rubber flooring necessary for a home Pilates studio?",
    a: "Not strictly necessary, but strongly recommended for any space with a reformer. Rubber flooring prevents the reformer base from sliding, cushions mat work, and reduces noise. 8mm interlocking gym tiles are the most practical solution: installed in an afternoon, removable if you move.",
  },
];

const QUICK_PICKS = [
  { name: "Merrithew At Home SPX Reformer Package", price: "$3,349.00", url: "https://www.amazon.com/dp/B004FGT0TM?tag=pilatescollective-20", note: "Merrithew's home package, sold by Amazon.com" },
  { name: "AeroPilates 287 Reformer", price: "$356.99", url: "https://www.amazon.com/dp/B01FMODVAE?tag=pilatescollective-20", note: "The established-brand budget reformer" },
  { name: "TriggerPoint GRID 2.0 Foam Roller", price: "$74.99", url: "https://www.amazon.com/dp/B006GUCAFG?tag=pilatescollective-20", note: "Textured roller for release work" },
  { name: "Gaiam Premium Yoga Mat (6mm)", price: "$16.79", url: "https://www.amazon.com/dp/B09WF4GPPC?tag=pilatescollective-20", note: "6mm mat for the mat corner" },
  { name: "RitFit Pilates Kit (Ring, Ball, Bands & Strap)", price: "$28.99", url: "https://www.amazon.com/dp/B0GWZFR9B3?tag=pilatescollective-20", note: "Small props in one kit" },
];

const ITEM_LIST = productItemList("Quick picks: How to Set Up a Home Pilates Studio (2026): Complete Guide", (QUICK_PICKS).filter((p) => !p.url.includes("/s?k=")).map((p) => ({ name: p.name, description: p.note, price: p.price, url: p.url })));

export default function HomePilatesStudioSetupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml({ "@context": "https://schema.org", ...ITEM_LIST }) }} />
      <Header />
      <main>

        {/* ── Hero section ── */}
        <section className="r-ah r-ah-legacy">
          <div className="r-wrap">
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-[12.5px] font-bold"
                style={{ color: "#0a0a0a" }}
              >
                Home Studio
              </span>
              <span style={{ color: "#9a9490" }}>·</span>
              <span
                className="text-[12.5px] font-bold"
                style={{ color: "#3a3530" }}
              >
                Equipment Guide
              </span>
            </div>

            <h1
              className="mb-6 r-d r-h1"
            >
              How to Set Up a Home Pilates Studio (2026):<br />
              <span style={{ color: "#a98a5f" }}>The Complete Equipment Guide</span>
            </h1>

            <p
              className="text-base mb-8"
              style={{ color: "#6f6964" }}
            >
              Updated May 2026 · 10 min read
            </p>
            <TopPick name={QUICK_PICKS[0].name} price={QUICK_PICKS[0].price} note={QUICK_PICKS[0].note} url={QUICK_PICKS[0].url} />

            <div className="w-16 h-px mb-8" style={{ backgroundColor: "#ddd6cc" }} />

            <p
              className="text-lg leading-relaxed"
              style={{ color: "#3a3530" }}
            >
              A home Pilates studio does not need to be a dedicated room or a six-figure investment. The most effective home setups are built incrementally: starting with the essential foundation and adding apparatus as the practice deepens and the budget allows. This guide covers the right order to buy equipment, the minimum space requirements, and what a complete setup at every budget level actually looks like.
            </p>
          </div>
        </section>

        {/* ── Hero image ── */}
        <section className="px-6 mb-16">
          <div className="max-w-5xl mx-auto">
            <div
              className="w-full rounded-2xl overflow-hidden relative"
              style={{ height: "420px" }}
            >
              <Image
                src="/pictures/ginny-rose-stewart-UxkcSzRWM2s-unsplash.jpg"
                alt="Home Pilates studio setup: reformer, mat, and equipment guide"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Main content ── */}
        <section className="px-6 pb-20">
          <div className="max-w-3xl mx-auto">
            <QuickPicks className="mb-6 mt-4" picks={QUICK_PICKS} />
            <AffiliateNote className="mb-8" />

            {/* Section A, Start here: the foundation before the reformer */}
            <div className="mb-16">
              <h2
                className="mb-6 r-d r-h2"
              >
                Start here: the foundation before the reformer
              </h2>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "#3a3530" }}
              >
                The single most common mistake in home studio building is buying a reformer first. The reformer is the most versatile piece of Pilates apparatus, and the most unforgiving of poor movement patterns. A practitioner without mat foundations will load the reformer incorrectly, compensate through the neck and hip flexors, and miss the muscular connections the apparatus is designed to train. The equipment amplifies whatever patterns the practitioner brings to it.
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "#3a3530" }}
              >
                The professional recommendation is 6–12 months of mat work or studio reformer sessions before purchasing your own reformer. This is not a conservative suggestion: it is the minimum time required to develop the body awareness that makes reformer work productive rather than just expensive. Build the foundation first. The correct order is mat work, then accessories, then reformer.
              </p>

              <p
                className="text-[12.5px] font-bold mb-6"
                style={{ color: "#0a0a0a" }}
              >
                Foundation items: what to start with
              </p>

              <div className="space-y-4">
                {[
                  {
                    name: "Mat (firm, 6mm)",
                    desc: "The foundation of everything. A quality mat provides the spinal feedback necessary for articulation exercises: you should feel each vertebra make contact distinctly during roll-down and roll-up movements. 6mm is the professional standard: firm enough for feedback, enough cushioning for sustained floor contact. Do not use a yoga mat as a substitute for daily Pilates work.",
                  },
                  {
                    name: "Grip socks",
                    desc: "Essential for reformer work later, and useful on the mat for exercises where bare feet slide on the surface. Grip socks are a small investment with outsized safety implications, particularly for standing reformer exercises where foot slippage is a fall risk.",
                  },
                  {
                    name: "Resistance bands",
                    desc: "A set of resistance bands extends the mat repertoire significantly, adding hip abductor and shoulder work that the mat sequence alone does not cover. Light, medium, and heavy resistance covers the full range of exercises. They store in a bag and cost very little.",
                  },
                  {
                    name: "Magic circle (Pilates ring)",
                    desc: "The magic circle is the most underestimated small accessory in the Pilates system. Inner thigh and adductor work, chest and arm resistance exercises, and lateral rib cage compression: the ring adds genuine resistance challenge to mat exercises without requiring any floor clearance beyond the mat.",
                  },
                  {
                    name: "Foam roller",
                    desc: "Thoracic mobility work and self-myofascial release that the flat mat cannot provide. The foam roller allows thoracic extension over a curved surface, addressing the thoracic kyphosis that sedentary work patterns create. Used before mat sessions as mobilization, or after sessions for recovery.",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl p-5"
                    style={{ backgroundColor: "#ede9e3" }}
                  >
                    <p
                      className="text-sm mb-1.5 r-hx"
                      style={{ color: "#0a0a0a" }}
                    >
                      {item.name}
                    </p>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "#3a3530" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section B: Space requirements */}
            <div className="mb-16">
              <h2
                className="mb-6 r-d r-h2"
              >
                Space requirements: the honest numbers
              </h2>
              <p
                className="text-base leading-relaxed mb-3"
                style={{ color: "#3a3530" }}
              >
                Reformer dimensions are widely underestimated. The carriage extends the reformer to its full 244cm length during footwork and long stretch sequences: the working space requirement is significantly larger than the equipment footprint alone. Safe entry and exit require 90cm of clearance on all sides. The ceiling height requirement (230cm minimum) eliminates some converted attic and basement spaces.
              </p>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "#3a3530" }}
              >
                Below are the precise space requirements for each configuration. These are minimums: the numbers where the setup is functional, not where it is comfortable. Add buffer where possible.
              </p>

              <div className="r-qp r-glance">
                <div className="r-qp-hd">
                  <p
                    className="r-qp-title"
                  >
                    Space requirements by configuration
                  </p>
                </div>
                {SPACE_REQUIREMENTS.map((row, i) => (
                  <div
                    key={row.scenario}
                    className="px-6 py-5"
                    style={{ borderTop: i === 0 ? "none" : "1px solid #ddd6cc", backgroundColor: "#ffffff" }}
                  >
                    <p
                      className="text-base font-semibold mb-1"
                      style={{ color: "#0a0a0a" }}
                    >
                      {row.scenario}
                    </p>
                    <p
                      className="text-base font-semibold mb-1.5"
                      style={{ color: "#0a0a0a" }}
                    >
                      {row.space}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "#6f6964" }}
                    >
                      {row.note}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="mt-6 rounded-2xl px-6 py-5"
                style={{ backgroundColor: "#ede9e3" }}
              >
                <p
                  className="text-sm mb-1.5 r-hx"
                  style={{ color: "#0a0a0a" }}
                >
                  Ceiling height note
                </p>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "#3a3530" }}
                >
                  The minimum ceiling height for all reformer exercises is 230cm: specifically for standing exercises performed on the reformer platform. Most standard residential ceilings (240–260cm) meet this requirement. Spaces with ceilings below 230cm should be limited to lying and seated reformer work only.
                </p>
              </div>
            </div>

            {/* Section C: Equipment acquisition order */}
            <div className="mb-16">
              <h2
                className="mb-3 r-d r-h2"
              >
                Equipment acquisition order: 8 stages
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "#3a3530" }}
              >
                The order below reflects the professional consensus on how a home Pilates setup should be built. Each stage is predicated on having genuine competence with the previous stage. Moving ahead of this sequence is how expensive equipment sits unused and how injuries occur.
              </p>

              <div className="space-y-5">
                {EQUIPMENT_STAGES.map((stage) => (
                  <div
                    key={stage.stage}
                    className="rounded-2xl overflow-hidden"
                    style={{ border: "1px solid #ddd6cc" }}
                  >
                    <div
                      className="flex items-center gap-4 px-6 py-4"
                      style={{ backgroundColor: "#ede9e3", borderBottom: "1px solid #ddd6cc" }}
                    >
                      <span
                        className="text-2xl shrink-0 r-hx"
                        style={{ color: "#9a9490" }}
                      >
                        {stage.stage}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-base r-hx"
                          style={{ color: "#0a0a0a" }}
                        >
                          {stage.item}
                        </p>
                      </div>
                      <span
                        className="text-sm font-semibold shrink-0"
                        style={{ color: "#0a0a0a" }}
                      >
                        {stage.cost}
                      </span>
                    </div>
                    <div className="px-6 py-4" style={{ backgroundColor: "#ffffff" }}>
                      <p
                        className="text-[12.5px] font-bold mb-2"
                        style={{ color: "#6f6964" }}
                      >
                        What it unlocks
                      </p>
                      <p
                        className="text-base leading-relaxed"
                        style={{ color: "#3a3530" }}
                      >
                        {stage.unlocks}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section D: Flooring, mirrors, and lighting */}
            <div className="mb-16">
              <h2
                className="mb-6 r-d r-h2"
              >
                Flooring, mirrors, and lighting
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "#3a3530" }}
              >
                The environment a home studio creates has a direct effect on practice quality. Flooring affects reformer safety and mat cushioning. Lighting affects concentration during floor work. These are practical decisions, not aesthetic ones, and they are worth making deliberately.
              </p>

              <div className="space-y-6">
                {[
                  {
                    heading: "Flooring",
                    content: "Rubber gym flooring (minimum 8mm) is the professional standard for home Pilates studios. It provides grip for the reformer base, preventing the apparatus from sliding during spring-loaded exercises, cushioning for mat work, and reduces noise transfer to rooms below. Interlocking tiles are the most practical format: installed in an afternoon, removable if you move, and expandable as the studio grows. Standard interlocking gym tiles from hardware stores work well. Horse stall mat rubber (12–20mm thickness) is a popular choice among home practitioners for its durability and lower cost per square meter, available in 6' × 4' panels at farm supply stores.",
                  },
                  {
                    heading: "Mirrors",
                    content: "A full-wall or full-length mirror is standard in all professional studios, and for good reason: self-correction during mat work and standing reformer exercises is significantly more effective with visual feedback. The minimum useful size is 120cm wide, full length (180cm+). Mirrors are not essential for a mat-only setup but become genuinely valuable once reformer standing exercises are introduced. A wall-mounted mirror does not require additional floor space.",
                  },
                  {
                    heading: "Lighting",
                    content: "Avoid harsh downward-facing spotlights. Overhead spots create direct glare during floor exercises: lying on your back with a spotlight directly above is uncomfortable and distracting. Wall sconces, floor lamps at the perimeter, or diffused ceiling panels eliminate this problem. Natural light is the ideal: a room with good window coverage on the north or east wall provides consistent diffused light without direct sun through sessions. If the space has no natural light, warm diffused artificial lighting (3000–3500K) is preferable to cool overhead fluorescents.",
                  },
                  {
                    heading: "Ventilation",
                    content: "Pilates is low-intensity cardiovascular work. Unlike spin or HIIT, a Pilates session does not generate extreme body heat or require industrial ventilation. A fan, open window, or basic room ventilation is generally sufficient for home use. Dedicated HVAC is not required unless the space has no natural airflow. Ensure the room does not become humid, especially if rubber flooring is installed, as trapped moisture beneath the tiles creates mold risk.",
                  },
                ].map((item) => (
                  <div
                    key={item.heading}
                    className="rounded-2xl p-6"
                    style={{ backgroundColor: "#ede9e3" }}
                  >
                    <p
                      className="text-base mb-3 r-hx"
                      style={{ color: "#0a0a0a" }}
                    >
                      {item.heading}
                    </p>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "#3a3530" }}
                    >
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section E: Budget scenarios */}
            <div className="mb-16">
              <h2
                className="mb-3 r-d r-h2"
              >
                Budget scenarios: what a home studio costs at each level
              </h2>
              <p
                className="text-base leading-relaxed mb-8"
                style={{ color: "#3a3530" }}
              >
                The four scenarios below represent natural stopping points in home studio development. Most practitioners settle at the first or third level. The fourth level is a studio, not a home setup, but it is achievable and worth understanding for those planning a full installation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {BUDGET_SCENARIOS.map((scenario) => (
                  <div
                    key={scenario.label}
                    className="rounded-2xl overflow-hidden"
                    style={{ border: "1px solid #ddd6cc" }}
                  >
                    <div
                      className="px-5 py-4"
                      style={{ backgroundColor: "#0a0a0a" }}
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span
                          className="text-[12.5px] font-bold"
                          style={{ color: "#9a9490" }}
                        >
                          {scenario.label}
                        </span>
                        <span
                          className="text-sm font-semibold"
                          style={{ color: "#0a0a0a" }}
                        >
                          {scenario.cost}
                        </span>
                      </div>
                      <p
                        className="text-base r-hx"
                        style={{ color: "#fcf9f8" }}
                      >
                        {scenario.title}
                      </p>
                    </div>
                    <div className="px-5 py-4" style={{ backgroundColor: "#ffffff" }}>
                      <ul className="space-y-1.5 mb-4">
                        {scenario.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2 text-base"
                            style={{ color: "#3a3530" }}
                          >
                            <span style={{ color: "#0a0a0a", flexShrink: 0 }}>•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div
                        className="rounded-lg px-4 py-3"
                        style={{ backgroundColor: "#ede9e3" }}
                      >
                        <p
                          className="text-[12.5px] font-bold mb-1"
                          style={{ color: "#6f6964" }}
                        >
                          Covers
                        </p>
                        <p
                          className="text-xs leading-relaxed"
                          style={{ color: "#3a3530" }}
                        >
                          {scenario.covers}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section F: FAQ */}
            <div className="mb-16">
              <h2
                className="mb-8 r-d r-h2"
              >
                Frequently asked questions
              </h2>
              <div className="space-y-5">
                {FAQS.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-2xl p-6"
                    style={{ backgroundColor: "#ede9e3" }}
                  >
                    <p
                      className="text-base mb-2 r-hx"
                      style={{ color: "#0a0a0a" }}
                    >
                      {item.q}
                    </p>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "#3a3530" }}
                    >
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section G: Further reading */}
            <div>
              <h2
                className="mb-2 r-d r-h2"
              >
                Further reading
              </h2>
              <div>
                <ArticleCard
                  title="Best Home Pilates Reformer (2026)"
                  excerpt="The best home reformers at every price point, from entry-level to studio-grade."
                  href="/blog/best-home-pilates-reformer"
                  category="Equipment Guide"
                  readTime="10 min read"
                  date="May 2026"
                  imageUrl="/pictures/roxana-popovici-aY5uOJ2o96g-unsplash.jpg"
                />
                <ArticleCard
                  title="Best Pilates Starter Kit (2026)"
                  excerpt="Everything a beginner needs: mat, grip socks, bands, and ring, in the right order."
                  href="/blog/best-pilates-starter-kit"
                  category="Beginners"
                  readTime="9 min read"
                  date="May 2026"
                  imageUrl="/pictures/roxana-popovici-Zp4APUiwEsM-unsplash.jpg"
                />
                <ArticleCard title="Best Flooring for a Home Pilates Studio (2026)" excerpt="Home Pilates studio flooring compared, interlocking EVA foam tiles ranked by price, coverage and durability…" href="/blog/best-flooring-for-home-pilates-studio" category="Guide" readTime="8 min read" imageUrl="/pictures/stitch-mats-corner-sunlit.png" />
                <ArticleCard title="Best Mirrors for a Home Pilates Studio (2026)" excerpt="Home Pilates studio mirrors compared, leaning, frameless wall panels, shatterproof acrylic and rolling gym…" href="/blog/best-mirror-for-home-pilates-studio" category="Guide" readTime="8 min read" imageUrl="/pictures/stitch-luxury-studio-wide.png" />
                <ArticleCard title="Best Pilates Equipment Storage (2026): Racks, Carts & Bins" excerpt="Pilates equipment storage ranked, mat racks, rolling prop carts, wall rails, storage benches and bins that keep a…" href="/blog/best-pilates-equipment-storage" category="Guide" readTime="8 min read" imageUrl="/pictures/stitch-studio-bench-towels.png" />
              </div>
            </div>

          </div>
        </section>

        <CTASection
          title="Find a studio to train before building your home setup"
          subtitle="Our city guides help you find the best Pilates studios to learn on first."
        />

        {/* Gear Section */}
        <section style={{ padding: "60px 24px" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <p style={{ fontSize: "12.5px", fontWeight: 600, color: "#0a0a0a", marginBottom: "12px" }}>Equipment</p>
            <h2 className="r-d r-h2" style={{ marginBottom: "8px" }}>Everything you need to build your home studio</h2>
            <p style={{ fontSize: "16px", color: "#3a3530", marginBottom: "32px", lineHeight: 1.55 }}>
              The core equipment list for a functional home Pilates space, from essential to aspirational.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
              
                <a href="https://www.amazon.com/dp/B01FMODVAE?tag=pilatescollective-20" target="_blank" rel="noopener noreferrer sponsored" style={{ textDecoration: "none" }}>
                  <div style={{ backgroundColor: "#ede9e3", borderRadius: "12px", padding: "20px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className="r-hx" style={{ fontSize: "15px", color: "#0a0a0a", marginBottom: "8px" }}>Budget Reformer: AeroPilates 287</h3>
                      <p style={{ fontSize: "15px", color: "#3a3530", lineHeight: 1.6, marginBottom: "12px" }}>Elastic cord resistance (not springs) rather than a studio-grade machine, but a genuine entry point into reformer movement patterns without the studio price.</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#0a0a0a" }}>$359.00</span>
                      <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#c5a882" }}>Shop →</span>
                    </div>
                  </div>
                </a>
                <a href="https://www.amazon.com/dp/B004FGT0TM?tag=pilatescollective-20" target="_blank" rel="noopener noreferrer sponsored" style={{ textDecoration: "none" }}>
                  <div style={{ backgroundColor: "#ede9e3", borderRadius: "12px", padding: "20px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className="r-hx" style={{ fontSize: "15px", color: "#0a0a0a", marginBottom: "8px" }}>Spring Reformer: Merrithew At Home SPX</h3>
                      <p style={{ fontSize: "15px", color: "#3a3530", lineHeight: 1.6, marginBottom: "12px" }}>A real, currently-sold spring-based reformer: Merrithew&apos;s five-spring system offers markedly better resistance feel and stability than a cord machine.</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#0a0a0a" }}>$3,349</span>
                      <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#c5a882" }}>Shop →</span>
                    </div>
                  </div>
                </a>
                <a href="https://www.amazon.com/dp/B09WF4GPPC?tag=pilatescollective-20" target="_blank" rel="noopener noreferrer sponsored" style={{ textDecoration: "none" }}>
                  <div style={{ backgroundColor: "#ede9e3", borderRadius: "12px", padding: "20px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className="r-hx" style={{ fontSize: "15px", color: "#0a0a0a", marginBottom: "8px" }}>Mat (6mm)</h3>
                      <p style={{ fontSize: "15px", color: "#3a3530", lineHeight: 1.6, marginBottom: "12px" }}>A Gaiam Premium 6mm mat: marketed as a yoga mat, but a firm, non-slip 6mm mat works well for daily Pilates practice.</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#0a0a0a" }}>$16.79</span>
                      <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#c5a882" }}>Shop →</span>
                    </div>
                  </div>
                </a>
                <a href="https://www.amazon.com/dp/B0GWZFR9B3?tag=pilatescollective-20" target="_blank" rel="noopener noreferrer sponsored" style={{ textDecoration: "none" }}>
                  <div style={{ backgroundColor: "#ede9e3", borderRadius: "12px", padding: "20px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className="r-hx" style={{ fontSize: "15px", color: "#0a0a0a", marginBottom: "8px" }}>Ring, Ball &amp; Bands Kit</h3>
                      <p style={{ fontSize: "15px", color: "#3a3530", lineHeight: 1.6, marginBottom: "12px" }}>We could not verify a standalone magic circle as a specific live Amazon listing. This RitFit kit bundles a padded 14-inch ring, a ball, resistance bands and a strap: versatile props that add resistance to dozens of mat exercises.</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#0a0a0a" }}>$28.99</span>
                      <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#c5a882" }}>Shop →</span>
                    </div>
                  </div>
                </a>
                <a href="https://www.amazon.com/dp/B006GUCAFG?tag=pilatescollective-20" target="_blank" rel="noopener noreferrer sponsored" style={{ textDecoration: "none" }}>
                  <div style={{ backgroundColor: "#ede9e3", borderRadius: "12px", padding: "20px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className="r-hx" style={{ fontSize: "15px", color: "#0a0a0a", marginBottom: "8px" }}>Foam Roller</h3>
                      <p style={{ fontSize: "15px", color: "#3a3530", lineHeight: 1.6, marginBottom: "12px" }}>TriggerPoint GRID 2.0: a real, durable foam roller (roller only) for spinal mobility, fascial release, and warm-up before class.</p>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "15px", fontWeight: 600, color: "#0a0a0a" }}>$74.99</span>
                      <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#c5a882" }}>Shop →</span>
                    </div>
                  </div>
                </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
