import amazonImages from "@/data/amazon-images.json";
import amazonStatus from "@/data/amazon-status.json";

// Product photos from the Amazon Creators API: ASIN -> image URL on Amazon's CDN (hotlinked, never rehosted).
const IMAGES = amazonImages as Record<string, string>;

/** The Amazon product photo for an Amazon product link, if we have one. */
export function amazonImageFor(url?: string): string | undefined {
  const asin = url?.match(/amazon\.[a-z.]+\/(?:[^/?#]+\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})/)?.[1];
  return asin ? IMAGES[asin] : undefined;
}

const asinOf = (url?: string) => url?.match(/amazon\.[a-z.]+\/(?:[^/?#]+\/)?(?:dp|gp\/product)\/([A-Z0-9]{10})/)?.[1];
const UNAVAILABLE = new Set(amazonStatus.unavailable as string[]);
const BACKORDER = new Set(amazonStatus.backorder as string[]);

/** Stock note for an Amazon product link, from the last Creators API check; undefined when the item is in stock. */
export function amazonStatusFor(url?: string): string | undefined {
  const asin = asinOf(url);
  if (!asin) return undefined;
  if (UNAVAILABLE.has(asin)) return "Currently unavailable on Amazon";
  if (BACKORDER.has(asin)) return "Back-ordered on Amazon, ships at a later date";
  return undefined;
}
