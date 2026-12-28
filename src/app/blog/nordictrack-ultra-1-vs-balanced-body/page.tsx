import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "nordictrack-ultra-1-vs-balanced-body";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-white-reformer-plaster.png";
const CHECKED = "December 28, 2026";
const CHECKED_ISO = "2026-12-28";
const TITLE = "NordicTrack Ultra 1 vs Balanced Body: Reformers Compared";
const DESCRIPTION = "NordicTrack Ultra 1 vs Balanced Body reformers on published specs: price, push-button vs manual springs, screen and iFIT membership, size, weight and warranty.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const ultra: GuideItem = {
  id: "nordictrack-ultra-1", badge: "Connected reformer", name: "NordicTrack Ultra 1 Reformer with 1-Month iFIT Pro Membership", brand: "NordicTrack", price: "$4,999.99", url: amz("B0H8VVSJ1C"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["24 in HD touchscreen that tilts, pivots and swivels", "3 push-button resistance controls: green 22 lb, blue 33 lb, red 44 lb, for 7 combinations from 22 lb to 99 lb", "Springs enclosed in what NordicTrack calls the Smart Spine", "109.6 in long × 30.1 in wide × 33.2 in high, 198 lb, per the listing", "Two cane-shaped footbars with 4 positions"],
  body: "A reformer built around a screen and guided classes. Resistance is chosen by pressing buttons, not by hooking springs, and the springs are enclosed. It suits someone who wants an instructor on screen and simple, numbered resistance.",
  pros: ["Resistance in pounds, changed at the push of a button", "Large screen with reformer classes", "In stock and sold by Amazon.com when we checked"], cons: ["Seven resistance steps, with a lightest setting of 22 lb", "Content needs a paid iFIT Pro membership after the included month", "Jump board, box and mat are sold separately in the US, per NordicTrack's launch release"],
};

