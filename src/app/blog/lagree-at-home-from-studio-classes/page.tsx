import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "lagree-at-home-from-studio-classes";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-reformer-morning-light.png";
const CHECKED = "December 28, 2026";
const CHECKED_ISO = "2026-12-28";
const TITLE = "Switching From Lagree Classes to Lagree at Home";
const DESCRIPTION = "Moving from Megaformer classes to a Micro at home: what the machine changes, how to keep the slow tempo alone, which classes to keep and a first month plan.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const platform: GuideItem = {
  id: "lagree-micro-rear-platform", badge: "Adds the back platform", name: "Lagree Fitness Micro Rear Platform", brand: "Lagree Fitness", price: "$290.00", url: amz("B0BKN2LSWD"),
  availability: "low-stock", soldBy: "Lagree Fitness",
  specs: ["10.5 in long × 8.5 in wide × 6 in high, per the listing", "Makes the Micro 81.5 in long when fitted", "The listing names the express lunge, 5th lunge, super crunch and giant wheelbarrow among the moves it adds"],
  body: "A Megaformer has platforms at both ends. The Micro has one until you add this. If the moves you know from class start from the back platform, this is the part that brings them home.",
  pros: ["Made by Lagree Fitness for the Micro", "Required before handlebars can go on the back"], cons: ["Adds 9.5 in to the length", "Close to a third of the price of the machine"],
};

const handles: GuideItem = {
  id: "lagree-micro-handlebars", badge: "Adds handles", name: "Lagree Fitness Micro Handlebars", brand: "Lagree Fitness", price: "$190.00", url: amz("B0BKMP89SH"),
  availability: "low-stock", soldBy: "Lagree Fitness",
  specs: ["Sold as one pair; front and back handlebars are interchangeable", "Pull-pin fitting, no tools, per the listing", "The listing names catfish, twister, spoon and runner's lunge among the moves they are used for", "The rear platform is needed to fit them at the back"],
  body: "Studio machines have handlebars at both ends and most class cues assume them. The Micro ships without. One pair covers one end.",
  pros: ["Fit in seconds, per the listing", "Made by Lagree Fitness for the Micro"], cons: ["Two pairs and the rear platform are needed for handles at both ends"],
};

