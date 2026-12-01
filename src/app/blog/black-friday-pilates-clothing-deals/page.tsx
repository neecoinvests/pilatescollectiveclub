import type { Metadata } from "next";
import DealsGuide, { type DealsGuideProps } from "@/components/DealsGuide";

const PAGE_URL = "https://pilatescollectiveclub.com/blog/black-friday-pilates-clothing-deals";
const HERO_IMAGE = "https://pilatescollectiveclub.com/pictures/stitch-retail-activewear.png";

export const metadata: Metadata = {
  title: "Pilates Clothing Black Friday and Cyber Monday Deals 2026",
  description: "Pilates clothing Black Friday 2026 recap: the leggings, bras and grip socks from CRZ YOGA, TAVI and Tucketts that were on a deal, with sale and regular prices.",
  keywords: ["pilates clothing black friday", "black friday leggings deals", "pilates leggings black friday", "grip socks black friday", "activewear black friday 2026", "varley black friday", "cyber monday activewear"],
  openGraph: {
    title: "Pilates Clothing Black Friday and Cyber Monday Deals 2026: Leggings, Bras & Socks",
    description: "Pilates clothing Black Friday 2026 recap: the leggings, bras and grip socks from CRZ YOGA, TAVI and Tucketts that were on a deal, with sale and regular prices.",
    type: "article",
    url: PAGE_URL,
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "Activewear on a rail: Pilates clothing Black Friday deals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilates Clothing Black Friday and Cyber Monday Deals 2026",
    description: "Pilates clothing Black Friday 2026 recap: the leggings, bras and grip socks from CRZ YOGA, TAVI and Tucketts that were on a deal, with sale and regular prices.",
    images: [HERO_IMAGE],
  },
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

// Regular Amazon prices checked on December 1, 2026 (Creators API), after the sale; sale2026 records each item's event price on November 28.
const GUIDE: DealsGuideProps = {
  "slug": "black-friday-pilates-clothing-deals",
  "title": "Pilates Clothing Black Friday and Cyber Monday Deals 2026: Leggings, Bras & Socks",
  "description": "Pilates clothing Black Friday 2026 recap: the leggings, bras and grip socks from CRZ YOGA, TAVI and Tucketts that were on a deal, with sale and regular prices.",
  "breadcrumb": "Pilates Clothing Black Friday and Cyber Monday Deals",
  "eyebrow": "Clothing",
  "h1": "Pilates Clothing Black Friday and Cyber Monday",
  "h1Accent": "Deals 2026: Leggings, Bras & Socks",
  "readTime": "7 min read",
  "heroImage": "/pictures/stitch-retail-activewear.png",
  "heroAlt": "Activewear on a rail: Pilates clothing Black Friday deals",
  "intro": "Activewear is where Black Friday discounts are deepest and most frequent. These seven Pilates pieces (leggings, bras and tops, and grip socks) were on an Amazon Cyber Monday Deal on November 28, 2026. The sale has ended: each one now shows its regular Amazon price, with the 2026 sale price beside it for reference.",
  "sections": [
    {
      "id": "leggings",
      "title": "Leggings",
      "intro": "Full-length or 7/8 leggings that stay opaque in a deep squat.",
      "items": [
        {
          "asin": "B09P1G2952",
          "name": "CRZ YOGA Butterluxe Leggings 25\"",
          "badge": "Best value",
          "note": "CRZ YOGA's Butterluxe leggings are the brand's softest, stretchiest fabric, and the closest thing on Amazon to buttery studio leggings at a fraction of the price. They are high-rise with a seamless waistband, 7/8 length (a 25\" inseam that sits above the ankle) and squat-proof. Compression is very gentle, so they feel more like a second skin than a shapewear legging. Sold by CRZ YOGA.",
          "price": "$32.00",
          "sale2026": {
            "price": "$27.20",
            "pct": 15
          }
        },
        {
          "asin": "B07DCSM69V",
          "name": "CRZ YOGA Naked Feeling Leggings 25\"",
          "badge": "Best for hot classes",
          "note": "CRZ YOGA's Naked Feeling leggings are made for hot yoga and Pilates: a sleek, sweat-wicking fabric with a bit more compression than Butterluxe, and lint does not stick to it. They are high-rise, 7/8 length with a 25\" inseam, and have a hidden waistband pocket for a key or card. Sold by CRZ YOGA.",
          "price": "$26.00",
          "sale2026": {
            "price": "$22.10",
            "pct": 15
          },
          "lowStock": true
        }
      ]
    },
    {
      "id": "tops",
      "title": "Sports bras and tops",
      "intro": "Fitted pieces that stay put upside down on the reformer.",
      "items": [
        {
          "asin": "B09ZP9VXLJ",
          "name": "CRZ YOGA Butterluxe U Back Sports Bra",
          "badge": "Best-value bra",
          "note": "A light-support longline sports bra in CRZ YOGA's buttery Butterluxe fabric, for A to D cups. The U-back, scoop neck and wide straps keep it in place when you are upside down on the reformer, and the pads are removable. Sold by CRZ YOGA.",
          "price": "$28.00",
          "sale2026": {
            "price": "$23.80",
            "pct": 15
          }
        },
        {
          "asin": "B09X9Y5S8G",
          "name": "CRZ YOGA Butterluxe Racerback Tank",
          "badge": "Fitted tank",
          "note": "A fitted racerback tank with a built-in bra and removable pads, in CRZ YOGA's ultra-soft Butterluxe fabric. It is cut tight and sits between the waist and high hip, so it does not fall over your face during inversions. Light support: layer a sports bra under it if you need more. Sold by CRZ YOGA.",
          "price": "$32.00",
          "sale2026": {
            "price": "$27.20",
            "pct": 15
          }
        }
      ]
    },
    {
      "id": "socks",
      "title": "Grip socks",
      "intro": "Most studios require them, and they are the easiest thing to stock up on during a sale.",
      "items": [
        {
          "asin": "B0GFPGMWWS",
          "name": "TAVI Stacy Slouch Pilates Socks (2-Pack)",
          "badge": "Most stylish",
          "note": "TAVI's Stacy socks have a scrunchy slouch-sock look with a patented triangle grip sole designed with Pilates instructors. They are a closed-toe style in a certified organic cotton knit, with an arch band for support. TAVI says the grips do not peel off and the colors do not fade. Two pairs per pack, sold by The Active Footwear Store.",
          "price": "$40.00",
          "sale2026": {
            "price": "$30.40",
            "pct": 24
          }
        },
        {
          "asin": "B072F6QR84",
          "name": "Tucketts Toeless Grip Socks",
          "badge": "Best toeless",
          "note": "Toeless grip socks with an open-toe design, so your toes can spread and grip the footbar, and wide feet or bunions are not squeezed. They are knit left- and right-specific so they do not twist mid-class, from 70% recycled cotton. Made in Colombia by a women-owned brand. One pair (S/M fits US 6 to 9).",
          "price": "$18.99",
          "sale2026": {
            "price": "$14.99",
            "pct": 17
          }
        },
        {
          "asin": "B0DQ53GSP5",
          "name": "Muezna Pilates Grip Socks (6 Pairs)",
          "badge": "Best multi-pack",
          "note": "Six pairs of closed-toe grip socks with silicone dots across the sole, in a breathable mid-weight cotton blend. Closed toes are quicker to pull on than toe socks. Medium fits women's US 5 to 8; Large fits women's 8.5 to 11 or men's 6 to 9. At about a dollar a pair, they are the cheapest way to cover a week of classes.",
          "price": "$7.99",
          "sale2026": {
            "price": "$6.79",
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
      "h": "Check the size and color.",
      "b": "Activewear prices on Amazon often vary by size and color, and the deal may only apply to some. Check the variant you actually want."
    },
    {
      "h": "Check the returns window.",
      "b": "Amazon usually extends holiday returns on many items bought from November: confirm on the product page before you buy."
    }
  ],
  "faqs": [
    {
      "q": "Do leggings go on sale on Black Friday?",
      "a": "Yes: activewear is one of the most discounted categories. Prices often vary by color and size, so check the exact variant you want."
    },
    {
      "q": "Are lululemon or Alo on sale on Amazon?",
      "a": "lululemon and Alo do not sell their own products on Amazon, so you will not find their official Black Friday deals there. The brands on this page sell on Amazon directly."
    },
    {
      "q": "Which grip socks are worth stocking up on?",
      "a": "A multi-pack like Muezna's six pairs covers a week of classes. For a single favorite pair, toesox and TAVI are studio staples."
    }
  ],
  "guides": [
    {
      "label": "best Pilates leggings",
      "href": "/blog/best-pilates-leggings"
    },
    {
      "label": "Pilates sports bras",
      "href": "/blog/best-pilates-sports-bra"
    },
    {
      "label": "Pilates grip socks",
      "href": "/blog/best-pilates-grip-socks"
    },
    {
      "label": "Pilates sets",
      "href": "/blog/best-pilates-sets"
    }
  ]
};

export default function Page() {
  return <DealsGuide {...GUIDE} />;
}