const metro: GuideItem = {
  id: "balanced-body-metro-iq", badge: "Balanced Body on Amazon", name: "Balanced Body Metro IQ Reformer", brand: "Balanced Body", price: "$2,524.00", url: amz("B09HNCMTZL"),
  availability: "back-order", soldBy: "Balanced Body Inc.",
  specs: ["5 Signature Springs: 3 red (medium), 1 blue (light), 1 yellow (very light)", "96 in long × 23 in wide × 9 in high, 85 lb, per Balanced Body", "Telescoping frame shortens to about 62 in", "4-position footbar; 2-year warranty for non-commercial use, per Balanced Body"],
  body: "The one Balanced Body reformer Amazon had available to order when we checked. It is a manual-spring reformer with no screen and no membership. Balanced Body describes it as designed specifically for home use.",
  pros: ["About half the price of the Ultra 1", "Traditional springs, as used in studios", "Stores in a much smaller space"], cons: ["Amazon showed a later ship date, not immediate stock", "No screen: you bring your own tablet and classes", "Sits low to the floor"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "NordicTrack Ultra 1 vs Balanced Body",
  eyebrow: "Reformers",
  eyebrowAccent: "Compared",
  h1: "NordicTrack Ultra 1 vs Balanced Body",
  h1Accent: "Reformers Compared on Published Specs",
  readTime: "9 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A white Pilates reformer against a plaster wall",
  heroCaption: "A screen and buttons, or springs and hooks",
  intro: [
    "The NordicTrack Ultra 1 is a reformer with a 24 inch screen, push-button resistance and iFIT classes, priced at $4,999.99 on Amazon. Balanced Body makes traditional reformers with manual springs and no screen: the Allegro 2 starts at $4,050 direct from Balanced Body, and the home-use Metro IQ was $2,524 on Amazon. Choose the NordicTrack for guided classes built into the machine. Choose Balanced Body for the spring system studios use and no subscription.",
    "This comparison is based on published specifications from the manufacturers, their product data and the Amazon listings. We have not used either machine. Where the makers' own pages could not be opened or do not state something, we say so.",
  ],
  blocks: [
    {
      kind: "table",
      id: "at-a-glance",
      eyebrow: "At a glance",
      heading: "NordicTrack Ultra 1 vs Balanced Body Allegro 2 and Metro IQ",
      columns: ["", "NordicTrack Ultra 1", "Balanced Body Allegro 2", "Balanced Body Metro IQ"],
      rows: [
        ["Price", "$4,999.99 on Amazon", "From $4,050 on Balanced Body's store", "$2,524 on Amazon; $2,350 on Balanced Body's store"],
        ["On Amazon", "In stock, sold by Amazon.com", "Not available when checked", "Orderable with a later ship date, sold by Balanced Body Inc."],
        ["Resistance", "Enclosed springs chosen with 3 buttons: 22, 33 and 44 lb, 7 combinations, 22 to 99 lb", "5 manual springs: 3 red, 1 blue, 1 yellow", "5 manual springs: 3 red, 1 blue, 1 yellow"],
        ["Screen and classes", "24 in touchscreen with iFIT classes", "None. Balanced Body's streaming service is separate", "None. Balanced Body's streaming service is separate"],
        ["Membership", "Paid iFIT Pro membership for content; 1 month included with this listing", "None needed", "None needed"],
        ["Size in use", "109.6 × 30.1 × 33.2 in, per the listing", "94 × 25 × 15 in with legs", "96 × 23 × 9 in"],
        ["Weight", "198 lb", "148 lb, or 155 lb with legs", "85 lb"],
        ["Maximum user weight", "300 lb, per NordicTrack's product data", "Not published", "Not published"],
        ["Footbar", "Two cane-shaped footbars, 4 positions", "Infinity footbar, 4 vertical and 9 horizontal positions", "4 positions"],
        ["Warranty", "5 years frame; 1 year parts, tablet and labor", "10 years frame; 2 years moving parts and springs", "2 years, non-commercial use only"],
        ["Storage", "No folded size published", "Can be stood on end with optional wheels", "Frame shortens to about 62 in"],
      ],
      note: "Checked on December 28, 2026. Amazon prices and stock from Amazon's product data. NordicTrack details from the Amazon listing, NordicTrack's syndicated product data and its launch release; nordictrack.com could not be opened when we checked. Balanced Body details from pilates.com and its store, where all three reformers showed as sold out.",
    },
    {
      kind: "prose",
      eyebrow: "The core difference",
      heading: "Springs and resistance control",
      paragraphs: [
        "On a Balanced Body reformer you hook springs onto a bar by hand. Five springs in three strengths give many combinations: Balanced Body says the Metro IQ offers up to 46 resistance options. Balanced Body names its levels (very light, light, medium) and publishes no pound figures.",
        "On the Ultra 1 the springs are enclosed and you press buttons. Three buttons, green at 22 lb, blue at 33 lb and red at 44 lb, combine into seven settings from 22 lb to 99 lb, according to the listing. NordicTrack presents the enclosure as protection from pinching.",
        "Each approach costs something. Buttons are quicker and clearer, and the numbers mean you always know the load. But seven steps is far coarser than five separate springs, and the lightest setting is 22 lb. Balanced Body's very light spring exists for work where little support or load is wanted, and the Ultra 1's published settings show no equivalent.",
        "If you take studio classes, the manual system is the one you already know, and it is the one almost every instructor and online class assumes.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "Content",
      heading: "Screen, classes and the iFIT membership",
      paragraphs: [
        "The Ultra 1 has a 24 inch HD touchscreen that tilts, pivots and swivels. NordicTrack's launch release counts more than 75 reformer programs and over 200 mat Pilates workouts on iFIT.",
        "NordicTrack's product data states that a paid iFIT Pro membership is required with the equipment purchase and to access content and features, that the membership renews automatically unless cancelled, and that a free iFIT account and Wi-Fi are required to operate the equipment. The Amazon listing we checked includes one month of iFIT Pro.",
        "We could not confirm the current price of iFIT Pro: iFIT's pricing page did not open for us on December 28, 2026. Check it before you buy, and add a year of membership to the price of the machine when you compare. We also could not confirm from NordicTrack's own pages how much of the machine works without an active membership.",
        "Balanced Body reformers have no screen and need no account. Its optional streaming service costs $19.99 a month or $199.99 a year with a 30-day free trial, and Balanced Body says all equipment includes access to a free videos section. Any other platform works too, since the reformer does not care what you watch.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "The room",
      heading: "Footprint and weight",
      paragraphs: [
        "The Ultra 1 is the largest of the three. Amazon's data gives 109.6 in long, 30.1 in wide and 33.2 in high, and 198 lb. Retailer listings give slightly different figures depending on where the screen is positioned, so measure against the listing you buy from. No folded or stored size is published.",
        "The Allegro 2 is 94 in long and 25 in wide at the frame, and weighs 155 lb with legs. The Metro IQ is 96 in long in use, 23 in wide and 9 in high, weighs 85 lb, and shortens to about 62 in to go under a bed.",
        "At 198 lb the Ultra 1 is a permanent piece of furniture. That weight should help it stay put, and it also means choosing its place once.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "After the purchase",
      heading: "Warranty and delivery",
      paragraphs: [
        "NordicTrack's product data lists a 5-year frame warranty with 1 year on parts, 1 year on the tablet and 1 year of labor. One US retailer shows longer parts cover, so read the warranty on the listing you buy from.",
        "Balanced Body lists a 10-year frame warranty on the Allegro 2, with 2 years on moving parts and on its Signature Springs. The Metro IQ has a 2-year warranty that covers non-commercial use only.",
        "On delivery, Balanced Body's own store charges freight to the buyer, with a paid option to have large equipment carried inside and unpacked. NordicTrack's own delivery terms could not be confirmed. For either machine bought on Amazon, the delivery terms are those shown on the Amazon listing at checkout, so read them before ordering a 198 lb box.",
        "One more cost to count: NordicTrack's release says the jump board, Pilates box and reformer mat are sold separately in the US. Balanced Body also sells its box and jump board separately.",
      ],
    },
    {
      kind: "cards",
      eyebrow: "Which one",
      heading: "Who each machine suits",
      cards: [
        { h: "NordicTrack Ultra 1", b: "You want classes on a built-in screen, resistance you set with a button, and enclosed springs. You are comfortable paying for a membership and have a permanent spot about 9 ft long." },
        { h: "Balanced Body Allegro 2", b: "You take studio classes on Balanced Body machines and want the same springs and footbar at home, with a long frame warranty and no subscription. Order direct from Balanced Body." },
        { h: "Balanced Body Metro IQ", b: "You want Balanced Body springs at about half the price and need to store the machine. You accept a low, light frame and bring your own tablet." },
        { h: "Neither", b: "If the budget is well under $2,000, see our home reformer guide, which starts far lower." },
      ],
    },
    {
      kind: "products",
      id: "on-amazon",
      eyebrow: "On Amazon",
      heading: "The two you can order on Amazon",
      intro: "Prices, stock and sellers from Amazon on December 28, 2026.",
      items: [ultra, metro],
    },
  ],
  faqs: [
    { q: "Is the NordicTrack Ultra 1 a real Pilates reformer?", a: "It has a sliding carriage, springs, straps and footbars like a reformer. It differs from traditional reformers in how resistance is set: three buttons select enclosed springs in seven combinations from 22 lb to 99 lb, where a traditional reformer has springs you hook on by hand." },
    { q: "How much is the NordicTrack Ultra 1?", a: "$4,999.99 on Amazon on December 28, 2026, in stock and sold by Amazon.com. NordicTrack's launch release gave $4,999." },
    { q: "Do you need an iFIT membership for the NordicTrack reformer?", a: "NordicTrack's product data says a paid iFIT Pro membership is required with the purchase and to access content and features, and that a free iFIT account and Wi-Fi are required to operate the equipment. The Amazon listing we checked includes one month. We could not confirm the current membership price." },
    { q: "Does Balanced Body sell reformers on Amazon?", a: "Yes, through its own Amazon store, but stock comes and goes. On December 28, 2026 the Metro IQ could be ordered with a later ship date, and the other Balanced Body reformers we checked were unavailable. The full range is sold on Balanced Body's own site." },
    { q: "Which is better for someone who takes studio classes?", a: "A manual-spring reformer is closer to what you use in class, and a Balanced Body machine keeps the same spring colors if your studio uses that brand. The Ultra 1 suits people who would rather follow its on-screen classes." },
    { q: "Which takes up less space?", a: "The Balanced Body Metro IQ: 96 in long in use and about 62 in when shortened for storage, at 85 lb. The Ultra 1 is 109.6 in long and 198 lb, with no stored size published." },
    { q: "Have you tested these reformers?", a: "No. This comparison uses published specifications, the makers' product data and the Amazon listings." },
  ],
  related: [
    { title: "Best Pilates Reformer Brands", excerpt: "Balanced Body, Merrithew, Align-Pilates, Gratz and more.", href: "/blog/best-pilates-reformer-brands", imageUrl: "/pictures/stitch-reformers-aerial-row.png", category: "Reformers", readTime: "12 min read" },
    { title: "Best Home Pilates Reformer", excerpt: "Home reformers at every budget.", href: "/blog/best-home-pilates-reformer", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Equipment", readTime: "11 min read" },
    { title: "Reformer Pilates at Home: Moving From Studio Classes", excerpt: "What changes when you leave the studio machine.", href: "/blog/reformer-pilates-at-home-from-studio-classes", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Reformers", readTime: "11 min read" },
    { title: "Reformer Springs Explained: Studio vs Home", excerpt: "Spring colors by brand, from each maker's own pages.", href: "/blog/reformer-spring-settings-studio-vs-home", imageUrl: "/pictures/stitch-reformer-spring-detail.png", category: "Reformers", readTime: "9 min read" },
    { title: "Best Pilates Reformers Under $5,000", excerpt: "Premium home and studio machines.", href: "/blog/best-pilates-reformer-under-5000", imageUrl: "/pictures/stitch-luxury-studio-wide.png", category: "Equipment", readTime: "11 min read" },
    { title: "Best Online Pilates Classes", excerpt: "Platforms compared, including reformer libraries.", href: "/blog/best-online-pilates-classes", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guides", readTime: "9 min read" },
  ],
  sources: [
    { label: "NordicTrack Ultra 1 Reformer: manufacturer product data (membership terms, warranty, weight limit)", url: "https://sites.salsify.com/0a39d6d6-675a-4092-b12e-be28c83dd911/29dd7757-7a2c-4474-92d3-7b5561bdd942/product/NTPL99926-1M00/NordicTrack-Ultra-1-Reformer/" },
    { label: "NordicTrack launch release for the Ultra 1 Reformer, as republished", url: "https://menafn.com/1111139822/Nordictracks-Most-Ambitious-Pilates-Machine-Yet-Introducing-The-Ultra-1-Reformer" },
    { label: "Balanced Body: Allegro 2 Reformer", url: "https://www.pilates.com/products/allegro-2-reformer/" },
    { label: "Balanced Body: Metro IQ Reformer", url: "https://www.pilates.com/products/metro-iq-reformer/" },
    { label: "Balanced Body store: reformer prices", url: "https://checkout.pilates.com/collections/pilates-reformers" },
    { label: "Balanced Body: returns and warranty", url: "https://www.pilates.com/returns-and-warranty/" },
    { label: "Balanced Body: shipping", url: "https://www.pilates.com/shipping-order-guarantee/" },
    { label: "Balanced Body: streaming video", url: "https://video.pilates.com/" },
    { label: "Balanced Body: Signature Springs", url: "https://www.pilates.com/products/pilates-reformer-signature-springs/" },
  ],
  ctaTitle: "Try both styles in a studio first",
  ctaSubtitle: "Use our city guides to find reformer studios near you.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["nordictrack reformer", "nordictrack vs balanced body reformer", "nordictrack ultra 1 reformer", "nordictrack pilates reformer", "nordictrack ultra 1 vs allegro 2", "nordictrack reformer ifit"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A white Pilates reformer against a plaster wall" }] },
  twitter: { card: "summary_large_image", title: "NordicTrack Ultra 1 vs Balanced Body", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
