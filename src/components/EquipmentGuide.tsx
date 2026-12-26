import Image from "next/image";
import Link from "next/link";
import AffiliateNote from "@/components/AffiliateNote";
import { SaleGuideLink } from "@/components/WinterSale";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import CTASection from "@/components/CTASection";
import QuickPicks from "@/components/QuickPicks";
import TopPick from "@/components/TopPick";
import { jsonLdHtml } from "@/lib/schema";
import ProductCard from "@/components/ProductCard";
import ChristmasHub, { isChristmasGuide } from "@/components/ChristmasHub";

// Long-form equipment buying guide / comparison template. Pages pass data;
// this renders the layout plus Article, Product ItemList, Breadcrumb and FAQ
// structured data.

/** An optional photo shown under a prose or cards block. */
export type GuideFigure = { src: string; alt: string; caption?: string; aspect?: string; position?: string };

function Figure({ f }: { f: GuideFigure }) {
  return (
    <figure className="mt-8">
      <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: f.aspect ?? "3 / 2", backgroundColor: "#ede9e3" }}>
        <Image src={f.src} alt={f.alt} fill sizes="(max-width: 768px) 100vw, 680px" className="object-cover" style={f.position ? { objectPosition: f.position } : undefined} />
      </div>
      {f.caption && <figcaption className="text-xs mt-3" style={{ color: "#6f6964" }}>{f.caption}</figcaption>}
    </figure>
  );
}

export type GuideItem = {
  id: string;
  badge: string;
  name: string;
  brand: string;
  price: string;
  url: string;
  // "in-stock" | "low-stock" | "made-to-order" | "back-order" | "direct"
  availability: "in-stock" | "low-stock" | "made-to-order" | "back-order" | "direct" | "unavailable";
  soldBy?: string;
  specs: string[];
  body: string;
  pros?: string[];
  cons?: string[];
  ctaLabel?: string;
  /** Amazon's comparison price from the Creators API: "List" (list price) or "Was" (recent price). */
  wasPrice?: string;
  wasLabel?: "List" | "Was";
  /** Percent off the comparison price, as Amazon reports it. */
  pctOff?: number;
  /** Set when Amazon badges the listing with an event deal: the badge text and the ISO date the deal ends. */
  amazonDeal?: { badge: string; endsIso: string };
};

