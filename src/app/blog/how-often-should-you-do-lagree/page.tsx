import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps, type GuideItem } from "@/components/EquipmentGuide";

const SLUG = "how-often-should-you-do-lagree";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-bench-towels.png";
const CHECKED = "December 23, 2026";
const CHECKED_ISO = "2026-12-23";
const TITLE = "How Often Should You Do Lagree? A Weekly Schedule by Level (2026)";
const DESCRIPTION = "How many Lagree classes a week make sense for beginners and regulars, how to space them, sample weekly schedules, and the signs you need another rest day.";

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

const whoop: GuideItem = {
  id: "whoop-one", badge: "Recovery tracking", name: "WHOOP 5.0 with 12-Month WHOOP One Membership", brand: "WHOOP", price: "$199.00", url: amz("B0DY2VVZWZ"),
  availability: "in-stock", soldBy: "WHOOP AUTHORIZED",
  specs: ["Price is a 12-month membership; the WHOOP 5.0 device is included", "Screenless design for 24/7 wear", "Sleep tracking including REM and deep sleep", "14+ day battery life"],
  body: "A screenless band that scores sleep, strain and recovery each day. It is useful for this question because it gives you a daily reading to weigh against how your legs feel before you book the next class.",
  pros: ["Nothing to look at during class", "A year of membership is included"], cons: ["Membership renews after 12 months"],
};

