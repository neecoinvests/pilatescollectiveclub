import type { Metadata } from "next";
import DealsGuide, { type DealsGuideProps } from "@/components/DealsGuide";

export const metadata: Metadata = {
  "title": "Cyber Monday Pilates Reformer Deals 2026: Sale and Regular Prices",
  "description": "Cyber Monday 2026 Pilates reformer recap, from foldable machines under $300 to Align, Balanced Body and Merrithew, with 2026 sale prices and regular Amazon prices.",
  "keywords": [
    "cyber monday pilates reformer",
    "pilates reformer cyber monday deal",
    "home reformer sale",
    "cyber monday reformer 2026",
    "aeropilates cyber monday",
    "foldable pilates reformer deal",
    "balanced body cyber monday"
  ],
  "openGraph": {
    "title": "Cyber Monday Pilates Reformer Deals 2026: Sale and Regular Prices",
    "description": "Cyber Monday 2026 Pilates reformer recap, from foldable machines under $300 to Align, Balanced Body and Merrithew, with 2026 sale prices and regular Amazon prices.",
    "type": "article",
    "url": "https://pilatescollectiveclub.com/blog/cyber-monday-pilates-reformer-deals",
    "images": [
      {
        "url": "https://pilatescollectiveclub.com/pictures/stitch-reformer-sunlit-minimal.png",
        "width": 1200,
        "height": 630,
        "alt": "A Pilates reformer in a sunlit room"
      }
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Cyber Monday Pilates Reformer Deals 2026: Sale and Regular Prices",
    "description": "Cyber Monday 2026 Pilates reformer recap, from foldable machines under $300 to Align, Balanced Body and Merrithew, with 2026 sale prices and regular Amazon prices.",
    "images": [
      "https://pilatescollectiveclub.com/pictures/stitch-reformer-sunlit-minimal.png"
    ]
  },
  "alternates": {
    "canonical": "https://pilatescollectiveclub.com/blog/cyber-monday-pilates-reformer-deals"
  },
  "robots": {
    "index": true,
    "follow": true,
    "max-image-preview": "large",
    "max-snippet": -1
  }
};

// Regular Amazon prices checked on December 1, 2026 (Creators API), after the sale; sale2026 records each item's event price on November 28.
const GUIDE: DealsGuideProps = {
  "slug": "cyber-monday-pilates-reformer-deals",
  "title": "Cyber Monday Pilates Reformer Deals 2026: Sale and Regular Prices",
  "description": "Cyber Monday 2026 Pilates reformer recap, from foldable machines under $300 to Align, Balanced Body and Merrithew, with 2026 sale prices and regular Amazon prices.",
  "breadcrumb": "Cyber Monday Reformer Deals",
  "eyebrow": "Reformers",
  "h1": "Cyber Monday Pilates Reformer Deals",
  "h1Accent": "2026: Sale and Regular Prices",
  "readTime": "9 min read",
  "heroImage": "/pictures/stitch-reformer-sunlit-minimal.png",
  "heroAlt": "A Pilates reformer in a sunlit room",
  "intro": "A reformer is the biggest Pilates purchase most people make, so a Cyber Monday discount on one is worth real money. Below are the home reformers we track, grouped by budget. Four were on an Amazon Cyber Monday Deal in 2026; the sale ended on November 30, so each machine now shows its regular Amazon price, with the 2026 sale price beside it where there was one.",
  "sections": [
    {
      "id": "under-500",
      "title": "Under $500",
      "intro": "Foldable home machines for beginners and small spaces.",
      "items": [
        {
          "asin": "B0HB4J5RKX",
          "name": "DWKWE Foldable Pilates Reformer 88\"",
          "badge": "Lowest price",
          "note": "A foldable metal-frame reformer with an adjustable footbar, at one of the lowest prices we track.",
          "price": "$299.99",
          "sale2026": {
            "price": "$239.99",
            "pct": 20
          }
        },
        {
          "asin": "B0D31767J1",
          "name": "WINDFOOT Foldable Pilates Reformer with Jump Board",
          "badge": "Best with jump board",
          "note": "A foldable reformer that includes a jump board for cardio work.",
          "price": "$289.99"
        },
        {
          "asin": "B01FMODVAE",
          "name": "AeroPilates 287 Reformer",
          "badge": "Best-known budget brand",
          "note": "AeroPilates' entry machine, which uses cord resistance rather than springs.",
          "price": "$356.99"
        },
        {
          "asin": "B0DFXQX3XV",
          "name": "PAETA 86\" Foldable Pilates Reformer",
          "badge": "Best foldable springs",
          "note": "An 86-inch foldable reformer from PAETA.",
          "price": "$419.99",
          "sale2026": {
            "price": "$398.99",
            "pct": 20
          }
        }
      ]
    },
    {
      "id": "500-1500",
      "title": "$500 to $1,500",
      "intro": "More solid frames, wood options and accessories.",
      "items": [
        {
          "asin": "B07G5J3SKS",
          "name": "AeroPilates Premier 701 Reformer",
          "badge": "Best mid-range AeroPilates",
          "note": "AeroPilates' Premier 701, a step up from the 287.",
          "price": "$550.99"
        },
        {
          "asin": "B0D7M7JNFV",
          "name": "PAETA Wooden Foldable Reformer with Sitting Box",
          "badge": "Best wood under $1,000",
          "note": "A wooden foldable reformer with a sitting box included.",
          "price": "$699.99",
          "sale2026": {
            "price": "$664.98",
            "pct": 26
          }
        },
        {
          "asin": "B0BBT7YV93",
          "name": "The Micro by Lagree Fitness",
          "badge": "Best Lagree-style option",
          "note": "Lagree Fitness' compact home machine, for Megaformer-style workouts at home.",
          "price": "$990.00",
          "lowStock": true
        },
        {
          "asin": "B0D2ZT4Z5H",
          "name": "DELAVIN Solid Wood Pilates Reformer",
          "badge": "Best solid-wood frame",
          "note": "A solid wood reformer for a home studio.",
          "price": "$1,179.99",
          "sale2026": {
            "price": "$1,099.99",
            "pct": 20
          },
          "lowStock": true
        },
        {
          "asin": "B0012TJI8S",
          "name": "AeroPilates Pro XP 557 Reformer",
          "badge": "Best AeroPilates flagship",
          "note": "AeroPilates' top home model with an oak-finish frame.",
          "price": "$1,329.99"
        }
      ]
    },
    {
      "id": "studio-grade",
      "title": "Studio-grade home reformers",
      "intro": "Studio brands discount less often, and none of these was on a deal on November 28.",
      "items": [
        {
          "asin": "B09HNCMTZL",
          "name": "Balanced Body Metro IQ Reformer",
          "badge": "Best for small spaces",
          "note": "Balanced Body's telescoping reformer that shortens for storage.",
          "price": "$2,330.00"
        },
        {
          "asin": "B0GNDHZXZK",
          "name": "PersonalHour Janet La Force Plus Foldable Reformer",
          "badge": "Best foldable premium",
          "note": "A solid walnut reformer that folds upright on wheels.",
          "price": "$2,555.00",
          "lowStock": true
        },
        {
          "asin": "B099ZJ4C25",
          "name": "Align-Pilates C8-PRO Reformer",
          "badge": "Best value studio springs",
          "note": "Uses the same springs as Align's professional reformers and stacks for storage.",
          "price": "$2,750.00"
        },
        {
          "asin": "B004FGT0TM",
          "name": "Merrithew At Home SPX Reformer Package",
          "badge": "Best complete package",
          "note": "Merrithew's SPX package with a box, roll-up pole, platform extender and straps.",
          "price": "$3,349.00"
        }
      ]
    },
    {
      "id": "add-ons",
      "title": "Reformer add-ons",
      "intro": "Easy upgrades that often appear in holiday sales.",
      "items": [
        {
          "asin": "B0723DT2JP",
          "name": "Balanced Body Sitting Box Lite",
          "badge": "Best box",
          "note": "A light sitting box that fits Balanced Body reformers, for short box and long box work.",
          "price": "$150.00"
        },
        {
          "asin": "B002XVSNRG",
          "name": "Balanced Body Pilates Arc",
          "badge": "Best for spine work",
          "note": "Balanced Body's arc for spine, balance and core exercises on or off the reformer.",
          "price": "$189.99"
        }
      ]
    }
  ],
  "watchFor": [
    {
      "h": "Check what the saving is measured against.",
      "b": "Each product shows its Amazon price on November 28, 2026, plus the List or Was price Amazon compares it with. 'Was' is Amazon's recent selling price; 'List' is set by the seller and can be higher than the item usually sells for."
    },
    {
      "h": "Black Friday and Cyber Monday often overlap.",
      "b": "Many deals start before Black Friday and run through Cyber Monday. If the price is good on Friday, there is little reason to wait."
    },
    {
      "h": "Check stock and lead times.",
      "b": "Some machines are low in stock or ship after a lead time. If it is a gift, check the delivery estimate before you buy."
    },
    {
      "h": "Check the returns window.",
      "b": "Amazon usually extends holiday returns on many items bought from November. Confirm on the product page before you buy."
    }
  ],
  "faqs": [
    {
      "q": "When is Cyber Monday 2026?",
      "a": "Cyber Monday is Monday, November 30, 2026, three days after Black Friday on Friday, November 27. Many retailers, including Amazon, usually start holiday sales earlier in November."
    },
    {
      "q": "Are these Cyber Monday prices?",
      "a": "Partly. Amazon's Black Friday and Cyber Monday event ran from November 19 through November 30, 2026. Prices on this page are Amazon's regular prices, checked after the sale; items that were on a Cyber Monday Deal also show their 2026 sale price. Prices can change at any time, so check the listing before you buy."
    },
    {
      "q": "Do Pilates reformers go on sale on Cyber Monday?",
      "a": "Budget and mid-range home reformers are the most likely to be discounted. Studio brands such as Balanced Body and Merrithew discount less often, so compare against the price we list here."
    },
    {
      "q": "What is the best reformer to buy on Cyber Monday?",
      "a": "It depends on budget and space. For a first machine, a foldable reformer under $500 is the lowest-risk buy. For long-term home practice, the Align-Pilates C8-PRO and Merrithew At Home SPX use studio-style springs."
    },
    {
      "q": "Will a reformer arrive before Christmas?",
      "a": "Large items can ship with a lead time, and some listings show low stock. Check the delivery estimate on the listing before you buy a reformer as a gift."
    }
  ],
  "guides": [
    {
      "label": "best home reformers",
      "href": "/blog/best-home-pilates-reformer"
    },
    {
      "label": "best reformer under $1,000",
      "href": "/blog/best-pilates-reformer-under-1000"
    },
    {
      "label": "best reformer under $3,000",
      "href": "/blog/best-pilates-reformer-under-3000"
    },
    {
      "label": "Black Friday reformer deals",
      "href": "/blog/black-friday-pilates-reformer-deals"
    }
  ],
  "season": "cyber-monday",
  "datePublished": "2026-10-14"
};

export default function Page() {
  return <DealsGuide {...GUIDE} />;
}
