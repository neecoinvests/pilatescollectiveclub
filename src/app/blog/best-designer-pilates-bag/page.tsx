import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import QuickPicks from "@/components/QuickPicks";
import TopPick from "@/components/TopPick";
import AffiliateNote from "@/components/AffiliateNote";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ArticleCard from "@/components/ArticleCard";
import CTASection from "@/components/CTASection";
import { jsonLdHtml, productItemList } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Best Designer & Luxury Pilates Bags (2026)",
  description: "The best designer Pilates bags on Amazon: Tory Burch, Marc Jacobs, Varley, Herschel and more compared for structure, capacity and studio-to-street style.",
  keywords: [
    "best luxury pilates bag",
    "designer gym bag pilates",
    "best pilates studio bag luxury",
    "high end pilates bag women",
    "designer pilates bag 2026",
    "tory burch ella tote gym",
    "varley duffle bag",
    "best designer gym bag pilates",
  ],
  openGraph: {
    title: "Best Designer & Luxury Pilates Bags (2026)",
    description: "The finest bags for Pilates: Tory Burch, Marc Jacobs, Varley, Herschel and Stoney Clover Lane compared for structure, capacity, and studio-to-life versatility.",
    type: "article",
    url: "https://pilatescollectiveclub.com/blog/best-designer-pilates-bag",
    images: [{ url: "https://pilatescollectiveclub.com/pictures/stitch-studio-changing-area.png", width: 1200, height: 630, alt: "Best Designer Pilates Bags 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Designer & Luxury Pilates Bags (2026)",
    description: "The finest bags for Pilates: Tory Burch, Marc Jacobs, Varley, Herschel and Stoney Clover Lane compared.",
    images: ["https://pilatescollectiveclub.com/pictures/stitch-studio-changing-area.png"],
  },
  alternates: { canonical: "https://pilatescollectiveclub.com/blog/best-designer-pilates-bag" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

const PRODUCTS = [
  {
    rank: "01",
    name: "Tory Burch Ella Tote",
    price: "$260",
    verdict: "Best Designer Tote",
    description: "The Ella is Tory Burch's lightweight nylon tote, and it has quietly become the bag of choice for people who go from reformer class to the office. At 17 × 13 × 5 inches it swallows a change of clothes, grip socks, a water bottle and a laptop, it weighs only 24 oz empty, and the nylon wipes clean if a bottle leaks. It won't hold a rolled mat, so pair it with a mat strap if you bring your own. It has two interior slip pockets, two exterior side pockets and a zip closure. This listing is the Cement colorway, sold by Zappos (an Amazon company).",
    affiliateUrl: "https://www.amazon.com/dp/B0FR9ZHQKF?tag=pilatescollective-20",
    tag: "Designer",
  },
  {
    rank: "02",
    name: "Marc Jacobs The Large Puffy Tote",
    price: "$278.00",
    verdict: "Best Statement Bag",
    description: "Marc Jacobs' The Tote is one of the most recognizable carryalls of the decade, and the Puffy version is the light, padded-nylon take that suits a studio day. It measures 15 × 12.5 × 7 inches, deeper than most totes, so a folded towel, trainers and a change of clothes fit without a fight, and it weighs just 13 oz. The branding is unmistakable, which is either the point or not your style. It has two interior slip pockets, two exterior side pockets and a zip closure. This listing is the Cement colorway, sold by Zappos (an Amazon company).",
    affiliateUrl: "https://www.amazon.com/dp/B0GMX15F1R?tag=pilatescollective-20",
    tag: "Statement",
  },
  {
    rank: "03",
    name: "Varley Montlake Club Duffle",
    price: "$209.00",
    verdict: "Best Studio-to-Street Duffle",
    description: "Varley's Montlake Club Duffle is the studio bag from the brand that dresses so many reformer regulars: structured, with leather trim, gold-tone hardware and retro contrast stripes, sized at 17.25 × 15 × 7 inches to hold a full Pilates kit plus shoes. It is currently out of stock on Amazon, so this link searches Amazon for the Varley bags that are available; the Montlake can also be bought direct from Varley.",
    affiliateUrl: "https://www.amazon.com/dp/B0GGGLLGG1?tag=pilatescollective-20",
    tag: "Studio-to-Street",
  },
  {
    rank: "04",
    name: "Herschel Novel Duffle (43L)",
    price: "$110.00",
    verdict: "Best Accessible Luxury",
    description: "The Novel is Herschel's signature duffle, and its best feature for Pilates is the separate zippered shoe compartment in the end panel, which keeps trainers and damp kit away from clean clothes. The 43-liter body (20.5 × 11.75 × 11 inches) is roomy enough for a weekend, the 600D fabric is made from recycled polyester, and the zips are waterproof. Clean, low-key styling with vegan leather handles. Sold and shipped by Amazon.",
    affiliateUrl: "https://www.amazon.com/dp/B0C3B2TWFN?tag=pilatescollective-20",
    tag: "Best Value",
  },
  {
    rank: "05",
    name: "Stoney Clover Lane Clear Pouchette Crossbody",
    price: "$78",
    verdict: "Best Compact Bag",
    description: "Stoney Clover Lane's Clear Pouchette has become one of the most-photographed small bags in studio changing rooms, and it's sold direct by Amazon.com. Clear vinyl with a PU leather trim holds a phone, keys, cards and grip socks so you can see what's inside at a glance, and the adjustable, removable crossbody strap (42–46.5 inches) means it also works as a top-handle pouch. A zipper-and-snap closure keeps it secure on the move to class.",
    affiliateUrl: "https://www.amazon.com/dp/B0D5P7569S?tag=pilatescollective-20",
    tag: "Compact",
  },
  {
    rank: "06",
    name: "BAGGU Cloud Bag",
    price: "$62",
    verdict: "Best Lightweight Carryall",
    description: "BAGGU's puffy nylon Cloud Bag is light, squashy and surprisingly roomy (12.75 × 13.75 × 8 inches), with a top zip and an exterior pocket. It's big enough for a studio change of clothes and a towel, and when you don't need it, it packs into its own detachable interior pouch. The colors are the fun part. Sold by BAGGU on Amazon.",
    affiliateUrl: "https://www.amazon.com/dp/B08JYLLYS6?tag=pilatescollective-20",
    tag: "Lightweight",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Best Designer & Luxury Pilates Bags (2026)",
      description: "The finest bags for Pilates practitioners: compared for structure, capacity, and studio-to-life versatility.",
      url: "https://pilatescollectiveclub.com/blog/best-designer-pilates-bag",
      datePublished: "2026-07-06",
      dateModified: "2026-10-20",
      image: "https://pilatescollectiveclub.com/pictures/stitch-studio-changing-area.png",
      author: { "@type": "Organization", name: "Pilates Collective Club", url: "https://pilatescollectiveclub.com" },
      publisher: { "@type": "Organization", name: "Pilates Collective Club", logo: { "@type": "ImageObject", url: "https://pilatescollectiveclub.com/logo.png" } },
      mainEntityOfPage: "https://pilatescollectiveclub.com/blog/best-designer-pilates-bag",
    },
    {
      "@type": "ItemList",
      name: "Best Designer & Luxury Pilates Bags",
      numberOfItems: 6,
      itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: p.affiliateUrl })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pilatescollectiveclub.com" },
        { "@type": "ListItem", position: 2, name: "Journal", item: "https://pilatescollectiveclub.com/blog" },
        { "@type": "ListItem", position: 3, name: "Best Designer & Luxury Pilates Bags", item: "https://pilatescollectiveclub.com/blog/best-designer-pilates-bag" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "What should a luxury Pilates bag include?", acceptedAnswer: { "@type": "Answer", text: "A well-designed luxury Pilates bag should have: a main compartment large enough for a rolled mat (or a separate mat sleeve), a separated shoe or wet-kit pocket, internal pockets for keys, card, and phone, water-resistant base material, and a strap configuration comfortable enough for a 20-minute walk to the studio. Bonus: a towel loop, external water bottle pocket, and a padded shoulder strap." } },
        { "@type": "Question", name: "Is a luxury gym bag a worthwhile investment for Pilates?", acceptedAnswer: { "@type": "Answer", text: "Yes, in the same way that a quality mat or legging is worthwhile. A luxury bag made from quality materials will outlast three or four budget alternatives, meaning the cost per year of ownership is comparable or lower. More importantly, a bag you love using reinforces the ritual and intentionality that makes a regular Pilates practice sustainable." } },
        { "@type": "Question", name: "Which designer brands make the best Pilates bags?", acceptedAnswer: { "@type": "Answer", text: "Varley makes the most studio-specific luxury bags, like the Montlake Club Duffle. For fashion-house credibility, Tory Burch's nylon Ella Tote and Marc Jacobs' The Tote are the two designer carryalls you'll see most in studio changing rooms. Herschel's Novel Duffle is the best value, thanks to its separate shoe compartment, and Stoney Clover Lane's Clear Pouchette has become one of the most popular small bags for class." } },
      ],
    },
  ],
};

