import type { Metadata } from "next";
import DealsGuide, { type DealsGuideProps } from "@/components/DealsGuide";

const PAGE_URL = "https://pilatescollectiveclub.com/blog/black-friday-pilates-gifts-under-50";
const HERO_IMAGE = "https://pilatescollectiveclub.com/pictures/stitch-props-cork-ring.png";

export const metadata: Metadata = {
  title: "Pilates Gifts Under $50: Black Friday and Cyber Monday 2026",
  description: "Five Pilates gifts under $50 that were on an Amazon Cyber Monday Deal in 2026: a Pilates ring, bands, grip socks, a foam roller and a gym tote, with sale and regular prices.",
  keywords: ["pilates gifts under 50", "black friday pilates gifts", "pilates gift ideas", "gifts for pilates lovers", "pilates stocking stuffers", "pilates christmas gifts", "cheap pilates gifts", "pilates gift guide 2026"],
  openGraph: {
    title: "Pilates Gifts Under $50: Black Friday and Cyber Monday 2026 Picks",
    description: "Five Pilates gifts under $50 that were on an Amazon Cyber Monday Deal in 2026: a Pilates ring, bands, grip socks, a foam roller and a gym tote, with sale and regular prices.",
    type: "article",
    url: PAGE_URL,
    images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "Pilates props including a ring: Pilates gifts under $50" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilates Gifts Under $50: Black Friday and Cyber Monday 2026",
    description: "Five Pilates gifts under $50 that were on an Amazon Cyber Monday Deal in 2026: a Pilates ring, bands, grip socks, a foam roller and a gym tote, with sale and regular prices.",
    images: [HERO_IMAGE],
  },
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

// Regular Amazon prices checked on December 1, 2026 (Creators API), after the sale; sale2026 records each item's event price on November 28.
const GUIDE: DealsGuideProps = {
  "slug": "black-friday-pilates-gifts-under-50",
  "title": "Pilates Gifts Under $50: Black Friday and Cyber Monday 2026 Picks",
  "description": "Five Pilates gifts under $50 that were on an Amazon Cyber Monday Deal in 2026: a Pilates ring, bands, grip socks, a foam roller and a gym tote, with sale and regular prices.",
  "breadcrumb": "Pilates Gifts Under $50",
  "eyebrow": "Gifts",
  "h1": "Pilates Gifts Under $50",
  "h1Accent": "Black Friday and Cyber Monday 2026 Picks",
  "readTime": "6 min read",
  "heroImage": "/pictures/stitch-props-cork-ring.png",
  "heroAlt": "Pilates props including a ring: Pilates gifts under $50",
  "intro": "Black Friday is the best moment to cross Pilates gifts off the list: small props and accessories are exactly what goes on sale. These five useful gifts under $50 were on an Amazon Cyber Monday Deal on November 28, 2026. The sale has ended: each one now shows its regular Amazon price, with the 2026 sale price beside it for reference. For current ideas, see our Christmas gift guides.",
  "sections": [
    {
      "id": "under-20",
      "title": "Under $20",
      "intro": "Stocking fillers that still get used every class.",
      "items": [
        {
          "asin": "B0DQ53GSP5",
          "name": "Muezna Pilates Grip Socks (6 Pairs)",
          "badge": "Stocking filler",
          "note": "Six pairs of closed-toe grip socks with silicone dots across the sole, in a breathable mid-weight cotton blend. Closed toes are quicker to pull on than toe socks. Medium fits women's US 5 to 8; Large fits women's 8.5 to 11 or men's 6 to 9. At about a dollar a pair, they are the cheapest way to cover a week of classes.",
          "price": "$7.99",
          "sale2026": {
            "price": "$6.79",
            "pct": 15
          }
        },
        {
          "asin": "B01A58FHQ8",
          "name": "THERABAND Resistance Bands Set (Beginner Kit)",
          "badge": "Home workout",
          "note": "THERABAND's beginner kit: three 5 ft flat bands in yellow, red and green, rising from about 3 to 6.7 lb of resistance. They are non-latex, so safe for latex allergies, and they fold into a bag pocket. Good for Pilates arm series, rehab and travel workouts. Sold by Amazon.com.",
          "price": "$9.78",
          "sale2026": {
            "price": "$9.78",
            "pct": 29
          }
        },
        {
          "asin": "B086HNGNFZ",
          "name": "Gaiam Pilates Ring (15\")",
          "badge": "Classic prop",
          "note": "A 15\" Pilates ring, the magic circle used in most mat classes, with foam-padded dual handles. It is light and flexible, so you squeeze it between your thighs or hands for inner thigh, arm and core work. Gaiam includes a downloadable exercise guide. Sold by Amazon.com.",
          "price": "$19.06",
          "sale2026": {
            "price": "$11.13",
            "pct": 44
          }
        }
      ]
    },
    {
      "id": "20-35",
      "title": "$20 to $35",
      "intro": "A proper upgrade they would not buy themselves.",
      "items": [
        {
          "asin": "B01BVACFAK",
          "name": "TriggerPoint CORE Foam Roller (18\")",
          "badge": "Compact roller",
          "note": "An 18\" foam roller with TriggerPoint's multi-density grid surface over a solid core, which holds its shape far longer than cheap foam rollers that soften. The short length fits in a gym bag and covers calves, quads, hips and upper back. It comes with access to TriggerPoint's free video library. Sold by Amazon.com.",
          "price": "$34.99",
          "sale2026": {
            "price": "$23.72",
            "pct": 32
          }
        },
        {
          "asin": "B0B1VFNFL1",
          "name": "BAGSMART Gym Tote Bag 24L",
          "badge": "Studio bag",
          "note": "A lightweight 24L nylon tote (1.3 lb) with a built-in yoga mat strap, side pockets for a water bottle, and room for a 15.6\" laptop. It is big enough for a change of clothes and shoes, so it works as a work bag on class days. Sold by BAGSMART.",
          "price": "$26.97",
          "sale2026": {
            "price": "$25.06",
            "pct": 34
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
      "h": "Order early.",
      "b": "Popular sizes and colors sell out, and holiday delivery slows down. Buying on Black Friday leaves time for exchanges."
    },
    {
      "h": "Check the returns window.",
      "b": "Amazon usually extends holiday returns on many items bought from November: confirm on the product page before you buy."
    }
  ],
  "faqs": [
    {
      "q": "What is a good Pilates gift under $50?",
      "a": "Grip socks, a Pilates ring, resistance bands, a foam roller or a gym tote are all useful, under $50 and on a Cyber Monday Deal on this page. If you are not sure what they have, a grip-sock multi-pack is the safest bet."
    },
    {
      "q": "What do you buy someone who does reformer Pilates?",
      "a": "Grip socks are the most useful: most studios require them. A sweat towel and a studio bag are good add-ons."
    },
    {
      "q": "Will these be cheaper on Black Friday?",
      "a": "In 2026 all five were on an Amazon Cyber Monday Deal, which ended on November 30. Each now shows its regular price, with the 2026 sale price beside it."
    }
  ],
  "guides": [
    {
      "label": "Pilates gifts under $50",
      "href": "/blog/best-pilates-gifts-under-50"
    },
    {
      "label": "Pilates Christmas gifts",
      "href": "/blog/best-pilates-christmas-gifts"
    },
    {
      "label": "Pilates starter kit",
      "href": "/blog/best-pilates-starter-kit"
    },
    {
      "label": "Pilates grip socks",
      "href": "/blog/best-pilates-grip-socks"
    }
  ]
};

export default function Page() {
  return <DealsGuide {...GUIDE} />;
}
