import Image from "next/image";
import Link from "next/link";
import AffiliateNote from "@/components/AffiliateNote";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ArticleCard from "@/components/ArticleCard";
import CTASection from "@/components/CTASection";
import QuickPicks from "@/components/QuickPicks";
import TopPick from "@/components/TopPick";
import { jsonLdHtml } from "@/lib/schema";
import ChristmasHub, { isChristmasGuide } from "@/components/ChristmasHub";
import { BF_DATES, BF_DEALS_END, BF_GUIDES, POST_SALE_CHECKED, POST_SALE_CHECKED_ISO } from "@/lib/blackFriday";
import { CM_DATE, CM_GUIDES, XMAS_DATE, XMAS_GUIDES, SEASONAL_PRICES_CHECKED, SEASONAL_PRICES_CHECKED_ISO } from "@/lib/seasonalGuides";

export type DealItem = {
  asin: string;
  name: string;
  price: string;
  badge: string;
  note: string;
  lowStock?: boolean;
  /** Amazon's comparison price, from the Creators API: "List" (list price) or "Was" (recent price). */
  wasPrice?: string;
  wasLabel?: "List" | "Was";
  /** Percent off the comparison price, as Amazon reports it. */
  pctOff?: number;
  /** True when Amazon badges the listing as an event deal ("Black Friday Deal" until November 27, "Cyber Monday Deal" after). */
  amazonDeal?: boolean;
  /** Record of the item's Amazon event price during the 2026 Black Friday and Cyber Monday sale (ended November 30). */
  sale2026?: { price: string; pct?: number };
  /** Amazon showed the listing as out of stock at the last check. */
  unavailable?: boolean;
};

export type DealSection = {
  id: string;
  title: string;
  intro: string;
  items: DealItem[];
};

export type DealsGuideProps = {
  slug: string;
  title: string;
  description: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  readTime: string;
  heroImage: string;
  heroAlt: string;
  intro: string;
  sections: DealSection[];
  watchFor: { h: string; b: string }[];
  faqs: { q: string; a: string }[];
  guides?: { label: string; href: string }[];
  ctaPlaceholder?: string;
  season?: "black-friday" | "cyber-monday" | "christmas";
  datePublished?: string;
};

type Related = { href: string; title: string; excerpt: string; imageUrl: string; group: string };

// Per-season wording. Black Friday keeps the original copy and dates.
const SEASONS = {
  "black-friday": {
    label: "Black Friday and Cyber Monday 2026",
    checked: POST_SALE_CHECKED,
    checkedIso: POST_SALE_CHECKED_ISO,
    disclaimer: `*Product links go to Amazon, where we earn a small commission on qualifying purchases at no extra cost to you. Prices are Amazon's regular prices on ${POST_SALE_CHECKED}, after the Black Friday and Cyber Monday sale ended. Where an item was on an Amazon event deal, its 2026 sale price is shown for reference and is no longer available.`,
    dates: [{ label: "Black Friday", value: BF_DATES.blackFriday }, { label: "Sale ended", value: BF_DEALS_END }],
    listLabel: "Prices at a glance",
    cta: "Check price →",
    ended: true,
    tipsHeading: "How to tell a real Black Friday or Cyber Monday deal",
    relatedHeading: "More Black Friday and Cyber Monday 2026 guides",
    related: BF_GUIDES as Related[],
    cardDate: "November 2026",
    section: "Deals",
  },
  "cyber-monday": {
    label: "Cyber Monday 2026",
    checked: POST_SALE_CHECKED,
    checkedIso: POST_SALE_CHECKED_ISO,
    disclaimer: `*Product links go to Amazon, where we earn a small commission on qualifying purchases at no extra cost to you. Prices are Amazon's regular prices on ${POST_SALE_CHECKED}, after the Black Friday and Cyber Monday sale ended. Where an item was on an Amazon event deal, its 2026 sale price is shown for reference and is no longer available.`,
    dates: [{ label: "Black Friday", value: BF_DATES.blackFriday }, { label: "Sale ended", value: BF_DEALS_END }],
    listLabel: "Prices at a glance",
    cta: "Check price →",
    ended: true,
    tipsHeading: "How to tell a real Cyber Monday deal",
    relatedHeading: "More Cyber Monday 2026 guides",
    related: [...CM_GUIDES, ...BF_GUIDES.slice(0, 2)] as Related[],
    cardDate: "November 2026",
    section: "Deals",
  },
  christmas: {
    label: "Christmas 2026",
    checked: SEASONAL_PRICES_CHECKED,
    checkedIso: SEASONAL_PRICES_CHECKED_ISO,
    disclaimer: "*Product links go to Amazon, where we earn a small commission on qualifying purchases at no extra cost to you. Prices are today's Amazon prices and can change; we will refresh them ahead of the holidays.",
    dates: [{ label: "Cyber Monday", value: CM_DATE }, { label: "Christmas Day", value: XMAS_DATE }],
    listLabel: "The gift list at a glance",
    cta: "Shop Now →",
    tipsHeading: "How to choose a Pilates gift",
    relatedHeading: "More Pilates gift guides",
    related: XMAS_GUIDES as Related[],
    maxRelated: 6,
    cardDate: "December 2026",
    section: "Gift Guides",
    ended: false,
  },
} as const;