const FAQS = [
  { q: "What should a luxury Pilates bag include?", a: "A well-designed luxury Pilates bag should have: a main compartment large enough for a rolled mat (or a separate mat sleeve), a separated shoe or wet-kit pocket, internal pockets for keys, card, and phone, water-resistant base material, and a strap configuration comfortable enough for a 20-minute walk to the studio. Bonus: a towel loop, external water bottle pocket, and a padded shoulder strap." },
  { q: "Is a luxury gym bag a worthwhile investment for Pilates?", a: "Yes, in the same way that a quality mat or legging is worthwhile. A luxury bag made from quality materials will outlast three or four budget alternatives, meaning the cost per year of ownership is comparable or lower. More importantly, a bag you love using reinforces the ritual and intentionality that makes a regular Pilates practice sustainable." },
  { q: "Which designer brands make the best Pilates bags?", a: "Varley makes the most studio-specific luxury bags, like the Montlake Club Duffle. For fashion-house credibility, Tory Burch's nylon Ella Tote and Marc Jacobs' The Tote are the two designer carryalls you'll see most in studio changing rooms. Herschel's Novel Duffle is the best value, thanks to its separate shoe compartment, and Stoney Clover Lane's Clear Pouchette has become one of the most popular small bags for class." },
];

const QP_NOTES = ["Best Designer Tote", "Best Statement Bag", "Best Studio-to-Street Duffle", "Best Accessible Luxury", "Best Compact Bag", "Best Lightweight Carryall"];

