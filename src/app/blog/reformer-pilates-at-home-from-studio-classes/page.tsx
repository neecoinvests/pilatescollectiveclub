import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "reformer-pilates-at-home-from-studio-classes";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-reformer-sunlit-minimal.png";
const CHECKED = "December 28, 2026";
const CHECKED_ISO = "2026-12-28";
const TITLE = "Reformer Pilates at Home: Moving From Studio Classes";
const DESCRIPTION = "Moving from studio reformer classes to a home reformer: the closest home machine to your studio's, what will feel different, and a first month checklist.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const metro: GuideItem = {
  id: "balanced-body-metro-iq", badge: "If your studio uses Balanced Body", name: "Balanced Body Metro IQ Reformer", brand: "Balanced Body", price: "$2,524.00", url: amz("B09HNCMTZL"),
  availability: "back-order", soldBy: "Balanced Body Inc.",
  specs: ["96 in long × 23 in wide × 9 in high, 85 lb, per Balanced Body", "5 Signature Springs: 3 red, 1 blue, 1 yellow", "Telescoping frame shortens to about 62 in for storage", "4-position footbar; 2-year warranty for non-commercial use, per Balanced Body"],
  body: "Balanced Body describes the Metro IQ as designed specifically for home use. It carries the same spring colors as the brand's studio machines, which is the main thing that will feel familiar. It sits much lower than a studio reformer on legs and weighs about half as much.",
  pros: ["Same spring colors as Balanced Body studio reformers", "Shortens to store under a bed, per the listing"], cons: ["Low to the floor compared with a studio machine", "Amazon showed a later ship date when we checked; Balanced Body's own store listed it at $2,350"],
};

const align: GuideItem = {
  id: "align-pilates-c8-pro", badge: "If your studio uses Align-Pilates", name: "Align-Pilates C8-Pro Reformer", brand: "Align-Pilates", price: "$2,750.00", url: amz("B099ZJ4C25"),
  availability: "in-stock", soldBy: "Merrithew",
  specs: ["239.5 cm long × 66 cm wide × 26 cm high, per the listing", "Suitable for users 145 cm to 193 cm; max user weight 150 kg, per the listing", "Uses the same springs as Align's professional reformers, per the listing", "Stackable; optional leg extensions raise the bed to 44 cm"],
  body: "The C8-Pro is a studio-format machine that the listing also presents for home use. Because it uses Align's standard springs, settings from an Align studio machine carry over more directly than with any home-only model.",
  pros: ["Studio-format frame and springs", "Higher weight rating than most home machines"], cons: ["Does not fold", "Low bed unless you add the optional legs"],
};

