"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

// Site-wide seasonal bar, shown at the top of the header on every page. For December 2026 it
// points to the Christmas gift guides. It hides itself after Christmas Day, and stays hidden
// for a visitor who closes it.
const DEALS_END = Date.parse("2026-12-26T07:59:59Z"); // December 25, 11:59 PM Pacific
const STORAGE_KEY = "pcc-xmas-banner-2026-closed";
const HREF = "/blog/best-pilates-christmas-gifts";

// Tiny store: "is the bar open?" from the clock and the visitor's choice.
const listeners = new Set<() => void>();
let closedThisVisit = false;
const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};
const isOpen = () => {
  if (closedThisVisit || Date.now() >= DEALS_END) return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return true; // storage blocked (private mode): show the bar
  }
};
// The value React uses while hydrating must match the built HTML, which always contains the
// bar (pages are built before the end date). Returning the clock here would differ from that
// HTML once the end date passes, and the resulting hydration error makes React rebuild the
// whole document and drop the classes on <html>. So: always open at hydration, then the
// browser applies the expiry and the visitor's choice straight after.
const isOpenOnServer = () => true;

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
        <Link href={HREF}>
          {/* Wide screens: the full line. Phones: a short line that still gives the end date. */}
          <b className="pcc-deal-banner-extra">Christmas gift guides are here</b>
          <span className="pcc-deal-banner-extra">: Pilates and fitness gifts for every budget</span>
          <b className="pcc-deal-banner-short">Christmas gift guides are here</b>
          <u>
            <span className="pcc-deal-banner-extra">See the guides →</span>
            <span className="pcc-deal-banner-short">See →</span>
          </u>
        </Link>
        <button type="button" onClick={close} aria-label="Close the Christmas banner">
          ×
        </button>
      </div>
    </div>
  );
}