const ITEM_LIST = productItemList("Best Designer & Luxury Pilates Bags (2026)", PRODUCTS.filter((pr) => /amazon\.[a-z.]+\/dp\//.test(pr.affiliateUrl)).map((pr) => ({ name: pr.name, description: pr.description, price: pr.price, url: pr.affiliateUrl })));

export default function BestDesignerPilatesBagPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml({ "@context": "https://schema.org", ...ITEM_LIST }) }} />
      <Header />
      <main>
        <section className="r-ah r-ah-legacy">
          <div className="r-wrap">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[12.5px] font-bold" style={{ color: "#0a0a0a" }}>Studio Essentials</span>
              <span style={{ color: "#9a9490" }}>·</span>
              <span className="text-[12.5px] font-bold" style={{ color: "#3a3530" }}>Bags</span>
            </div>
            <h1 className="mb-6 r-d r-h1">
              Best Designer &amp; Luxury<br /><span style={{ color: "#a98a5f" }}>Pilates Bags (2026)</span>
            </h1>
            <p className="text-base mb-6" style={{ color: "#6f6964" }}>Prices checked December 14, 2026 · 9 min read</p>
            <TopPick name={PRODUCTS[0].name} price={PRODUCTS[0].price} note={QP_NOTES[0]} url={PRODUCTS[0].affiliateUrl} />
            <div className="w-16 h-px mb-8" style={{ backgroundColor: "#ddd6cc" }} />
            <p className="text-lg leading-relaxed mb-4" style={{ color: "#3a3530" }}>
              The bag you carry to the studio is the first and last impression of your practice. For practitioners who have invested in premium kit, a considered bag completes the picture, and the right one transitions from studio changing room to board meeting without drawing a second glance.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: "#3a3530" }}>
              We assessed six luxury and designer options for functional design, material quality, interior organization, and the intangible quality of a bag that looks expensive without announcing itself.
            </p>
          </div>
        </section>

        <section className="px-6 mb-8">
          <div className="max-w-5xl mx-auto">
            <div className="pcc-city-hero-image relative r-ah-img">
              <Image src="/pictures/stitch-studio-changing-area.png" alt="Best Designer Pilates Bags 2026" fill className="object-cover" priority />
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="max-w-3xl mx-auto">

            <QuickPicks className="mb-6 mt-4" picks={PRODUCTS.map((pr, i) => ({ name: pr.name, price: pr.price, url: pr.affiliateUrl, note: QP_NOTES[i] }))} />
            <AffiliateNote>Some links on this page go to Amazon. We earn a small commission on qualifying purchases.</AffiliateNote>

            <div className="mb-16">
              <p className="text-[12.5px] font-bold mb-10" style={{ color: "#0a0a0a" }}>6 Bags · Compared</p>
              <div className="space-y-10">
                {PRODUCTS.map((p) => (
                  <div key={p.name}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl r-hx" style={{ color: "#9a9490" }}>{p.rank}</span>
                      <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={{ backgroundColor: "#ede9e3", color: "#0a0a0a" }}>{p.verdict}</span>
                    </div>
                    <ProductCard name={p.name} description={p.description} price={p.price} affiliateUrl={p.affiliateUrl} ctaLabel="Shop Now →" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="mb-8 r-d r-h2">Frequently asked questions</h2>
              <div className="space-y-6">
                {FAQS.map((item) => (
                  <div key={item.q} className="rounded-2xl p-6" style={{ backgroundColor: "#ede9e3" }}>
                    <p className="text-base mb-2 r-hx" style={{ color: "#0a0a0a" }}>{item.q}</p>
                    <p className="text-base leading-relaxed" style={{ color: "#3a3530" }}>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-8 r-d r-h2">Further reading</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <ArticleCard title="Best Pilates Studio Bag for Women" excerpt="The full bag roundup: totes, duffles, and backpacks for every budget and studio type." href="/blog/best-pilates-studio-bag-women" category="Studio Essentials" readTime="8 min" imageUrl="/pictures/stitch-studio-changing-area.png" />
                <ArticleCard title="Best Luxury Pilates Leggings (2026)" excerpt="Wolford, Splits59, Varley, and Alo Yoga: the investment-grade leggings for serious practitioners." href="/blog/best-luxury-pilates-leggings" category="Clothing" readTime="10 min" imageUrl="/pictures/stitch-retail-activewear.png" />
                <ArticleCard title="Best Pilates Bag (2026): Studio & Mat Totes Reviewed" excerpt="The best bags for Pilates, mat totes, studio bags, and gym-to-work options reviewed for size, mat fit, material…" href="/blog/best-pilates-bag" category="Guide" readTime="7 min read" imageUrl="/pictures/jessica-streser-5ai6kpW4NOw-unsplash.jpg" />
                <ArticleCard title="Pilates Essentials (2026): Every Must-Have in One List" excerpt="Every Pilates must-have on one page, best, budget and splurge picks, verified in-stock prices, and what the full…" href="/blog/pilates-essentials" category="Guide" readTime="12 min read" imageUrl="/pictures/stitch-pilates-essentials-logbook.png" />
                <ArticleCard title="Best Pilates Mat (2026): 7 Verified Picks" excerpt="5 verified, in-stock Pilates mats on Amazon, from thickness tiers to alignment lines and eco-friendlier TPE, led…" href="/blog/best-pilates-mat" category="Guide" readTime="8 min read" imageUrl="/pictures/dane-wetton-t1NEMSm1rgI-unsplash.jpg" />
              </div>
            </div>
          </div>
        </section>

        <CTASection title="Find Your Studio" subtitle="Discover the world's finest Pilates and reformer studios." showSearch searchPlaceholder="Search by city or neighborhood..." />
      </main>
      <Footer />
    </>
  );
}