const box: GuideItem = {
  id: "balanced-body-sitting-box-lite", badge: "The accessory studios take for granted", name: "Balanced Body Sitting Box Lite", brand: "Balanced Body", price: "$150.00", url: amz("B0723DT2JP"),
  availability: "in-stock", soldBy: "Balanced Body Inc.",
  specs: ["31 in × 17 in × 10.75 in, 4.5 lb, per the listing", "High-density foam with a textured non-slip top", "Fits over the shoulder rests of all Balanced Body reformers, per the listing"],
  body: "In a studio the box is simply there. At home, many reformers ship without one, and every long-box and short-box exercise from class depends on it. Check what your machine includes before your first session.",
  pros: ["Light enough to move with one hand", "Made by the reformer manufacturer"], cons: ["Sized for Balanced Body reformers; check fit on other brands"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Reformer Pilates at Home",
  eyebrow: "Reformers",
  eyebrowAccent: "Studio to home",
  h1: "Reformer Pilates at Home",
  h1Accent: "Moving From Studio Classes",
  readTime: "11 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A Pilates reformer in a sunlit room at home",
  heroCaption: "Your machine, your settings, nobody watching",
  intro: [
    "A home reformer will not feel like the one in your studio, even from the same brand. Home models are lighter, lower and often shorter, and their spring sets differ. The bigger change is that nobody sets the springs, watches your form or spots you. This page is for people who already take reformer classes and want to practice at home without losing what the studio gives them.",
    "It covers which home machine is closest to the one you use now, what will feel different, how much room you need, which classes to keep, and what to do in the first month. For the full list of machines by budget, see our home reformer guide; this page does not repeat it.",
  ],
  blocks: [
    {
      kind: "table",
      id: "studio-to-home",
      eyebrow: "Start here",
      heading: "Your studio machine and its closest home option",
      intro: "Look at the maker's badge on the frame or ask the front desk which reformer the studio uses. Then stay in the same brand if you can, so that the spring colors still mean what you think they mean.",
      columns: ["In the studio", "Closest home option", "What changes"],
      rows: [
        ["Balanced Body Studio Reformer or Allegro 2", "Balanced Body Metro IQ. Balanced Body also sells the Allegro 2 itself for home use, from $4,050 direct", "Metro IQ: 85 lb against 155 lb for an Allegro 2 on legs, and 9 in high against 15 in. Same red, blue and yellow springs"],
        ["Merrithew SPX Max or V2 Max", "Merrithew At Home SPX", "Spring set is four 100% and one 50%; the studio SPX Max has three 100%, one 50% and one 25%. Weight limit 250 lb against 350 lb"],
        ["Align-Pilates studio reformer", "Align-Pilates C8-Pro, or the folding F3", "The F3 has four springs (2 strong, 1 medium, 1 light) where Align's commercial machines have five (1 strong, 2 medium, 2 light)"],
        ["A Megaformer in a Lagree studio", "The Micro by Lagree Fitness", "About 71 in long and 53 lb against 125 in and 395 lb for a Mega Pro, with 4 springs against 8. See our Lagree guides"],
        ["A chain's own custom machine", "No home version", "Choose a home reformer on its own merits and expect to relearn the settings"],
      ],
      note: "Specifications from each manufacturer's own pages, read on December 28, 2026 and linked under Sources. Balanced Body's store lists its equipment commonly used in Club Pilates locations, with the Studio Reformer as the reformer. Merrithew describes the V2 Max as the first choice for clubs, gyms and studios with dedicated space.",
    },
    {
      kind: "cards",
      eyebrow: "On the machine",
      heading: "What will feel different at home",
      cards: [
        { h: "Springs or cords", b: "Studio reformers use steel springs. Many lower-priced home machines use elastic cords, and settings do not translate between the two. Even with springs, a home set can differ from the studio set of the same brand." },
        { h: "Carriage travel and length", b: "Home machines are often a little shorter. If you are tall, check the maximum user height or the frame length before buying: full leg extension is the first thing a short frame takes away." },
        { h: "Stability", b: "A studio reformer is heavy and stays put. A home machine that weighs half as much can shift on a smooth floor during standing or jumping work. A mat or non-slip pads under the feet helps." },
        { h: "Footbar", b: "Studio footbars usually have more positions. Balanced Body lists a 4-position footbar on the Metro IQ; its Allegro 2 footbar has 4 vertical and 9 horizontal positions." },
        { h: "Height", b: "Most studio reformers stand on legs. Many home reformers sit close to the floor, which changes getting on and off and any exercise that starts with one foot on the ground." },
        { h: "What is in the box", b: "Studios have a sitting box, a jump board and loops of several sizes within reach. At home these are often extras. Check the included accessories against the classes you take." },
      ],
    },
    {
      kind: "prose",
      eyebrow: "The room",
      heading: "How much space you need",
      paragraphs: [
        "Plan for the frame plus room to move around it. The home machines in the table above are about 8 ft long (96 in for the Metro IQ and 97.5 in for the At Home SPX) and 23 to 26 in wide at the frame.",
        "Merrithew's At Home SPX manual says to allow at least two feet of clear space on either side of the reformer. Add room at the foot end for standing work and at the head end for arms and straps overhead.",
        "If the machine has to be put away after each session, storage shapes the choice more than anything else. A telescoping or folding frame is a real advantage only if you will in fact store it. Our guide to reformer dimensions and space requirements has the measurements for more models.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "The honest part",
      heading: "What you lose without an instructor",
      paragraphs: [
        "The manufacturers are blunt about this. Balanced Body's reformer safety guide says its reformers are only to be used under the supervision of a Pilates instructor specifically trained in their safe use. Merrithew's home manual says inexperienced or first-time users should only use the equipment under the supervision of a trained professional.",
        "You lose three things in particular. First, correction: nobody tells you that your ribs have flared or one hip has dropped. Second, setup: the instructor chooses the springs, the footbar and the strap length, and now you do. Third, spotting: Balanced Body's guide states that advanced exercises require spotting and instruction, and names the Long Back Stretch, Jackknife, Control Back and Tendon Stretch as examples.",
        "You also lose the pace of a class. Alone, it is easy to rush the parts you dislike and to stop early. A recorded class from a platform with reformer content helps with pacing, though it cannot see you.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "A mixed week",
      heading: "Which classes to keep",
      paragraphs: [
        "Moving home does not have to mean leaving the studio. A common arrangement is to do the repertoire you know well at home and keep the studio for what you cannot safely do alone.",
        "Keep a class or a private session for anything new, for standing work on the moving carriage, and for the advanced exercises that manufacturers say need a spotter. Balanced Body's guide calls standing on a moving carriage complex and potentially dangerous.",
        "A private session on your own type of machine is worth more than a group class at this point. Ask the instructor to check your spring choices for the exercises you plan to do at home and to watch your form on each one.",
        "How often to go is a budget question as much as a training one. Our guide to the cost of a home reformer against a studio membership works through the numbers.",
      ],
    },
    {
      kind: "steps",
      id: "first-month",
      eyebrow: "Checklist",
      heading: "Your first month with a home reformer",
      steps: [
        { h: "Before it arrives: measure", b: "Mark the frame length and width on the floor with tape, add clearance on both sides, and check the route in through doors and stairs. Check the delivery terms: some large machines are left at the curb." },
        { h: "Day one: read the manual", b: "Find the spring chart, the weight limit and the list of safety checks for your model. Balanced Body's manual says to make sure springs are securely attached before use." },
        { h: "Week one: basics only", b: "Stay with exercises you have done many times in class, lying or seated, at a light to medium setting. Learn how your footbar, headrest and ropes adjust." },
        { h: "Week two: set your own springs", b: "For each exercise, note the setting that lets you move smoothly with no slack in the ropes and no bouncing springs. Write the settings down." },
        { h: "Week three: add a recorded class", b: "Follow a reformer class from an online platform, pausing to change springs. Skip anything you have not done under an instructor's eye." },
        { h: "Week four: get checked", b: "Book a private session or a class and ask for feedback on form. Bring your list of home settings and questions." },
        { h: "Every week: look the machine over", b: "Merrithew's home manual says to inspect springs weekly for wear and damage and to check that the footbar is secure daily. Balanced Body says to keep at least two springs attached when the reformer is not in use." },
      ],
    },
    {
      kind: "products",
      id: "home-options",
      eyebrow: "On Amazon",
      heading: "Two studio-brand machines and the box",
      intro: "The two studio-brand home options from the table that are not in our home reformer guide, plus the accessory most often missing at home. Prices and stock from Amazon on December 28, 2026.",
      items: [metro, align, box],
    },
  ],
  faqs: [
    { q: "Can you do reformer Pilates at home?", a: "Yes, if you have a reformer and already know the exercises. Manufacturers advise that new users learn under a trained instructor first: Merrithew's home manual says inexperienced or first-time users should only use the equipment under professional supervision." },
    { q: "Is a home reformer the same as a studio reformer?", a: "No. Home models are usually lighter, lower and sometimes shorter, with a different spring set. Balanced Body's Metro IQ weighs 85 lb; its Allegro 2 weighs 155 lb with legs. Some home machines use elastic cords in place of springs." },
    { q: "Which home reformer is closest to a studio reformer?", a: "One from the same manufacturer as your studio's machine. Balanced Body sells the Metro IQ for home use and also offers the Allegro 2 to home buyers. Merrithew sells the At Home SPX. Align-Pilates sells the C8-Pro and the folding F3." },
    { q: "How much space do I need for a reformer at home?", a: "About 8 ft by 2 ft for the frame of a typical home reformer, plus clearance. Merrithew's manual says to allow at least two feet of clear space on either side." },
    { q: "Should I keep going to studio classes if I buy a reformer?", a: "It is worth keeping some. Use the studio for new exercises, standing work and anything advanced, and for regular feedback on form. Balanced Body's safety guide says advanced exercises require spotting and instruction." },
    { q: "Do studio spring settings work on a home reformer?", a: "Not reliably. Spring colors differ by brand, and home spring sets differ from studio sets even within a brand. Our guide to reformer springs has each maker's own chart." },
    { q: "Do I need a sitting box at home?", a: "If your classes use the long box or short box, yes. Many home reformers do not include one, so check the list of included accessories." },
  ],
  related: [
    { title: "Best Home Pilates Reformer", excerpt: "The full list of home reformers at every budget.", href: "/blog/best-home-pilates-reformer", imageUrl: "/pictures/stitch-white-reformer-plaster.png", category: "Equipment", readTime: "11 min read" },
    { title: "Reformer Springs Explained: Studio vs Home", excerpt: "Spring colors by brand, from each maker's own pages.", href: "/blog/reformer-spring-settings-studio-vs-home", imageUrl: "/pictures/stitch-reformer-spring-detail.png", category: "Reformers", readTime: "9 min read" },
    { title: "Home Reformer vs Studio Membership: The Break-Even", excerpt: "When a home reformer costs less than classes.", href: "/blog/home-reformer-vs-studio-membership-cost", imageUrl: "/pictures/stitch-studio-reception.png", category: "Reformers", readTime: "9 min read" },
    { title: "Commercial vs Home Pilates Reformer", excerpt: "For studio buyers: frame, warranty and duty cycle.", href: "/blog/commercial-vs-home-pilates-reformer", imageUrl: "/pictures/stitch-reformer-row-studio.png", category: "Reformers", readTime: "13 min read" },
    { title: "Reformer Dimensions and Space Requirements", excerpt: "Measurements and clearances by model.", href: "/blog/pilates-reformer-dimensions-and-space-requirements", imageUrl: "/pictures/stitch-studio-open-window.png", category: "Reformers", readTime: "9 min read" },
    { title: "Best Online Pilates Classes", excerpt: "Platforms compared, including reformer libraries.", href: "/blog/best-online-pilates-classes", imageUrl: "/pictures/stitch-mat-setup-beige.png", category: "Guides", readTime: "9 min read" },
    { title: "How to Set Up a Home Pilates Studio", excerpt: "Flooring, light, mirrors and storage.", href: "/blog/home-pilates-studio-setup", imageUrl: "/pictures/stitch-studio-windowsill.png", category: "Guides", readTime: "14 min read" },
    { title: "Switching From Lagree Classes to Lagree at Home", excerpt: "From the Megaformer to the Micro.", href: "/blog/lagree-at-home-from-studio-classes", imageUrl: "/pictures/stitch-reformer-morning-light.png", category: "Lagree", readTime: "9 min read" },
  ],
  sources: [
    { label: "Balanced Body: Reformer usage safety guide", url: "https://s3.amazonaws.com/s3.pilates.com/resources/instructions/Reformer_safety_document_print_12_28_23.pdf" },
    { label: "Balanced Body: Allegro 2 instructions for use", url: "https://s3.amazonaws.com/s3.pilates.com/resources/10828_Allegro2_CE_CompleteManual_web_5_24_24.pdf" },
    { label: "Balanced Body: Metro IQ Reformer", url: "https://www.pilates.com/products/metro-iq-pilates-reformer" },
    { label: "Balanced Body: Allegro 2 Reformer", url: "https://www.pilates.com/products/allegro-2-reformer/" },
    { label: "Balanced Body store: products commonly used in Club Pilates locations", url: "https://checkout.pilates.com/collections/club-pilates-products" },
    { label: "Merrithew: At Home SPX Reformer owner's manual", url: "https://mobilecontent.costco.com/live/resource/img/static-ca-pdf/4000217313-EN.pdf" },
    { label: "Merrithew: At Home SPX Reformer Essential", url: "https://www.merrithew.com/shop/ProductDetail/ST11090_At-Home-Spx-Reformer-Essential-With-Vertical-Stand" },
    { label: "Merrithew: SPX Max Reformer bundle", url: "https://www.merrithew.com/shop/ProductDetail/ST11049_Spx-Max-Reformer-Bundle-With-Tall-Box" },
    { label: "Merrithew: professional reformers", url: "https://www.merrithew.com/shop/pilates-reformers/professional" },
    { label: "Align-Pilates: spring information", url: "https://align-pilates.com/resources/spring-information/" },
    { label: "Lagree Fitness: Micro", url: "https://www.lagreefitness.com/micro" },
    { label: "Lagree Fitness: Mega Pro", url: "https://www.lagreefitness.com/mega-pro" },
  ],
  ctaTitle: "Keep a studio in your week",
  ctaSubtitle: "Use our city guides to find reformer studios near you.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["reformer pilates at home", "studio pilates reformer", "home reformer vs studio", "pilates reformer at home", "home reformer vs studio reformer", "reformer pilates at home vs studio"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A Pilates reformer in a sunlit room at home" }] },
  twitter: { card: "summary_large_image", title: "Reformer Pilates at Home", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
