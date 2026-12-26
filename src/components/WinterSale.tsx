import Image from "next/image";
import Link from "next/link";
import SalePrice from "@/components/SalePrice";
import { WINTER_SALE, winterSaleState } from "@/lib/seasonalGuides";
import type { SaleItem } from "@/lib/winterSale";

const REL = "noopener noreferrer nofollow sponsored";

/** One Winter Sale pick, in the site's product card. `compact` is the homepage version. */
export function SaleCard({ item, checkedAt, showSaving, compact = false }: { item: SaleItem; checkedAt: number; showSaving: boolean; compact?: boolean }) {
  // eslint-disable-next-line react-hooks/purity -- server component: the clock is read once per page build
  const freshAtRender = Date.now() - checkedAt < WINTER_SALE.maxPriceAgeMs;
  return (
    <div className="r-pc" id={compact ? undefined : item.asin}>
      <div className="r-pc-in">
        {item.offer.image && (
          <a href={item.url} target="_blank" rel={REL} aria-label={`${item.name} on Amazon`} className="r-pc-im r-pc-im-product">
            <Image src={item.offer.image} alt={item.name} fill unoptimized sizes="280px" />
          </a>
        )}
        <div className="r-pc-tx">
          <p className="r-ws-kind">{item.kind}</p>
          <div className="r-pc-hd">
            <h3>{item.name}</h3>
          </div>
          <SalePrice price={item.offer.price} was={item.offer.was} wasLabel={item.offer.wasLabel} pct={item.offer.pct} checkedAt={checkedAt} freshAtRender={freshAtRender} showSaving={showSaving} />
          {!compact && <p>{item.body}</p>}
          {!compact && (
            <ul className="r-ws-specs">
              {item.specs.map((sp) => <li key={sp}>{sp}</li>)}
            </ul>
          )}
          {!compact && (
            <p className="r-pc-status">
              {item.offer.lowStock ? "Low stock" : "In stock"}{item.offer.soldBy ? ` · Sold by ${item.offer.soldBy.replace(/\.$/, "")}` : ""}
            </p>
          )}
          <a href={item.url} target="_blank" rel={REL} className="r-btn r-btn-sm r-btn-block">
            Shop on Amazon
          </a>
        </div>
      </div>
    </div>
  );
}

/** Short link back to the hub, shown on a few guides while the sale runs. */
export function SaleGuideLink({ slug }: { slug: string }) {
  // eslint-disable-next-line react-hooks/purity -- server component: the clock is read once per page build
  if (!WINTER_SALE.linkFromGuides.includes(slug) || winterSaleState(Date.now()) !== "on") return null;
  return (
    <p className="ws-only r-note mb-10">
      Winter Sale: see the home Pilates and Lagree gear that is on sale at Amazon in our{" "}
      <Link href={WINTER_SALE.hubHref}>Winter Sale picks</Link>.
    </p>
  );
}