const SITE = "https://pilatescollectiveclub.com";
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

// "$11.13 (List $19.99)": the comparison price is shown only when Amazon reports one.
const priceLabel = (p: DealItem) => (p.wasPrice ? `${p.price} (${p.wasLabel ?? "List"} ${p.wasPrice})` : p.price);
// Amazon's deal badge and the saving, as Amazon reports them; null when the item is not discounted.
const dealLabel = (p: DealItem) =>
  p.amazonDeal ? `Cyber Monday Deal${p.pctOff ? ` · ${p.pctOff}% off` : ""}` : p.pctOff && p.pctOff >= 10 ? `${p.pctOff}% off ${p.wasLabel === "Was" ? "recent price" : "list price"}` : null;
// After the event: what the item cost during the 2026 sale, as a record.
const saleRecord = (p: DealItem) => (p.sale2026 ? `2026 sale price: ${p.sale2026.price}${p.sale2026.pct ? ` (${p.sale2026.pct}% off)` : ""}` : null);
const stockNote = (p: DealItem) => (p.unavailable ? "Out of stock on Amazon" : null);
const itemNote = (p: DealItem) => [dealLabel(p), saleRecord(p), stockNote(p), p.badge].filter(Boolean).join(" · ");

const eyebrowStyle = { color: "#0a0a0a" };
const bodyStyle = { color: "#3a3530" };
const h2Style = { color: "#0a0a0a" };
const inlineLinkStyle = { color: "#0a0a0a", textDecoration: "underline" };
const chipStyle = { backgroundColor: "#ede9e3", color: "#0a0a0a" };
const cardStyle = { backgroundColor: "#ede9e3" };
const dealChipStyle = { backgroundColor: "#0a0a0a", color: "#ffffff" };

