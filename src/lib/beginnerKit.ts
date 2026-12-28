import type { GuideItem } from "@/components/EquipmentGuide";

// Starter items shared by the beginner guides. Prices, stock and sellers are from the Amazon
// listings on December 28, 2026; specs are from the same listings.
const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

export const KIT_CHECKED = "December 28, 2026";

export const ecowiseMat: GuideItem = {
  id: "balanced-body-ecowise-mat", badge: "Pilates mat", name: "Balanced Body EcoWise Pilates Mat", brand: "Balanced Body", price: "$60.00", url: amz("B0081KSC6K"),
  availability: "in-stock", soldBy: "Balanced Body Inc.",
  specs: ["3/8 in (1 cm) thick, per the listing", "72 in × 23 in", "Made without latex, PVC or chloride, per the listing", "Textured surface"],
  body: "A mat made by a Pilates equipment maker and noticeably thicker than a standard yoga mat. That extra padding is what you want for rolling exercises, where the spine presses into the floor.",
  pros: ["1 cm of cushioning", "Sold by Balanced Body"], cons: ["Bulkier to carry than a yoga mat", "Two colors only, per the listing"],
};

export const proliteMat: GuideItem = {
  id: "manduka-prolite", badge: "Firm mat", name: "Manduka PROlite Yoga & Pilates Mat (4.7mm)", brand: "Manduka", price: "$112.00", url: amz("B0030VB9Z6"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["4.7 mm thick", "71 in × 24 in", "High-density construction, per the listing"],
  body: "A firmer, thinner option for people who also practice yoga or who carry a mat to class. It gives less padding than a 1 cm Pilates mat, so try rolling exercises on it before you commit.",
  pros: ["Dense and stable underfoot", "Sold by Amazon.com"], cons: ["Thinner than a dedicated Pilates mat", "The highest price here"],
};

export const toesoxHalfToe: GuideItem = {
  id: "toesox-low-rise-half-toe", badge: "Grip socks", name: "toesox Low Rise Half-Toe Grip Socks", brand: "toesox", price: "$22.00", url: amz("B0BL3XW9D5"),
  availability: "in-stock", soldBy: "The Active Footwear Store",
  specs: ["Open-toe, five-toe design", "Non-slip grips on the sole", "Organic cotton, per the listing"],
  body: "Many studios require grip socks, so this is often the one thing you must own before a first class. The half-toe design leaves the toes bare, which some people prefer for feeling the footbar.",
  pros: ["Grips across the sole", "Low cut stays under leggings"], cons: ["Five-toe socks take a moment to put on", "Sold by size, so check the chart"],
};

export const tuckettsSocks: GuideItem = {
  id: "tucketts-allegro", badge: "Budget grip socks", name: "Tucketts Allegro Toeless Grip Socks", brand: "Tucketts", price: "$14.99", wasPrice: "$17.99", wasLabel: "List", pctOff: 17, url: amz("B072F6QR84"),
  availability: "in-stock", soldBy: "Tucketts",
  specs: ["Toeless design", "70% recycled cotton, per the listing", "Left and right specific knit, per the listing", "Machine washable"],
  body: "A lower-priced pair if you want to try a class before spending more. Toeless socks leave all five toes free, without separate toe sleeves.",
  pros: ["The lowest price of the socks here", "Easy to put on"], cons: ["One pair per pack", "Toes are uncovered, which some studios do not allow"],
};

export const gaiamRing: GuideItem = {
  id: "gaiam-pilates-ring", badge: "Pilates ring", name: "Gaiam Pilates Ring Fitness Circle", brand: "Gaiam", price: "$18.99", url: amz("B0DYJXB7R4"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["Flexible ring that compresses under pressure", "Foam-padded handles on both sides", "Lightweight, per the listing"],
  body: "The ring, often called a magic circle, is the prop you will hear named most in mat classes. You squeeze it between the hands, thighs or ankles to add light resistance.",
  pros: ["A low-cost way to add resistance", "Sold by Amazon.com"], cons: ["Not needed for your first weeks", "One resistance level"],
};

export const gaiamBall: GuideItem = {
  id: "gaiam-mini-ball", badge: "Mini ball", name: "Gaiam Mini Ab Ball (8 inch)", brand: "Gaiam", price: "$12.99", url: amz("B0F4DQ5GT6"),
  availability: "in-stock", soldBy: "Amazon.com",
  specs: ["8 in inflatable ball", "Anti-burst PVC, supports up to 300 lb per the listing", "Inflation straw and plug included", "Exercise guide included"],
  body: "A small soft ball placed behind the lower back, between the knees or under the hips. Teachers use it to make an exercise easier to feel or a little less stable.",
  pros: ["The lowest price here", "Packs flat when deflated"], cons: ["Needs topping up with air from time to time", "Optional for beginners"],
};

export const optpStrap: GuideItem = {
  id: "optp-stretch-out-strap", badge: "Stretch strap", name: "OPTP Stretch Out Strap Pro", brand: "OPTP", price: "$16.95", url: amz("B0G6N5Z2SZ"),
  availability: "in-stock", soldBy: "OPTP",
  specs: ["11 loops, woven nylon", "Stretching exercise booklet included", "Made in the USA, per the listing"],
  body: "A looped strap that lets you hold a leg stretch without straining to reach your foot. Useful if tight hamstrings make the first weeks of mat work uncomfortable.",
  pros: ["Loops give several hand positions", "Comes with a printed guide"], cons: ["A stretching aid, not a Pilates prop", "Optional"],
};

export const gridRoller: GuideItem = {
  id: "triggerpoint-grid", badge: "Foam roller", name: "TriggerPoint GRID Foam Roller (13 inch)", brand: "TriggerPoint", price: "$33.90", wasPrice: "$39.99", wasLabel: "List", pctOff: 15, url: amz("B00BIBMB70"),
  availability: "low-stock", soldBy: "Amazon.com",
  specs: ["13 in long", "Multi-density foam surface", "Hollow core"],
  body: "A firm roller for the day after class. It is not Pilates equipment as such, but it is the recovery tool most often seen in studio corners.",
  pros: ["Short enough to store in a drawer", "Sold by Amazon.com"], cons: ["Low stock on Amazon when we checked", "Firm, so go gently at first"],
};