const timer: GuideItem = {
  id: "gymboss-charge", badge: "Keeps the count", name: "Gymboss Charge Interval Timer", brand: "Gymboss", price: "$26.95", url: amz("B08MV9N83V"),
  availability: "in-stock", soldBy: "Gymboss Timers",
  specs: ["Times one or two intervals from 2 seconds to 99 minutes", "Repeats up to 99 times", "Chime and vibration alerts", "Rechargeable; belt clip included"],
  body: "Without an instructor counting, most people speed up. A timer that buzzes at each change of exercise keeps you honest about how long a block really lasts.",
  pros: ["Vibrates, so no need to watch a screen", "Small enough to clip on"], cons: ["Marks intervals, not individual counts"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "Lagree Classes to Lagree at Home",
  eyebrow: "Lagree",
  eyebrowAccent: "Studio to home",
  h1: "Switching From Lagree Classes",
  h1Accent: "to Lagree at Home",
  readTime: "9 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "A spring-loaded machine in morning light at home",
  heroCaption: "Same method, a much smaller machine",
  intro: [
    "Lagree at home means a different machine from the one in your studio. Studios run Megaformers such as the Mega Pro, which Lagree Fitness lists at 125 inches long and 395 lb with 8 springs. Its home machine, the Micro, is about 6 feet long with 4 springs and no handlebars or back platform unless you add them. The method and the slow tempo carry over. The setup, the cues and the push from an instructor do not.",
    "This page is for people who already take Lagree classes. It covers what changes on the Micro, how to hold the tempo alone, which classes are worth keeping and a plan for the first month. For the machine itself and the full cost, see our Lagree at home guide and Micro review. We are not affiliated with Lagree Fitness.",
  ],
  blocks: [
    {
      kind: "table",
      id: "studio-vs-home",
      eyebrow: "The machines",
      heading: "Studio Megaformer vs the Micro at home",
      columns: ["", "Mega Pro (studio)", "Micro (home)", "Micro Pro (home)"],
      rows: [
        ["Length", "125 in", "About 71 in", "About 78 in"],
        ["Weight", "395 lb", "About 53 lb", "About 103 lb"],
        ["Springs", "8: 1 white, 5 black, 2 gray", "4: white, black, gray, red", "4"],
        ["Price", "Not published", "$990", "$1,990"],
        ["Where it lives", "Must remain stationary, per Lagree Fitness", "Stores under a bed or against a wall", "Described by Lagree Fitness as a serious Lagree machine at home"],
      ],
      note: "From Lagree Fitness's own product pages and spring comparison, read on December 28, 2026. The Amazon listing for the Micro gives 72 in × 20 in × 6 in and 60 lb. Lagree Fitness says a Mega requires a dedicated environment and describes the Micro as ideal for apartments, home gyms and multipurpose rooms.",
    },
    {
      kind: "cards",
      eyebrow: "On the machine",
      heading: "What changes when you switch",
      cards: [
        { h: "Spring colors mean something else", b: "On the Micro, gray is the medium spring and red is the heavy one. On a Mega Pro, Lagree Fitness lists gray as heavy and there is no red. A setting called out in class does not map straight across." },
        { h: "Fewer combinations", b: "Four springs against eight. Expect bigger jumps between settings and fewer in-between options than you are used to." },
        { h: "One platform, no handles", b: "The Micro has a front platform only. The rear platform and handlebars are sold separately, and many class moves assume both." },
        { h: "A lighter frame", b: "A 53 lb machine behaves differently from a 395 lb one. Put it on a firm, level, non-slip surface and check that it does not travel during lunges." },
        { h: "No one sets the pace", b: "Class tempo comes from the instructor's count and the music. Alone, the count is yours to hold." },
        { h: "No one corrects you", b: "Nobody sees a dropped hip or a locked knee. A mirror or a phone video is the nearest substitute." },
      ],
    },
    {
      kind: "prose",
      eyebrow: "Tempo",
      heading: "How to keep the slow tempo without an instructor",
      paragraphs: [
        "Tempo is the method. Lagree Fitness says instructors typically start at a count of four to push the carriage out and four to bring it back. At home the usual failure is not skipping exercises but speeding them up, which turns the work into something easier.",
        "Three things help. Count out loud, at least for the first weeks. Use an interval timer for the length of each block so that you do not cut it short. And follow recorded classes: Lagree On Demand sorts its classes by machine, including the Micro, and costs $9.99 a month or $99.99 a year.",
        "Keep transitions short, as in class, but not rushed. Changing springs takes longer on your own at first. Plan the order so that spring changes are few.",
      ],
    },
    {
      kind: "prose",
      eyebrow: "A mixed week",
      heading: "Which classes to keep",
      paragraphs: [
        "A Micro covers a lot of the method, but not all of a studio class. Keep the studio for the moves that need both platforms and both sets of handles if you have not bought those parts, and for anything you have not yet learned under an instructor.",
        "Keep it also for intensity. Most people work harder in a room with an instructor than alone. One studio class a week, with shorter home sessions around it, holds the standard. Lagree Fitness says the method works in as little as 20 minutes a session, which suits home practice.",
        "Whether that mix saves money depends on your studio's prices. Our guide to what Lagree costs has current class and membership prices and the point at which a Micro pays for itself.",
      ],
    },
    {
      kind: "steps",
      id: "first-month",
      eyebrow: "Checklist",
      heading: "Your first month of Lagree at home",
      steps: [
        { h: "Before it arrives", b: "Measure a space at least as long as the machine with room to lunge off each end, and decide where it will be stored. Choose a firm, level floor." },
        { h: "Day one", b: "Read the manual, identify the four springs by color and practice changing them. Check that the machine does not slide when you push the carriage." },
        { h: "Week one", b: "Two or three short sessions of moves you know well from class, at light to medium settings. Count every repetition out loud." },
        { h: "Week two", b: "Add a recorded Micro class. Pause to change springs. Note which settings suit you for each move." },
        { h: "Week three", b: "Film one session from the side and compare your tempo and form with what you do in class." },
        { h: "Week four", b: "Take a studio class and notice what has slipped. Ask the instructor about anything that feels different at home." },
        { h: "Throughout", b: "Stop if something hurts. Check the springs, straps and fittings before each session and follow the manual's care instructions." },
      ],
    },
    {
      kind: "products",
      id: "add-ons",
      eyebrow: "On Amazon",
      heading: "Three things that close the gap",
      intro: "The two Lagree parts that bring the Micro closer to a studio machine, and a timer for pacing. Prices and stock from Amazon on December 28, 2026. The Micro itself is covered in our Lagree at home guide.",
      items: [platform, handles, timer],
    },
  ],
  faqs: [
    { q: "Can you do Lagree at home?", a: "Yes, on a Lagree machine made for home use. Lagree Fitness sells the Micro at $990 and the Micro Pro at $1,990, and runs an on-demand service with classes sorted by machine. Learning the method in a studio first makes home practice far more useful." },
    { q: "Is the Micro the same as a Megaformer?", a: "No. Both are made by Lagree Fitness for its method, but the Micro is a compact home machine: about 71 inches long with 4 springs, against 125 inches and 8 springs for the studio Mega Pro. It has no rear platform or handlebars unless you add them." },
    { q: "Do I need the handlebars and rear platform?", a: "Not to start. They matter if you want the moves from class that use the back platform or handles. The rear platform was $290 and a pair of handlebars $190 on Amazon when we checked, and the platform is required before handlebars can go on the back." },
    { q: "How do I keep the Lagree tempo at home?", a: "Count out loud at four counts out and four counts back, use an interval timer for each block, and follow recorded classes made for your machine." },
    { q: "How much is Lagree On Demand?", a: "$9.99 a month or $99.99 a year on its subscription page on December 28, 2026. Single classes can also be bought or rented." },
    { q: "Should I keep my studio membership?", a: "Keeping some studio classes is worth it for instruction, intensity and the full machine. How many depends on cost; our Lagree cost guide has the figures." },
    { q: "Are studio spring settings the same on the Micro?", a: "No. Lagree Fitness lists gray as the medium spring on the Micro and as the heavy spring on the Mega Pro, at different tensions. Start lighter than you expect and adjust." },
  ],
  related: [
    { title: "Lagree at Home", excerpt: "The machine, the setup and the full cost.", href: "/blog/lagree-at-home", imageUrl: "/pictures/stitch-studio-open-window.png", category: "Lagree", readTime: "11 min read" },
    { title: "Lagree Micro Review", excerpt: "Specs and real cost of Lagree's home machine.", href: "/blog/lagree-micro-review", imageUrl: "/pictures/stitch-hands-on-carriage.png", category: "Lagree", readTime: "12 min read" },
    { title: "How Much Does Lagree Cost?", excerpt: "Class prices, memberships and the Micro break-even.", href: "/blog/how-much-does-lagree-cost", imageUrl: "/pictures/stitch-studio-reception.png", category: "Lagree", readTime: "10 min read" },
    { title: "How Often Should You Do Lagree?", excerpt: "Weekly schedules and rest days.", href: "/blog/how-often-should-you-do-lagree", imageUrl: "/pictures/stitch-water-towel-bench.png", category: "Lagree", readTime: "9 min read" },
    { title: "Best Reformer for Lagree at Home", excerpt: "Home machines for Lagree-style training.", href: "/blog/best-reformer-for-lagree-at-home", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Lagree", readTime: "10 min read" },
    { title: "Reformer Pilates at Home: Moving From Studio Classes", excerpt: "The same move for Pilates reformer classes.", href: "/blog/reformer-pilates-at-home-from-studio-classes", imageUrl: "/pictures/stitch-white-reformer-plaster.png", category: "Reformers", readTime: "11 min read" },
  ],
  sources: [
    { label: "Lagree Fitness: Micro", url: "https://www.lagreefitness.com/micro" },
    { label: "Lagree Fitness: Micro Pro", url: "https://www.lagreefitness.com/micro-pro" },
    { label: "Lagree Fitness: Mega Pro", url: "https://www.lagreefitness.com/mega-pro" },
    { label: "Lagree Fitness: master spring comparison", url: "https://www.lagreefitness.com/brochures/master-spring-comparison.pdf" },
    { label: "Lagree Fitness: spring changes", url: "https://www.lagreefitness.com/spring-changes" },
    { label: "Lagree Fitness: what is Lagree Fitness (tempo and session length)", url: "https://www.lagreefitness.com/what-is-lagree-fitness" },
    { label: "Lagree On Demand: subscription prices", url: "https://www.lagreeod.com/subscribe" },
  ],
  ctaTitle: "Find a Lagree studio near you",
  ctaSubtitle: "Use our city guides to compare Lagree and boutique Pilates studios.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["lagree at home", "lagree at home vs studio", "megaformer vs micro", "lagree micro at home", "lagree on demand", "switching from lagree classes to home"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A spring-loaded machine in morning light at home" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
