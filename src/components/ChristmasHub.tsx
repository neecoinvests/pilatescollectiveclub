import Link from "next/link";

// Every Christmas gift guide, grouped. Shown in full on the main Christmas guide and as a
// "more guides" block on each of the others, so all of them link to one another.
export const XMAS_HUB: { label: string; links: { label: string; href: string }[] }[] = [
  {
    label: "By budget",
    links: [
      { label: "Stocking stuffers under $35", href: "/blog/pilates-christmas-stocking-stuffers" },
      { label: "Secret Santa gifts under $30", href: "/blog/pilates-secret-santa-christmas-gifts" },
      { label: "Fitness gifts under $50", href: "/blog/best-fitness-christmas-gifts-under-50" },
      { label: "Gifts over $500", href: "/blog/pilates-christmas-gifts-over-500" },
    ],
  },
  {
    label: "By person",
    links: [
      { label: "Gifts for her", href: "/blog/best-pilates-christmas-gifts-for-her" },
      { label: "Gifts for mom", href: "/blog/best-christmas-gifts-for-mom" },
      { label: "Gifts for your wife", href: "/blog/best-christmas-gifts-for-wife" },
      { label: "Gifts for men", href: "/blog/best-christmas-gifts-for-men" },
      { label: "Luxury gifts for him", href: "/blog/luxury-fitness-christmas-gifts-for-him" },
      { label: "Gifts for fitness lovers", href: "/blog/best-christmas-gifts-for-fitness-lovers" },
      { label: "Gifts for yoga lovers", href: "/blog/best-christmas-gifts-for-yoga-lovers" },
      { label: "Gifts for runners", href: "/blog/best-christmas-gifts-for-runners" },
    ],
  },
  {
    label: "By interest",
    links: [
      { label: "Best Pilates Christmas gifts", href: "/blog/best-pilates-christmas-gifts" },
      { label: "Reformer Pilates gifts", href: "/blog/reformer-pilates-christmas-gifts" },
      { label: "Self-care gifts", href: "/blog/best-self-care-christmas-gifts" },
      { label: "Luxury recovery gifts", href: "/blog/luxury-recovery-christmas-gifts-for-pilates" },
      { label: "Fitness tech gifts", href: "/blog/fitness-tech-christmas-gifts-for-pilates-lovers" },
    ],
  },
  {
    label: "Big gifts",
    links: [
      { label: "Home Pilates studio", href: "/blog/home-pilates-studio-christmas-gift" },
      { label: "Home workout machines", href: "/blog/best-home-workout-machine-christmas-gift" },
      { label: "The Lagree Micro", href: "/blog/lagree-micro-christmas-gift" },
    ],
  },
  {
    label: "Advent calendars",
    links: [
      { label: "Pilates and yoga", href: "/blog/best-pilates-yoga-advent-calendars" },
      { label: "Fitness and gym", href: "/blog/best-fitness-gym-advent-calendars" },
      { label: "Sports", href: "/blog/best-sports-advent-calendars" },
      { label: "Wellness and self-care", href: "/blog/best-wellness-self-care-advent-calendars" },
    ],
  },
];

const HUB_HREFS = new Set(XMAS_HUB.flatMap((g) => g.links.map((l) => l.href)));
/** True when the page is one of the Christmas guides. */
export const isChristmasGuide = (slug: string) => HUB_HREFS.has(`/blog/${slug}`);

export default function ChristmasHub({ currentSlug, heading = "All our Christmas gift guides", intro }: { currentSlug?: string; heading?: string; intro?: string }) {
  const current = currentSlug ? `/blog/${currentSlug}` : null;
  return (
    <div id="christmas-guides" className="mb-16 rounded-2xl p-6 md:p-8 scroll-mt-28" style={{ backgroundColor: "#ede9e3" }} data-christmas-hub>
      <p className="text-[12.5px] font-bold mb-3" style={{ color: "#0a0a0a" }}>Christmas 2026</p>
      <h2 className="mb-4 r-d r-h2" style={{ color: "#0a0a0a" }}>{heading}</h2>
      {intro && <p className="text-base leading-relaxed mb-6" style={{ color: "#3a3530" }}>{intro}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        {XMAS_HUB.map((g) => (
          <div key={g.label}>
            <p className="text-[12.5px] font-bold mb-2" style={{ color: "#6f6964" }}>{g.label}</p>
            <ul className="space-y-1.5">
              {g.links.filter((l) => l.href !== current).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-base" style={{ color: "#0a0a0a", textDecoration: "underline", textUnderlineOffset: "3px" }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
