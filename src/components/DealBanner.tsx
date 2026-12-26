"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { WINTER_SALE } from "@/lib/seasonalGuides";

// Site-wide seasonal bar, shown at the top of the header on every page. For the Winter Sale it
// points to the hub at /winter-sale. Its dates and on/off switch live in WINTER_SALE
// (src/lib/seasonalGuides.ts). It hides itself after the end date, and stays hidden for a
// visitor who closes it.
const START = Date.parse(WINTER_SALE.startIso);
const END = Date.parse(WINTER_SALE.endIso);
const STORAGE_KEY = "pcc-winter-sale-banner-closed";

// Tiny store: "is the bar open?" from the clock and the visitor's choice.
const listeners = new Set<() => void>();
let closedThisVisit = false;
const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};
const inWindow = (now: number) => WINTER_SALE.enabled && now >= START && now <= END;
const isOpen = () => {
  if (closedThisVisit || !inWindow(Date.now())) return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return true; // storage blocked (private mode): show the bar
  }
};
// The value React uses while hydrating must match the built HTML, which contains the bar
// whenever the switch is on (pages are built before the end date). Returning the clock here
// would differ from that HTML once the end date passes, and the resulting hydration error makes
// React rebuild the whole document and drop the classes on <html>. So: open at hydration, then
// the browser applies the expiry and the visitor's choice straight after. Until then the
// "ws-off" class set by the inline script in the layout keeps an expired bar from showing, so
// nothing shifts.
const isOpenOnServer = () => WINTER_SALE.enabled;

function close() {
  closedThisVisit = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Ignore: the bar still closes for this visit.
  }
  listeners.forEach((l) => l());
}

export default function DealBanner() {
  const open = useSyncExternalStore(subscribe, isOpen, isOpenOnServer);
  if (!open) return null;

  return (
    <div className="pcc-deal-banner r-deal">
      <div className="r-wrap r-deal-in">
        <Link href={WINTER_SALE.hubHref}>
          {/* Wide screens: the full line. Phones: a short line. */}
          <b className="pcc-deal-banner-extra">Winter Sale</b>
          <span className="pcc-deal-banner-extra">: Pilates and home studio gear on sale at Amazon</span>
          <b className="pcc-deal-banner-short">Winter Sale: Pilates gear on sale</b>
          <u>
            <span className="pcc-deal-banner-extra">See the picks →</span>
            <span className="pcc-deal-banner-short">See →</span>
          </u>
        </Link>
        <button type="button" onClick={close} aria-label="Close the Winter Sale banner">
          ×
        </button>
      </div>
    </div>
  );
}
