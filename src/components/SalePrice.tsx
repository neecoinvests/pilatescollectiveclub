"use client";

import { useSyncExternalStore } from "react";
import { WINTER_SALE } from "@/lib/seasonalGuides";

// Price line for a Winter Sale pick. Pages are prerendered, so the HTML can outlive the price
// in it: once the price is more than 24 hours old the browser hides it, with the saving, and
// shows "Check price on Amazon" instead.
const subscribe = (onChange: () => void) => {
  const t = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(t);
};

export default function SalePrice({ price, was, wasLabel, pct, checkedAt, freshAtRender, showSaving }: {
  price: string;
  was?: string;
  wasLabel?: string;
  pct?: number;
  checkedAt: number;
  /** Whether the price was under 24 hours old when the server built the page. */
  freshAtRender: boolean;
  /** False once the sale has ended: the current price only, no reference price or saving. */
  showSaving: boolean;
}) {
  const fresh = useSyncExternalStore(subscribe, () => Date.now() - checkedAt < WINTER_SALE.maxPriceAgeMs, () => freshAtRender);
  if (!fresh) return <p className="r-ws-price"><span className="r-ws-check">Check price on Amazon</span></p>;
  return (
    <p className="r-ws-price">
      <span className="r-pc-price">{price}</span>
      {showSaving && was && pct ? (
        <span className="ws-only r-ws-saving">
          <s>{wasLabel} {was}</s> <b>{pct}% off</b>
        </span>
      ) : null}
    </p>
  );
}