export type GuideBlock =
  | { kind: "prose"; id?: string; eyebrow?: string; heading: string; paragraphs: string[]; figure?: GuideFigure }
  | { kind: "products"; id: string; eyebrow?: string; heading: string; intro?: string; items: GuideItem[] }
  | { kind: "table"; id?: string; eyebrow?: string; heading: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
  | { kind: "cards"; id?: string; eyebrow?: string; heading: string; intro?: string; cards: { h: string; b: string }[]; figure?: GuideFigure }
  | { kind: "callout"; eyebrow: string; heading: string; body: string[]; dark?: boolean }
  | { kind: "steps"; id?: string; eyebrow?: string; heading: string; intro?: string; steps: { h: string; b: string }[] };

export type EquipmentGuideProps = {
  slug: string;
  title: string;
  description: string;
  breadcrumb: string;
  eyebrow: string;
  eyebrowAccent: string;
  h1: string;
  h1Accent: string;
  readTime: string;
  updatedLabel: string;
  datePublished: string;
  dateModified: string;
  heroImage: string;
  heroAlt: string;
  heroCaption?: string;
  intro: string[];
  quickPicks?: { label: string; itemId: string }[];
  blocks: GuideBlock[];
  faqs: { q: string; a: string }[];
  related: { title: string; excerpt: string; href: string; imageUrl: string; category: string; readTime: string }[];
  sources?: { label: string; url: string }[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  /** Paid partner card, shown after the quick picks and before the first section. */
  partnerEntry?: React.ReactNode;
  /** "top" (default): after the quick picks. "end": after the last section, before the FAQ. */
  partnerPosition?: "top" | "end";
  /** Replaces the standard affiliate note, e.g. a sponsorship disclosure. */
  disclosure?: React.ReactNode;
  /** CSS object-position for the hero photo. */
  heroPosition?: string;
  /** Editorial articles (explainers, comparisons): no top pick, no quick-picks list and no rank numbers on the product cards. */
  editorial?: boolean;
};

const SITE = "https://pilatescollectiveclub.com";
const eyebrowStyle = { color: "#0a0a0a" };
const bodyStyle = { color: "#3a3530" };
const h2Style = { color: "#0a0a0a" };

const AVAILABILITY: Record<GuideItem["availability"], { label: string; schema: string }> = {
  "in-stock": { label: "In stock", schema: "https://schema.org/InStock" },
  "low-stock": { label: "Low stock", schema: "https://schema.org/LimitedAvailability" },
  "made-to-order": { label: "Made to order, ships after a lead time", schema: "https://schema.org/BackOrder" },
  "back-order": { label: "Back-ordered, ships at a later date", schema: "https://schema.org/BackOrder" },
  direct: { label: "Sold direct by the brand or its dealers", schema: "https://schema.org/InStock" },
  unavailable: { label: "Currently unavailable on Amazon", schema: "https://schema.org/OutOfStock" },
};

// "$11.13 (List $19.99)" when Amazon reports a comparison price.
const priceLabel = (it: GuideItem) => (it.wasPrice ? `${it.price} (${it.wasLabel ?? "List"} ${it.wasPrice})` : it.price);
// Amazon's deal badge and saving, as Amazon reports them; null when the item is not discounted.
const dealLabel = (it: GuideItem) =>
  it.amazonDeal ? `${it.amazonDeal.badge}${it.pctOff ? ` · ${it.pctOff}% off` : ""}` : it.pctOff && it.pctOff >= 10 ? `${it.pctOff}% off ${it.wasLabel === "Was" ? "recent price" : "list price"}` : null;

function Eyebrow({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="flex items-center gap-4 mb-6">
      <p className="text-[12.5px] font-bold shrink-0" style={eyebrowStyle}>{text}</p>
      <div className="flex-1 h-px" style={{ backgroundColor: "#ddd6cc" }} />
    </div>
  );
}

// Same layout as the hand-built articles: rank and tag, the shared ProductCard
// (with its Amazon photo), then specs and the Pros / Cons boxes.
function ItemCard({ item, rank, showRank = true }: { item: GuideItem; rank: number; showRank?: boolean }) {
  return (
    <div id={item.id} className="scroll-mt-28">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {showRank && <span className="text-2xl r-hx" style={{ color: "#9a9490" }}>{String(rank).padStart(2, "0")}</span>}
        <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={{ backgroundColor: "#ede9e3", color: "#0a0a0a" }}>{item.badge}</span>
        {dealLabel(item) && <span className="text-[12.5px] font-bold px-3 py-1 rounded-full" style={{ backgroundColor: "#0a0a0a", color: "#ffffff" }}>{dealLabel(item)}</span>}
      </div>
      <ProductCard name={item.name} description={item.body} price={priceLabel(item)} affiliateUrl={item.url} ctaLabel={item.ctaLabel} showStatus={false} />
      <div className="rounded-2xl p-4" style={{ backgroundColor: "#f9f6f5", border: "1px solid #ddd6cc" }}>
        <p className="text-[12.5px] font-bold mb-2" style={{ color: "#0a0a0a" }}>Key specs (from the listing)</p>
        <ul className="space-y-1">
          {item.specs.map((sp) => <li key={sp} className="text-xs leading-relaxed" style={bodyStyle}>· {sp}</li>)}
        </ul>
        <p className="text-xs mt-3" style={{ color: "#6f6964" }}>
          {AVAILABILITY[item.availability].label}{item.soldBy ? ` · Sold by ${item.soldBy}` : ""}
        </p>
      </div>
      {(item.pros || item.cons) && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {item.pros && (
            <div className="rounded-2xl p-4" style={{ backgroundColor: "#ede9e3" }}>
              <p className="text-[12.5px] font-bold mb-2" style={{ color: "#3a3530" }}>Pros</p>
              <ul className="space-y-1">
                {item.pros.map((pro) => <li key={pro} className="text-xs" style={bodyStyle}>+ {pro}</li>)}
              </ul>
            </div>
          )}
          {item.cons && (
            <div className="rounded-2xl p-4" style={{ backgroundColor: "#ede9e3" }}>
              <p className="text-[12.5px] font-bold mb-2" style={{ color: "#0a0a0a" }}>Cons</p>
              <ul className="space-y-1">
                {item.cons.map((con) => <li key={con} className="text-xs" style={bodyStyle}>− {con}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// List order on every guide: Amazon product (ASIN) links first, then Amazon
// search links, then brand-direct links. Stable, so each group keeps its order.
const linkRank = (url: string) => (/amazon\.[a-z.]+\/(?:[^/?#]+\/)?(?:dp|gp\/product)\//.test(url) ? 0 : /amazon\.[a-z.]+\/s\?/.test(url) ? 1 : 2);
function byLinkType<T>(list: T[], url: (x: T) => string): T[] {
  return list.map((x, i) => ({ x, i })).sort((a, b) => linkRank(url(a.x)) - linkRank(url(b.x)) || a.i - b.i).map((e) => e.x);
}

export default function EquipmentGuide(rawProps: EquipmentGuideProps) {
  const props: EquipmentGuideProps = {
    ...rawProps,
    blocks: rawProps.blocks.map((b) => (b.kind === "products" ? { ...b, items: byLinkType(b.items, (it) => it.url) } : b)),
  };
  const pageUrl = `${SITE}/blog/${props.slug}`;
  const heroUrl = `${SITE}${props.heroImage}`;
  const allItems = props.blocks.flatMap((b) => (b.kind === "products" ? b.items : []));
  const itemById = new Map(allItems.map((it) => [it.id, it]));
  const rankById = new Map(allItems.map((it, i) => [it.id, i + 1]));
  // Quick picks: the page's own list, or the first five ranked items.
  const picks = (props.editorial
    ? []
    : props.quickPicks && props.quickPicks.length > 0
    ? props.quickPicks.map((qp) => ({ it: itemById.get(qp.itemId), label: qp.label }))
    : allItems.slice(0, 5).map((it) => ({ it, label: it.badge }))
  ).filter((x): x is { it: GuideItem; label: string } => Boolean(x.it));
  const sortedPicks = byLinkType(picks, (x) => x.it.url);
  const isAmazonProduct = (u: string) => /amazon\.[a-z.]+\/dp\//.test(u);
  const top = picks.find((x) => isAmazonProduct(x.it.url)) ?? picks[0];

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
        "publisher": { "@type": "Organization", "@id": `${SITE}/#organization`, "name": "Pilates Collective Club", "logo": { "@type": "ImageObject", "url": `${SITE}/pictures/pcc-logo.png` } },
        "datePublished": props.datePublished,
        "dateModified": props.dateModified,
        "url": pageUrl,
        "mainEntityOfPage": pageUrl,
        "articleSection": "Equipment",
        "inLanguage": "en-US",
      },
      ...(allItems.length === 0 ? [] : [{
        "@type": "ItemList",
        "name": props.title,
        "numberOfItems": allItems.length,
        "itemListElement": allItems.map((it, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "item": {
            "@type": "Product",
            "name": it.name,
            ...(it.brand ? { "brand": { "@type": "Brand", "name": it.brand } } : {}),
            "description": it.body,
            "offers": { "@type": "Offer", "priceCurrency": "USD", "price": it.price, "availability": AVAILABILITY[it.availability].schema, "url": it.url, ...(it.amazonDeal ? { "priceValidUntil": it.amazonDeal.endsIso } : {}) },
          },
        })),
      }]),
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
              <span className="text-[12.5px] font-bold" style={eyebrowStyle}>{props.eyebrow}</span>
              <span style={{ color: "#9a9490" }}>·</span>
              <span className="text-[12.5px] font-bold" style={{ color: "#3a3530" }}>{props.eyebrowAccent}</span>
            </div>
            <h1 className="mb-6 r-d r-h1">
              {props.h1}<br /><span style={{ color: "#a98a5f" }}>{props.h1Accent}</span>
            </h1>
            <p className="text-base mb-6" style={{ color: "#6f6964" }}>{props.updatedLabel} · {props.readTime}</p>
            {top && (
              <TopPick name={top.it.name} price={priceLabel(top.it)} url={top.it.url}
                note={[dealLabel(top.it), top.label, top.it.soldBy ? `sold by ${top.it.soldBy}` : null].filter(Boolean).join(" · ")} />
            )}
            <div className="w-16 h-px mb-8" style={{ backgroundColor: "#ddd6cc" }} />
            {props.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-lg leading-relaxed mb-5" : "text-base leading-relaxed mb-5"} style={{ ...bodyStyle, fontWeight: i === 0 ? 300 : 400 }}>{p}</p>
            ))}
          </div>
        </section>

        <section className="px-6 mb-8">
          <div className="max-w-5xl mx-auto">
            <div className="pcc-city-hero-image relative r-ah-img">
              <Image src={props.heroImage} alt={props.heroAlt} fill className="object-cover" style={props.heroPosition ? { objectPosition: props.heroPosition } : undefined} priority />
              {props.heroCaption && (
                <div className="absolute inset-0 flex items-end p-8">
                  <p className="text-base font-light" style={{ color: "rgba(255,255,255,0.8)" }}>{props.heroCaption}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="max-w-3xl mx-auto">

            {picks.length > 0 && (
              <QuickPicks className="mb-6 mt-4" picks={sortedPicks.map((x) => ({ name: x.it.name, price: x.it.price, url: x.it.url, note: dealLabel(x.it) ? `${dealLabel(x.it)} · ${x.label}` : x.label }))} />
            )}
            <AffiliateNote className={picks.length > 0 ? "mb-16" : "mb-10 mt-4"}>{props.disclosure ?? <>Some links on this page are affiliate links: we earn a small commission on qualifying purchases at no extra cost to you. Specifications are taken from each product&apos;s listing or the manufacturer, not from our own testing. Prices were checked live on Amazon on the date above and change often.</>}</AffiliateNote>
            <SaleGuideLink slug={props.slug} />

            {props.partnerEntry && props.partnerPosition !== "end" && <div className="mb-16" data-partner-entry>{props.partnerEntry}</div>}

            {props.blocks.map((b, bi) => {
              switch (b.kind) {
                case "prose":
                  return (
                    <div key={bi} id={b.id} className="mb-16 scroll-mt-28">
                      <Eyebrow text={b.eyebrow} />
                      <h2 className="mb-6 r-d r-h2" style={h2Style}>{b.heading}</h2>
                      {b.paragraphs.map((p, i) => <p key={i} className="text-base leading-relaxed mb-4" style={bodyStyle}>{p}</p>)}
                      {b.figure && <Figure f={b.figure} />}
                    </div>
                  );
                case "products":
                  return (
                    <div key={bi} id={b.id} className="mb-16 scroll-mt-28">
                      <Eyebrow text={b.eyebrow} />
                      <h2 className="mb-4 r-d r-h2" style={h2Style}>{b.heading}</h2>
                      {b.intro && <p className="text-base leading-relaxed mb-8" style={bodyStyle}>{b.intro}</p>}
                      <div className="space-y-12">
                        {b.items.map((it) => <ItemCard key={it.id} item={it} rank={rankById.get(it.id) ?? 0} showRank={!props.editorial} />)}
                      </div>
                    </div>
                  );
                case "table":
                  return (
                    <div key={bi} id={b.id} className="mb-16 scroll-mt-28">
                      <Eyebrow text={b.eyebrow} />
                      <h2 className="mb-4 r-d r-h2" style={h2Style}>{b.heading}</h2>
                      {b.intro && <p className="text-base leading-relaxed mb-6" style={bodyStyle}>{b.intro}</p>}
                      <div className="overflow-x-auto r-glance">
                        <table className="w-full text-sm" style={{ minWidth: "560px" }}>
                          <thead>
                            <tr style={{ backgroundColor: "#ede9e3" }}>
                              {b.columns.map((c, ci) => (
                                <th key={c} className="text-left px-4 py-3 font-bold text-[12.5px]" style={{ color: ci === 0 ? "#0a0a0a" : "#0a0a0a" }}>{c}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {b.rows.map((r, ri) => (
                              <tr key={ri} style={{ borderTop: "1px solid #ddd6cc", backgroundColor: "#ffffff" }}>
                                {r.map((cell, ci) => (
                                  <td key={ci} className="px-4 py-3 align-top text-sm leading-relaxed" style={{ color: ci === 0 ? "#0a0a0a" : "#3a3530", fontWeight: ci === 0 ? 600 : 400 }}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {b.note && <p className="text-xs mt-3" style={{ color: "#6f6964" }}>{b.note}</p>}
                    </div>
                  );
                case "cards":
                  return (
                    <div key={bi} id={b.id} className="mb-16 scroll-mt-28">
                      <Eyebrow text={b.eyebrow} />
                      <h2 className="mb-4 r-d r-h2" style={h2Style}>{b.heading}</h2>
                      {b.intro && <p className="text-base leading-relaxed mb-6" style={bodyStyle}>{b.intro}</p>}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {b.cards.map((c) => (
                          <div key={c.h} className="rounded-2xl p-5" style={{ backgroundColor: "#ede9e3" }}>
                            <p className="text-sm mb-1.5 r-hx" style={{ color: "#0a0a0a" }}>{c.h}</p>
                            <p className="text-base leading-relaxed" style={bodyStyle}>{c.b}</p>
                          </div>
                        ))}
                      </div>
                      {b.figure && <Figure f={b.figure} />}
                    </div>
                  );
                case "steps":
                  return (
                    <div key={bi} id={b.id} className="mb-16 scroll-mt-28">
                      <Eyebrow text={b.eyebrow} />
                      <h2 className="mb-4 r-d r-h2" style={h2Style}>{b.heading}</h2>
                      {b.intro && <p className="text-base leading-relaxed mb-6" style={bodyStyle}>{b.intro}</p>}
                      <ol className="space-y-5">
                        {b.steps.map((s, si) => (
                          <li key={s.h} className="flex gap-4">
                            <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{ backgroundColor: "#0a0a0a", color: "#ffffff" }}>{si + 1}</span>
                            <div>
                              <p className="text-base mb-1 r-hx" style={{ color: "#0a0a0a" }}>{s.h}</p>
                              <p className="text-base leading-relaxed" style={bodyStyle}>{s.b}</p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                case "callout":
                  return (
                    <div key={bi} className="mb-16 rounded-2xl p-6 md:p-8" style={b.dark ? { backgroundColor: "#0a0a0a" } : { backgroundColor: "#ede9e3" }}>
                      <p className="text-[12.5px] font-bold mb-3" style={{ color: b.dark ? "#c5a882" : "#0a0a0a" }}>{b.eyebrow}</p>
                      <h2 className="mb-4 r-d r-h2" style={{ color: b.dark ? "#ffffff" : "#0a0a0a" }}>{b.heading}</h2>
                      {b.body.map((p, i) => <p key={i} className="text-base leading-relaxed mb-3" style={{ color: b.dark ? "rgba(255,255,255,0.8)" : "#3a3530" }}>{p}</p>)}
                    </div>
                  );
              }
            })}

            {props.partnerEntry && props.partnerPosition === "end" && <div className="mb-16" data-partner-entry>{props.partnerEntry}</div>}

            {isChristmasGuide(props.slug) && <ChristmasHub currentSlug={props.slug} heading="More Christmas gift guides" />}

            <div className="mb-16">
              <h2 className="mb-8 r-d r-h2" style={h2Style}>Frequently asked questions</h2>
              <div className="space-y-6">
                {props.faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl p-6" style={{ backgroundColor: "#ede9e3" }}>
                    <h3 className="text-base mb-2 r-hx" style={{ color: "#0a0a0a" }}>{f.q}</h3>
                    <p className="text-base leading-relaxed" style={bodyStyle}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {props.sources && props.sources.length > 0 && (
              <div className="mb-16">
                <h2 className="mb-6 r-d r-h2" style={h2Style}>Sources</h2>
                <ul className="space-y-2 list-disc pl-5">
                  {props.sources.map((s) => (
                    <li key={s.url} className="text-base leading-relaxed" style={bodyStyle}>
                      <a href={s.url} target="_blank" rel={/amazon\./i.test(s.url) ? "noopener noreferrer sponsored" : "noopener noreferrer"} style={{ color: "#0a0a0a", textDecoration: "underline" }}>{s.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="mb-8 r-d r-h2" style={h2Style}>Further reading</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {props.related.map((r) => (
                  <ArticleCard key={r.href} title={r.title} excerpt={r.excerpt} href={r.href} category={r.category} readTime={r.readTime} date="October 2026" imageUrl={r.imageUrl} />
                ))}
              </div>
              <p className="text-base leading-relaxed mt-8" style={bodyStyle}>
                Still deciding? Compare every brand in our <Link href="/blog/best-pilates-reformer-brands" style={{ color: "#0a0a0a", textDecoration: "underline" }}>reformer brands guide</Link>.
              </p>
            </div>
          </div>
        </section>

        <CTASection title={props.ctaTitle ?? "Find a studio near you"} subtitle={props.ctaSubtitle ?? "Use our curated city guides to find the best Pilates studios worldwide."} showSearch searchPlaceholder="Ask: best reformer studios in New York…" />
      </main>
      <Footer />
    </>
  );
}
