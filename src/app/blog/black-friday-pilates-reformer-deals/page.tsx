import type { Metadata } from "next";
import DealsGuide, { type DealsGuideProps } from "@/components/DealsGuide";

const PAGE_URL = "https://pilatescollectiveclub.com/blog/black-friday-pilates-reformer-deals";
const HERO_IMAGE = "https://pilatescollectiveclub.com/pictures/stitch-reformer-sunlit-minimal.png";

export const metadata: Metadata = {
  title: "Pilates Reformer Black Friday and Cyber Monday Deals 2026",
  description: "Pilates reformer Black Friday 2026 recap: five home reformers from PAETA and DELAVIN were on an Amazon deal, up to 26% off. Sale prices and regular prices.",
  keywords: ["pilates reformer black friday", "reformer black friday deal", "black friday pilates reformer 2026", "pilates machine black friday", "cyber monday pilates reformer", "pilates reformer sale", "aeropilates black friday", "balanced body black friday"],
  openGraph: {
    title: "Pilates Reformer Black Friday and Cyber Monday Deals 2026: What Was on Sale",
    description: "Pilates reformer Black Friday 2026 recap: five home reformers from PAETA and DELAVIN were on an Amazon deal, up to 26% off. Sale prices and regular prices.",
    type: "article",
    url: PAGE_URL,
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "A home Pilates reformer in a sunlit room: reformer Black Friday deals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilates Reformer Black Friday and Cyber Monday Deals 2026",
    description: "Pilates reformer Black Friday 2026 recap: five home reformers from PAETA and DELAVIN were on an Amazon deal, up to 26% off. Sale prices and regular prices.",
    images: [HERO_IMAGE],
  },
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

// Regular Amazon prices checked on December 1, 2026 (Creators API), after the sale; sale2026 records each item's event price on November 28.
const GUIDE: DealsGuideProps = {
  "slug": "black-friday-pilates-reformer-deals",
  "title": "Pilates Reformer Black Friday and Cyber Monday Deals 2026: What Was on Sale",
  "description": "Pilates reformer Black Friday 2026 recap: five home reformers from PAETA and DELAVIN were on an Amazon deal, up to 26% off. Sale prices and regular prices.",
  "breadcrumb": "Reformer Black Friday and Cyber Monday Deals",
  "eyebrow": "Reformers",
  "h1": "Pilates Reformer Black Friday and Cyber Monday",
  "h1Accent": "Deals 2026: What Was on Sale",
  "readTime": "8 min read",
  "heroImage": "/pictures/stitch-reformer-sunlit-minimal.png",
  "heroAlt": "A home Pilates reformer in a sunlit room: reformer Black Friday deals",
  "intro": "A reformer is the biggest Pilates purchase most people make, which makes it the one where Black Friday matters most. These reformers were on an Amazon Cyber Monday Deal on November 28, 2026: five machines from PAETA and DELAVIN, at 15% to 26% off. No AeroPilates, Balanced Body, Merrithew or Align-Pilates machine was on a deal that day. The sale ended on November 30: each machine now shows its regular Amazon price, with the 2026 sale price beside it.",
  "sections": [
    {
      "id": "under-500",
      "title": "Under $500",
      "intro": "Two foldable PAETA machines with real springs. Real resistance at a low price: PAETA is a newer brand, so check the warranty.",
      "items": [
        {
          "asin": "B0DFXQX3XV",
          "name": "PAETA 86\" Foldable Reformer (Piano-Wire Springs)",
          "badge": "Best budget springs",
          "note": "An 86\" foldable reformer, longer than the usual 75\" folding models, with piano-wire springs for a smoother, quieter ride than elastic cords. Its legs come off to lower the height, a six-position footbar, five-position pulley risers and a jump board, and folds down to 1.4 sq ft for storage. Rated to 500 lb. PAETA lists it for users up to 5'9\", so taller riders should look elsewhere. Sold by PAETA US.",
          "price": "$419.99",
          "sale2026": {
            "price": "$398.99",
            "pct": 20
          }
        },
        {
          "asin": "B0G1YL9QTN",
          "name": "PAETA 86\" Foldable Reformer (Dual Resistance)",
          "badge": "Springs plus cords",
          "note": "PAETA's 86\" folder uses both springs and resistance cords. It comes with a jump board and sitting box, and arrives 90% pre-assembled with an exercise guide. The carbon steel frame is rated to 400 lb and folds to about 2 sq ft. Sold by PAETA US.",
          "price": "$449.99",
          "sale2026": {
            "price": "$417.99",
            "pct": 20
          }
        }
      ]
    },
    {
      "id": "500-1500",
      "title": "$500 to $1,500",
      "intro": "Wood-frame home machines from PAETA and DELAVIN.",
      "items": [
        {
          "asin": "B0D7M7JNFV",
          "name": "PAETA Wooden Foldable Reformer with Sitting Box",
          "badge": "Best wood frame under $1,000",
          "note": "A foldable reformer with a solid oak frame rated to 500 lb, an extended carriage and six wire springs. It includes a sitting box, jump board, adjustable headrest and shoulder pads, a seven-position footbar and six-position pulley risers, plus wheels to roll it under a bed. Sold by PAETA US. PAETA is a newer brand, so check the warranty terms before you buy.",
          "price": "$699.99",
          "sale2026": {
            "price": "$664.98",
            "pct": 26
          }
        },
        {
          "asin": "B0D2ZT4Z5H",
          "name": "DELAVIN Solid Wood Pilates Reformer",
          "badge": "Solid wood",
          "note": "A one-piece solid wood reformer that arrives 90% pre-assembled: you attach the stainless steel tower and you are ready. It comes with a lot for the price: a 7-level footbar, a 5-position pulley tower, push-through and roll-down bars, color-coded springs, a jump board and a reformer box. It is rated to 440 lb and has rear wheels for rolling it against a wall. Sold by Neohome.",
          "price": "$1,179.99",
          "sale2026": {
            "price": "$1,099.99",
            "pct": 20
          },
          "lowStock": true
        },
        {
          "asin": "B0DRTKSLN8",
          "name": "PAETA Wooden Reformer with Tower & Mat",
          "badge": "Reformer and tower in one",
          "note": "An oak-frame reformer with an integrated tower and a converter mat, so you can switch between reformer and tower work on one machine. The listing gives piano-wire springs tested for 50,000 uses and spring hooks on the inside and outside of the tower. A sitting box and jump board are included, and it ships in three boxes. PAETA is a newer brand, so check the warranty. Sold by PAETA US.",
          "price": "$1,299.99",
          "sale2026": {
            "price": "$1,189.99",
            "pct": 15
          }
        }
      ]
    }
  ],
  "watchFor": [
    {
      "h": "Check the 30-day price, not the strikethrough.",
      "b": "Amazon's 'List' price is set by the seller and can be higher than the item usually sells for. Where Amazon shows a 'Was' price (its recent selling price), that is the fairer comparison, and each saving here says which one it uses."
    },
    {
      "h": "Check who is selling.",
      "b": "Sold by Amazon.com or the brand's own store is the safest bet for returns. Some listings switch to third-party sellers during sales."
    },
    {
      "h": "Check delivery dates.",
      "b": "Large equipment can ship with a lead time. If it is a gift, make sure it arrives before you need it."
    },
    {
      "h": "Check the returns window.",
      "b": "Amazon usually extends holiday returns on many items bought from November: confirm on the product page before you buy."
    },
    {
      "h": "Budget for accessories.",
      "b": "A box, jump board or extra springs can add a lot. A 'deal' on a bare machine may cost more than a bundle."
    }
  ],
  "faqs": [
    {
      "q": "Is Black Friday a good time to buy a Pilates reformer?",
      "a": "It can be, especially for budget and mid-range home reformers, which are discounted more often than premium studio brands. This page lists only the machines on an Amazon Cyber Monday Deal."
    },
    {
      "q": "Do Balanced Body or Merrithew reformers go on sale?",
      "a": "Less often and by less than budget brands. On November 28, 2026, no Balanced Body or Merrithew reformer was on an Amazon Cyber Monday Deal; our studio reformer guide has their current prices."
    },
    {
      "q": "What is the cheapest real spring reformer?",
      "a": "Of the reformers on a Cyber Monday Deal, the two PAETA 86\" foldable models are the lowest-priced with real springs: $398.99 and $417.99 on November 28, 2026. PAETA is a newer brand, so check the warranty."
    },
    {
      "q": "Should I wait for Cyber Monday?",
      "a": "Prices on big items often stay the same from Black Friday through Cyber Monday. If a reformer you want hits a good price on Black Friday and stock is low, waiting is a risk."
    }
  ],
  "guides": [
    {
      "label": "best home reformers",
      "href": "/blog/best-home-pilates-reformer"
    },
    {
      "label": "reformers under $500",
      "href": "/blog/best-pilates-reformer-under-500"
    },
    {
      "label": "reformer brands compared",
      "href": "/blog/best-pilates-reformer-brands"
    },
    {
      "label": "how much a reformer costs",
      "href": "/blog/how-much-does-a-pilates-reformer-cost"
    }
  ]
};

export default function Page() {
  return <DealsGuide {...GUIDE} />;
}