export default function DealsGuide(props: DealsGuideProps) {
  const pageUrl = `${SITE}/blog/${props.slug}`;
  const heroUrl = `${SITE}${props.heroImage}`;
  const allItems = props.sections.flatMap((s) => s.items);
  const season = SEASONS[props.season ?? "black-friday"];
  const related = season.related.filter((g) => g.href !== `/blog/${props.slug}`).slice(0, "maxRelated" in season ? season.maxRelated : undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}/#article`,
        "headline": props.title,
        "description": props.description,
        "image": { "@type": "ImageObject", "url": heroUrl, "width": 1200, "height": 630 },
        "author": { "@type": "Organization", "@id": `${SITE}/#organization`, "name": "Pilates Collective Club", "url": SITE },
        "publisher": {
          "@type": "Organization",
          "@id": `${SITE}/#organization`,
          "name": "Pilates Collective Club",
          "logo": { "@type": "ImageObject", "url": `${SITE}/pictures/pcc-logo.png` },
        },
        "datePublished": props.datePublished ?? "2026-10-10",
        "dateModified": season.checkedIso,
        "url": pageUrl,
        "mainEntityOfPage": pageUrl,
        "articleSection": season.section,
        "inLanguage": "en-US",
      },
      {
        "@type": "ItemList",
        "name": props.title,
        "numberOfItems": allItems.length,
        "itemListElement": allItems.map((p, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "item": {
            "@type": "Product",
            "name": p.name,
            "description": p.note,
            "offers": { "@type": "Offer", "priceCurrency": "USD", "price": p.price, "availability": p.unavailable ? "https://schema.org/OutOfStock" : p.lowStock ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock", "url": amz(p.asin) },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE}/blog` },
          { "@type": "ListItem", "position": 3, "name": props.breadcrumb, "item": pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "mainEntity": props.faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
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
              <span className="text-[12.5px] font-bold" style={eyebrowStyle}>{season.label}</span>
              <span style={{ color: "#9a9490" }}>·</span>
              <span className="text-[12.5px] font-bold" style={{ color: "#3a3530" }}>{props.eyebrow}</span>
            </div>
            <h1 className="mb-6 r-d r-h1">
              {props.h1}<br /><span style={{ color: "#a98a5f" }}>{props.h1Accent}</span>
            </h1>
            <p className="text-base mb-6" style={{ color: "#6f6964" }}>Prices checked {season.checked} · {props.readTime}</p>
            {allItems[0] && (
              <TopPick label="Top pick" name={allItems[0].name} price={priceLabel(allItems[0])} note={itemNote(allItems[0])} url={amz(allItems[0].asin)} cta={season.cta} />
            )}
            <div className="w-16 h-px mb-8" style={{ backgroundColor: "#ddd6cc" }} />
            {season.ended && (
              <div className="rounded-2xl p-5 mb-8" style={{ backgroundColor: "#0a0a0a" }} data-sale-ended>
                <p className="text-[12.5px] font-bold mb-2" style={{ color: "#c5a882" }}>The 2026 sale has ended</p>
                <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                  Amazon&apos;s Black Friday and Cyber Monday deals ended on {BF_DEALS_END}. Prices on this page are Amazon&apos;s regular prices, checked on {season.checked}. Where an item was on a deal, we show its 2026 sale price as a record of what a good price looks like. Shopping for the holidays? See our{" "}
                  <Link href="/blog/best-pilates-christmas-gifts" style={{ color: "#ffffff", textDecoration: "underline" }}>Christmas gift guides</Link>.
                </p>
              </div>
            )}
            <p className="text-lg leading-relaxed" style={{ color: "#3a3530" }}>{props.intro}</p>
          </div>
        </section>

        <section className="px-6 mb-8">
          <div className="max-w-5xl mx-auto">
            <div className="pcc-city-hero-image relative r-ah-img">
              <Image src={props.heroImage} alt={props.heroAlt} fill className="object-cover" priority />
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="max-w-3xl mx-auto">

            {/* Key dates */}
            <div className="mb-12 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                ...season.dates,
                { label: "Prices checked", value: season.checked },
              ].map((d) => (
                <div key={d.label} className="rounded-2xl p-4" style={{ backgroundColor: "#ede9e3" }}>
                  <p className="text-[12.5px] font-bold mb-1" style={eyebrowStyle}>{d.label}</p>
                  <p className="text-base font-semibold" style={{ color: "#0a0a0a" }}>{d.value}</p>
                </div>
              ))}
            </div>

            {/* Watchlist */}
            <QuickPicks className="mb-6" title={season.listLabel} picks={allItems.map((p) => ({ name: p.name, price: p.price, url: amz(p.asin), note: itemNote(p), cta: season.cta }))} />
            <AffiliateNote className="mb-16">{season.disclaimer.replace(/^\*/, "")}</AffiliateNote>

            {/* Sections */}
            {props.sections.map((s) => (
              <div key={s.id} id={s.id} className="mb-16 scroll-mt-28">
                <div className="flex items-center gap-4 mb-8">
                  <p className="text-[12.5px] font-bold shrink-0" style={eyebrowStyle}>{s.title}</p>
                  <div className="flex-1 h-px" style={{ backgroundColor: "#ddd6cc" }} />
                </div>
                <h2 className="mb-4 r-d r-h2" style={h2Style}>{s.title}</h2>
                <p className="text-base leading-relaxed mb-8" style={bodyStyle}>{s.intro}</p>
                <div className="space-y-8">
                  {s.items.map((p) => (
                    <div key={p.asin}>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={chipStyle}>{p.badge}</span>
                        {dealLabel(p) && <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={dealChipStyle}>{dealLabel(p)}</span>}
                        {saleRecord(p) && <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={{ border: "1px solid #c9c0b4", color: "#3a3530" }}>{saleRecord(p)}</span>}
                        {stockNote(p) && <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={{ border: "1px solid #c9c0b4", color: "#6f6964" }}>{stockNote(p)}</span>}
                      </div>
                      <ProductCard name={p.name} description={p.note} price={priceLabel(p)} affiliateUrl={amz(p.asin)} ctaLabel={season.ended ? "Check price →" : "Shop Now →"} showStatus={false} />
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* How to judge a deal */}
            <div className="mb-16 rounded-2xl p-6 md:p-8" style={{ backgroundColor: "#ede9e3" }}>
              <p className="text-[12.5px] font-bold mb-3" style={eyebrowStyle}>Before you buy</p>
              <h2 className="mb-4 r-d r-h2" style={h2Style}>{season.tipsHeading}</h2>
              <ul className="space-y-3">
                {props.watchFor.map((w) => (
                  <li key={w.h} className="text-base leading-relaxed" style={bodyStyle}>
                    <span className="font-semibold" style={{ color: "#0a0a0a" }}>{w.h}</span> {w.b}
                  </li>
                ))}
              </ul>
              {props.guides && props.guides.length > 0 && (
                <p className="text-base leading-relaxed mt-5" style={bodyStyle}>
                  Full reviews behind these picks:{" "}
                  {props.guides.map((g, i) => (
                    <span key={g.href}>
                      {i > 0 && ", "}
                      <Link href={g.href} style={inlineLinkStyle}>{g.label}</Link>
                    </span>
                  ))}
                  .
                </p>
              )}
            </div>

            {isChristmasGuide(props.slug) && <ChristmasHub currentSlug={props.slug} heading="More Christmas gift guides" />}

            {/* FAQ */}
            <div className="mb-16">
              <h2 className="mb-8 r-d r-h2" style={h2Style}>Frequently asked questions</h2>
              <div className="space-y-6">
                {props.faqs.map((item) => (
                  <div key={item.q} className="rounded-xl p-6" style={cardStyle}>
                    <h3 className="text-base mb-2 r-hx" style={{ color: "#0a0a0a" }}>{item.q}</h3>
                    <p className="text-base leading-relaxed" style={bodyStyle}>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* All Black Friday guides */}
            <div>
              <h2 className="mb-8 r-d r-h2" style={h2Style}>{season.relatedHeading}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((g) => (
                  <ArticleCard key={g.href} title={g.title} excerpt={g.excerpt} href={g.href} category={g.group} readTime={season.section} date={season.cardDate} imageUrl={g.imageUrl} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection title="Find a studio near you" subtitle="Use our curated city guides to find the best Pilates and Lagree studios worldwide." showSearch searchPlaceholder={props.ctaPlaceholder ?? "Ask: best reformer studios in New York…"} />
      </main>
      <Footer />
    </>
  );
}
