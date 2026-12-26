import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AffiliateNote from "@/components/AffiliateNote";
import ArticleCard from "@/components/ArticleCard";
import CTASection from "@/components/CTASection";
import { SaleCard } from "@/components/WinterSale";
import { jsonLdHtml } from "@/lib/schema";
import { winterSaleState } from "@/lib/seasonalGuides";
import { checkedLabel, getWinterSale } from "@/lib/winterSale";

// Evergreen Winter Sale hub: the same URL every winter. Prices are read from the Amazon
// Creators API when the page is regenerated (every three hours at most, and by a daily cron).
export const revalidate = 10800;

const URL = "https://pilatescollectiveclub.com/winter-sale";
const SHARE_IMAGE = "https://pilatescollectiveclub.com/pictures/stitch-reformer-morning-light.png";

const GUIDES = [
  { title: "Best Pilates Reformers Under $3,000", excerpt: "Home reformers compared by frame, springs and footprint.", href: "/blog/best-pilates-reformer-under-3000", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Reformers", readTime: "12 min read" },
  { title: "Best Pilates Reformer Brands", excerpt: "Balanced Body, Merrithew, Align-Pilates and Gratz compared.", href: "/blog/best-pilates-reformer-brands", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Reformers", readTime: "12 min read" },
  { title: "How Much Does Lagree Cost?", excerpt: "Class, membership and home machine prices.", href: "/blog/how-much-does-lagree-cost", imageUrl: "/pictures/stitch-studio-reception.png", category: "Lagree", readTime: "9 min read" },
  { title: "How Often Should You Do Lagree?", excerpt: "A weekly schedule by level, with rest days.", href: "/blog/how-often-should-you-do-lagree", imageUrl: "/pictures/stitch-studio-bench-towels.png", category: "Lagree", readTime: "9 min read" },
  { title: "Lagree vs Barre", excerpt: "Machine and springs or barre and bodyweight.", href: "/blog/lagree-vs-barre", imageUrl: "/pictures/stitch-studio-round-mirror.png", category: "Lagree", readTime: "10 min read" },
  { title: "Lagree Fitness: The Brand Guide", excerpt: "The method, the machines and the studios.", href: "/blog/lagree-fitness", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Lagree", readTime: "12 min read" },
  { title: "Best Megaformer Machine", excerpt: "Lagree's machines and the studio-grade alternatives.", href: "/blog/best-megaformer-machine", imageUrl: "/pictures/stitch-reformers-aerial-row.png", category: "Lagree", readTime: "11 min read" },
];

const FAQS = [
  { q: "How are the products on this page chosen?", a: "They come from the home Pilates and Lagree gear our guides already cover. During the sale a product is shown only while Amazon's own product data reports it in stock, with a current price and a reference price that is at least 10% higher. We keep to established brands sold by Amazon or by the brand itself." },
  { q: "How often are the prices updated?", a: "The page reads prices from Amazon several times a day, and the time of the last check is printed above the products. If a price is more than 24 hours old, the page hides it and shows \"Check price on Amazon\" instead. The price on Amazon's own page is always the one you pay." },
  { q: "What does the crossed-out price mean?", a: "It is the reference price Amazon reports for that listing. \"List price\" is the manufacturer's suggested price. \"Was\" is a recent price on Amazon. We print whichever one Amazon returns, with its label, and the percentage is Amazon's figure, not ours." },
  { q: "What do I need to start Pilates at home in January?", a: "A mat is enough for mat Pilates. A small ball, a pair of light hand weights and a set of bands add variety for little money. Grip socks matter if you are also booking studio classes. A reformer is optional and a much bigger decision: our guide to reformers under $3,000 compares the home machines." },
  { q: "Why is there no Lagree machine on this page?", a: "The Micro by Lagree Fitness showed no saving against a reference price on Amazon when we built this page on December 26, 2026, so it does not qualify. Our Lagree cost guide lists its regular price." },
];

const ON_INTRO = "January is when a lot of people book a first reformer or Lagree class, or clear a corner at home to practice in. These are the pieces of home Pilates and Lagree kit from our guides that Amazon lists below their reference price right now, from a folding reformer to a $9 ball.";
const ENDED_LINE = "The Winter Sale is over. These are the same picks at their current Amazon prices.";
const OFF_LINE = "No sale is running right now. These are our picks for starting a home Pilates or Lagree practice, at their current Amazon prices.";

export function generateMetadata(): Metadata {
  const on = winterSaleState() === "on";
  const title = on ? "Winter Sale: Home Pilates and Lagree Gear on Sale at Amazon" : "Winter Sale: Home Pilates and Lagree Picks";
  const description = on
    ? "Home Pilates and Lagree gear on sale at Amazon now: reformers, mats, grip socks, weights and recovery tools, with current and reference prices."
    : "Our picks for starting a home Pilates or Lagree practice: reformers, mats, grip socks, weights and recovery tools, with current Amazon prices.";
  return {
    title,
    description,
    alternates: { canonical: URL },
    openGraph: { title, description, type: "website", url: URL, images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: "A Pilates reformer in morning light" }] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

const h2Style = { color: "#0a0a0a" };
const bodyStyle = { color: "#3a3530" };

export default async function WinterSalePage() {
  const data = await getWinterSale();
  const state = winterSaleState();
  // On sale: only picks with a real saving. Otherwise: the same picks, current prices, no sale claims.
  const on = state === "on" && data.onSale.length > 0;
  const items = on ? data.onSale : data.inStock;
  const notOnLine = state === "ended" ? ENDED_LINE : state === "off" ? OFF_LINE : "None of our picks shows a saving on Amazon right now. Here they are at their current prices.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${URL}/#webpage`,
        "url": URL,
        "name": on ? "Winter Sale: Home Pilates and Lagree Gear on Sale at Amazon" : "Winter Sale: Home Pilates and Lagree Picks",
        "isPartOf": { "@id": "https://pilatescollectiveclub.com/#website" },
        "publisher": { "@id": "https://pilatescollectiveclub.com/#organization" },
        "dateModified": new Date(data.checkedAt).toISOString(),
        "inLanguage": "en-US",
      },
      {
        "@type": "ItemList",
        "name": "Winter Sale picks",
        "numberOfItems": items.length,
        "itemListElement": items.map((it, i) => ({ "@type": "ListItem", "position": i + 1, "name": it.name, "url": it.url })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://pilatescollectiveclub.com" },
          { "@type": "ListItem", "position": 2, "name": "Winter Sale", "item": URL },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": FAQS.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <Header />
      <main>
        <section className="r-ah r-ah-legacy">
          <div className="r-wrap">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[12.5px] font-bold" style={{ color: "#0a0a0a" }}>Winter Sale</span>
              <span style={{ color: "#9a9490" }}>·</span>
              <span className="text-[12.5px] font-bold" style={bodyStyle}>Home practice</span>
            </div>
            <h1 className="mb-6 r-d r-h1">
              Winter Sale<br />
              <span style={{ color: "#a98a5f" }}>
                {on ? (
                  <>
                    <span className="ws-only">Home Pilates and Lagree Gear on Sale at Amazon</span>
                    <span className="ws-ended-only">Home Pilates and Lagree Picks</span>
                  </>
                ) : "Home Pilates and Lagree Picks"}
              </span>
            </h1>
            <p className="text-base mb-6" style={{ color: "#6f6964" }}>Prices checked {checkedLabel(data.checkedAt)}</p>
            <div className="w-16 h-px mb-8" style={{ backgroundColor: "#ddd6cc" }} />
            {on ? (
              <>
                <p className="ws-only text-lg leading-relaxed mb-5" style={{ ...bodyStyle, fontWeight: 300 }}>{ON_INTRO}</p>
                <p className="ws-ended-only text-lg leading-relaxed mb-5" style={{ ...bodyStyle, fontWeight: 300 }}>{ENDED_LINE}</p>
                <p className="ws-only text-base leading-relaxed mb-5" style={bodyStyle}>
                  Every price below is read from Amazon&apos;s product data, and a product leaves this page when its saving or its stock goes.
                </p>
              </>
            ) : (
              <p className="text-lg leading-relaxed mb-5" style={{ ...bodyStyle, fontWeight: 300 }}>{notOnLine}</p>
            )}
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="max-w-3xl mx-auto">
            <AffiliateNote className="mb-10 mt-4">
              Some links on this page are affiliate links: we earn a small commission on qualifying purchases at no extra cost to you. Specifications are taken from each product&apos;s listing, not from our own testing. Prices and availability are those Amazon reported at the time shown above and can change.
            </AffiliateNote>

            <div className="mb-16">
              <h2 className="mb-8 r-d r-h2" style={h2Style}>
                {on ? (
                  <>
                    <span className="ws-only">On sale now</span>
                    <span className="ws-ended-only">The picks</span>
                  </>
                ) : "The picks"}
              </h2>
              <div className="space-y-12">
                {items.map((it) => <SaleCard key={it.asin} item={it} checkedAt={data.checkedAt} showSaving={on} />)}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="mb-6 r-d r-h2" style={h2Style}>Is this a good price?</h2>
              <p className="text-base leading-relaxed mb-4" style={bodyStyle}>
                A crossed-out price is only as useful as what it is compared with. Amazon reports two kinds of reference price, and we print the one it returns with its label. &quot;List price&quot; is the manufacturer&apos;s suggested price, which a product may not have sold at for long. &quot;Was&quot; is a recent price on Amazon, so it is the tighter comparison.
              </p>
              <p className="text-base leading-relaxed mb-4" style={bodyStyle}>
                We cannot tell you whether any of these is the lowest price a product has had: Amazon&apos;s data does not include price history, and we will not guess. What you can check yourself is simple. For a reformer, compare the sale price with the machines in our <Link href="/blog/best-pilates-reformer-under-3000" style={{ color: "#0a0a0a", textDecoration: "underline" }}>guide to reformers under $3,000</Link>, measure the floor space, and read the return terms on the listing before you order something that ships in several boxes.
              </p>
              <p className="text-base leading-relaxed mb-4" style={bodyStyle}>
                For the small items, the saving is a few dollars either way, so buy what you will use this month. A mat and a pair of grip socks get you through a first class; the rest can wait until you know what your routine looks like.
              </p>
            </div>

            <div className="mb-16">
              <h2 className="mb-8 r-d r-h2" style={h2Style}>Guides to read before you buy</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {GUIDES.map((g) => (
                  <ArticleCard key={g.href} title={g.title} excerpt={g.excerpt} href={g.href} category={g.category} readTime={g.readTime} imageUrl={g.imageUrl} />
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="mb-8 r-d r-h2" style={h2Style}>Frequently asked questions</h2>
              <div className="space-y-6">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl p-6" style={{ backgroundColor: "#ede9e3" }}>
                    <h3 className="text-base mb-2 r-hx" style={{ color: "#0a0a0a" }}>{f.q}</h3>
                    <p className="text-base leading-relaxed" style={bodyStyle}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection title="Find a studio near you" subtitle="Use our city guides to compare Pilates and Lagree studios." />
      </main>
      <Footer />
    </>
  );
}