const venu: GuideItem = {
  id: "garmin-venu-4", badge: "Watch with sleep and HRV", name: "Garmin Venu 4 (41mm)", brand: "Garmin", price: "$449.99", url: amz("B0FRGDGRXY"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["Up to 10 days of battery life", "Sleep score and personalized sleep coaching", "Health status feature tracks heart rate, HRV and skin temperature trends", "Stainless steel design with a built-in flashlight"],
  body: "A smartwatch for people who want the same sleep and heart rate variability trends on a screen, with no membership. Long battery life means it can stay on overnight, which is where the recovery data comes from.",
  pros: ["No subscription", "Sold by Amazon.com"], cons: ["The most expensive item on this page"],
};

const h10: GuideItem = {
  id: "polar-h10", badge: "Class effort", name: "Polar H10 Heart Rate Monitor Chest Strap", brand: "Polar", price: "$103.90", url: amz("B07PM54P4N"),
  availability: "low-stock", soldBy: "Premier Retail USA",
  specs: ["Chest strap heart rate sensor", "Bluetooth and ANT+, usable at the same time", "Pro chest strap with silicone dots to stay in place", "Internal memory for multiple hours", "Size M-XXL"],
  body: "A chest strap records heart rate through a class full of gripping and planks, where wrist sensors can slip. Comparing the same class week to week shows whether it is getting easier or whether you are arriving tired.",
  pros: ["Polar calls it its most accurate heart rate sensor", "Pairs with most watches and apps"], cons: ["One more thing to put on before class"],
};

const theragun: GuideItem = {
  id: "therabody-theragun-prime-plus", badge: "Rest-day tool", name: "Therabody Theragun Prime Plus (Heated)", brand: "Therabody", price: "$349.99", url: amz("B0DD1YS393"),
  availability: "in-stock", soldBy: "TheraGun",
  specs: ["Heated massage gun with 3 heat levels", "5 speeds", "4 attachments", "Guided routines in the Therabody app over Bluetooth"],
  body: "A percussion massager with heat, for the days between classes when quads and glutes are tight. Features are as described on the listing; it is a comfort tool, not a way to skip rest.",
  pros: ["Heat and percussion in one device", "Simple on-device controls"], cons: ["A large outlay for a recovery tool"],
};

const grid: GuideItem = {
  id: "triggerpoint-grid-foam-roller", badge: "Rest-day tool", name: "TriggerPoint Grid Foam Roller, 13 inch", brand: "TriggerPoint", price: "$33.90", url: amz("B00BIBMB70"),
  availability: "low-stock", soldBy: "Amazon.com",
  specs: ["Multi-density surface over a rigid, hollow core", "Built not to break down or lose shape, per the listing", "Free online instructional video library", "13 inches long"],
  body: "The low-cost option for rest days. A short, firm roller for quads, glutes and calves that fits in a studio bag.",
  pros: ["Inexpensive", "Short enough to travel with"], cons: ["Firmer than a plain foam roller"],
};

const GUIDE: EquipmentGuideProps = {
  slug: SLUG,
  editorial: true,
  title: TITLE,
  description: DESCRIPTION,
  breadcrumb: "How Often Should You Do Lagree?",
  eyebrow: "Lagree",
  eyebrowAccent: "Schedule",
  h1: "How Often Should You Do Lagree?",
  h1Accent: "A Weekly Schedule by Level (2026)",
  readTime: "9 min read",
  updatedLabel: `Updated ${CHECKED}`,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  heroImage: HERO,
  heroAlt: "Folded towels on a bench in a fitness studio",
  heroCaption: "Classes · Rest days · A week that works",
  intro: [
    "For most people, two to three Lagree classes a week with at least a day between them is a sensible place to settle. Start with one class, wait for the soreness to clear, and add a second and third only once you recover within a day or two.",
    "No study has tested the ideal number of Lagree classes per week, so that range is our reading of what a Lagree studio tells its own clients and of the general guidance on strength training. Below: what those sources say, sample weeks for three levels, and how to tell when to add a class or take one away.",
  ],
  blocks: [
    {
      kind: "prose",
      eyebrow: "What the sources say",
      heading: "There is no official number, and that is useful to know",
      paragraphs: [
        "Lagree Fitness describes its method as high-intensity and low-impact, built on slow resistance training, continuous tension and working the muscles to fatigue. It does not publish a required number of classes per week on the pages we read.",
        "Resistance, a Lagree studio in Chicago, answers the question directly in its FAQ. It says to expect muscle soreness for up to three days after a first class, to book a single session at first rather than several, and to book the next one when the soreness subsides. Once you have taken a few classes, it says, your body recovers faster and back-to-back days become possible. The studio adds that some of its clients and instructors take class five or six days a week while others see great results from one or two.",
        "The US Physical Activity Guidelines give the wider frame: adults need muscle-strengthening activity at least 2 days each week, alongside 150 to 300 minutes of moderate aerobic activity. Lagree is resistance work, so two classes a week covers the strength part of that guidance on its own.",
      ],
    },
    {
      kind: "table",
      eyebrow: "By level",
      heading: "How many Lagree classes a week, by experience",
      intro: "Starting points, not prescriptions. Move down a row whenever recovery, sleep or form starts to slip.",
      columns: ["Where you are", "Classes per week", "Spacing"],
      rows: [
        ["First two weeks", "1", "Wait until soreness has cleared before booking the next class"],
        ["Weeks 3 to 8", "2", "At least one full day between classes"],
        ["Regular (2 months or more)", "2 to 3", "Alternate days; back-to-back only if you feel recovered"],
        ["Experienced", "3 to 5", "Mix harder and easier days, and keep one full rest day"],
      ],
      note: "Our suggested progression, based on the studio guidance and physical activity guidelines listed in Sources. If you have an injury or a health condition, ask your doctor or physical therapist first.",
    },
    {
      kind: "table",
      eyebrow: "Sample weeks",
      heading: "Three weekly schedules you can copy",
      columns: ["Day", "Beginner (2 classes)", "Regular (3 classes)", "With running or lifting"],
      rows: [
        ["Monday", "Lagree", "Lagree", "Lagree"],
        ["Tuesday", "Walk", "Walk or easy cardio", "Easy run"],
        ["Wednesday", "Rest", "Lagree", "Upper-body lifting"],
        ["Thursday", "Lagree", "Rest", "Lagree"],
        ["Friday", "Walk", "Lagree", "Rest"],
        ["Saturday", "Rest or stretch", "Walk", "Longer run"],
        ["Sunday", "Rest", "Rest", "Rest"],
      ],
      note: "Walking and easy cardio count toward the 150 to 300 minutes of weekly aerobic activity in the US guidelines.",
    },
    {
      kind: "cards",
      eyebrow: "Read your body",
      heading: "Signs you need another rest day",
      cards: [
        { h: "Soreness that has not eased", b: "If your legs are still sore to the touch when the next class starts, you booked it too soon. Push it back a day." },
        { h: "Form that falls apart early", b: "Shaking at the end of a set is expected in Lagree. Losing your alignment in the first few minutes is a sign of fatigue, not effort." },
        { h: "Lighter springs feel heavy", b: "If a load you normally manage feels much harder for two classes in a row, you are carrying fatigue into class." },
        { h: "Poor sleep and low motivation", b: "Several bad nights or dreading a class you usually like are reasons to swap a session for a walk." },
      ],
    },
    {
      kind: "prose",
      eyebrow: "Daily Lagree",
      heading: "Can you do Lagree every day?",
      paragraphs: [
        "Some people do. The Resistance FAQ mentions clients and instructors who take class five or six days a week, and says back-to-back days become manageable once you have built a base. The same FAQ says it is important to listen to your body and allow yourself some days to recover.",
        "If you want to train most days, vary the load. Follow a heavy lower-body class with one that is lighter or more focused on the upper body and core, and keep at least one day a week with no class at all. Classes are designed to work muscles to fatigue, so the same hard session seven days running leaves no room to recover from it.",
        "Pain is different from soreness. Sharp, one-sided or joint pain is a reason to stop and get it checked, not to train through.",
      ],
    },
    {
      kind: "products",
      id: "track-recovery",
      eyebrow: "Measure it",
      heading: "Trackers that help you decide when to go again",
      intro: "None of these is needed to plan a week. They help if you like numbers: sleep and heart rate variability trends for recovery, and heart rate in class for effort. Live Amazon prices and stock, checked through Amazon's product API on December 23, 2026.",
      items: [whoop, venu, h10],
    },
    {
      kind: "products",
      id: "rest-days",
      eyebrow: "Between classes",
      heading: "Two tools for rest days",
      intro: "For tight quads and glutes on the days between classes. Product descriptions come from each listing; we have not tested them.",
      items: [theragun, grid],
    },
    {
      kind: "steps",
      eyebrow: "Build up",
      heading: "How to add a class without overdoing it",
      steps: [
        { h: "Hold a frequency for three to four weeks", b: "Stay at the same number of classes until the day-after soreness is mild and gone within a day or two." },
        { h: "Add one class, not two", b: "Go from two to three, and place the new class with a rest day on either side." },
        { h: "Keep the other days easy", b: "Walking, mobility work or an easy bike ride on non-class days keeps you moving without adding more load to tired legs." },
        { h: "Review after two weeks", b: "If sleep, energy and form have held up, keep the extra class. If not, drop back and try again in a month." },
      ],
    },
    {
      kind: "callout",
      eyebrow: "Good to know",
      heading: "About this guide",
      body: [
        "This is general fitness information, not medical advice. Speak to a doctor or physical therapist before starting if you are pregnant, injured or managing a health condition.",
        "Lagree and Megaformer are trademarks of Lagree Fitness. Pilates Collective Club is an independent site and is not affiliated with or endorsed by Lagree Fitness or by the studio quoted here.",
      ],
    },
  ],
  faqs: [
    { q: "How many times a week should I do Lagree?", a: "Two to three classes a week with a day between them suits most people. No study has set an ideal number. The US Physical Activity Guidelines ask for muscle-strengthening activity at least 2 days a week, which two Lagree classes cover." },
    { q: "Is Lagree twice a week enough?", a: "Two classes a week meets the strength part of the US Physical Activity Guidelines. One Lagree studio says some of its clients see great results from one or two classes a week. Add walking or other cardio on the other days." },
    { q: "Can you do Lagree every day?", a: "Experienced clients sometimes take class five or six days a week, according to one studio's FAQ. If you do, vary the intensity and keep at least one full rest day. Beginners should not start there." },
    { q: "How long should I wait between Lagree classes as a beginner?", a: "Until the soreness from the last class has cleared. One studio says to expect soreness for up to three days after a first class and to book a single session at first." },
    { q: "Can I do Lagree two days in a row?", a: "Once you have taken classes for a while and recover quickly, yes. The Resistance studio FAQ says back-to-back days become possible after a few classes. If your legs are still sore, take the day off." },
    { q: "Should I do Lagree and strength training in the same week?", a: "You can. Lagree loads the legs and core heavily, so many people pair it with upper-body lifting and keep heavy leg sessions away from class days." },
  ],
  related: [
    { title: "Sore After Lagree?", excerpt: "Why Lagree makes you sore and what helps.", href: "/blog/lagree-recovery", imageUrl: "/pictures/stitch-water-towel-bench.png", category: "Lagree", readTime: "10 min read" },
    { title: "Lagree for Beginners", excerpt: "What to expect in a first class.", href: "/blog/lagree-for-beginners", imageUrl: "/pictures/stitch-studio-modern-row.png", category: "Lagree", readTime: "9 min read" },
    { title: "How Much Does Lagree Cost?", excerpt: "Class, membership and home machine prices.", href: "/blog/how-much-does-lagree-cost", imageUrl: "/pictures/stitch-studio-reception.png", category: "Lagree", readTime: "9 min read" },
    { title: "Lagree Exercises", excerpt: "The core moves and what each one works.", href: "/blog/lagree-exercises", imageUrl: "/pictures/stitch-hands-on-carriage.png", category: "Lagree", readTime: "10 min read" },
    { title: "How Many Calories Does Lagree Burn?", excerpt: "Studio claims vs the research.", href: "/blog/how-many-calories-does-lagree-burn", imageUrl: "/pictures/stitch-pilates-essentials-logbook.png", category: "Lagree", readTime: "9 min read" },
    { title: "How Often Should You Do Pilates?", excerpt: "Weekly frequency for mat and reformer Pilates.", href: "/blog/how-often-should-you-do-pilates", imageUrl: "/pictures/stitch-reformer-sunlit-minimal.png", category: "Guides", readTime: "8 min read" },
  ],
  sources: [
    { label: "Resistance (Chicago): Lagree FAQ, how many days a week and recovery", url: "https://www.resistancechicago.com/blog/lagree-faq-results" },
    { label: "US Department of Health and Human Services: Physical Activity Guidelines for Americans, top 10 things to know", url: "https://odphp.health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines/current-guidelines/top-10-things-know" },
    { label: "Lagree Fitness: what is Lagree Fitness (the method and its principles)", url: "https://www.lagreefitness.com/what-is-lagree-fitness" },
    { label: "Lagree Fitness: Lagree vs Pilates (continuous tension and muscular fatigue)", url: "https://www.lagreefitness.com/lagree-vs-pilates" },
  ],
  ctaTitle: "Find a Lagree studio near you",
  ctaSubtitle: "Use our city guides to compare Lagree and boutique Pilates studios.",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["how often should you do lagree", "how many times a week lagree", "lagree every day", "lagree twice a week", "lagree rest days", "lagree weekly schedule", "lagree two days in a row", "lagree for beginners how often"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Folded towels on a bench in a fitness studio" }] },
  twitter: { card: "summary_large_image", title: "How Often Should You Do Lagree?", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
