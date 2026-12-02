import type { GuideItem } from "@/components/EquipmentGuide";

// Studio fit-out listings for the Pilates and Lagree studio equipment guides. Checked with the Amazon
// Creators API on 2026-11-29. Specs come from each listing. Prices are regular Amazon prices.

const amz = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=pilatescollective-20`;

type Base = Omit<GuideItem, "badge">;

export const STUDIO_ITEMS = {
  sonosEra100: {
    id: "sonos-era-100-sl", name: "Sonos Era 100 SL", brand: "Sonos", price: "$189.00", url: amz("B0GJ78MX2P"),
    availability: "in-stock", soldBy: "Amazon.com",
    specs: ["Dual angled tweeters and a midwoofer", "Streams over WiFi, pairs via Bluetooth, and has a line in", "Pair two for stereo"],
    body: "A compact speaker that fills a small studio and can be paired for stereo. WiFi streaming means a playlist does not cut out when a phone rings.",
    pros: ["Clean sound at low volume", "Add a second later"], cons: ["Not built for very loud rooms"],
  },
  jblPartyBox330: {
    id: "jbl-partybox-330", name: "JBL PartyBox 330", brand: "JBL", price: "$499.95", url: amz("B0GHY4P5BB"),
    availability: "in-stock", wasPrice: "$629.95", wasLabel: "List", pctOff: 21, soldBy: "Amazon.com",
    specs: ["280 watts with dual 6.5 inch woofers", "Up to 18 hours of playtime", "IPX4 splash-proof", "Controlled from the JBL One app"],
    body: "A loud, bass-heavy portable speaker for a music-led class. It also works as a starter system before you pay for installed ceiling speakers.",
    pros: ["Loud enough for a high-energy room", "No installation"], cons: ["Sits on the floor and takes up space"],
  },
  shureSM31: {
    id: "shure-sm31fh-headset", name: "Shure SM31FH Fitness Headset Microphone", brand: "Shure", price: "$89.00", url: amz("B00IVPFZ92"),
    availability: "in-stock", wasPrice: "$115.00", wasLabel: "List", pctOff: 23, soldBy: "Amazon.com",
    specs: ["Headset condenser microphone made for fitness instructors", "Sweat and weather resistant construction", "Lightweight wireframe that stays in place"],
    body: "The instructor microphone found in many group fitness rooms. It is the headset only: it needs a compatible Shure wireless bodypack and receiver, sold separately.",
    pros: ["Built for sweat", "Stays put when you move"], cons: ["Needs a Shure bodypack and receiver"],
  },
  lucorbTimer: {
    id: "lucorb-gym-timer", name: "LUCORB Gym Timer, 15 inch", brand: "LUCORB", price: "$49.99", url: amz("B0C4K9KS8C"),
    availability: "in-stock", soldBy: "LUCORB",
    specs: ["15 inch wall timer with 2.9 inch digits", "Interval mode with a progress bar", "Remote control; 6 brightness levels", "Must stay plugged in to run"],
    body: "A wall timer the whole room can read. Useful for timed holds and for keeping a class on schedule.",
    pros: ["Readable from across the room", "Interval mode"], cons: ["Needs a wall outlet nearby"],
  },
  trahomeMirror: {
    id: "trahome-gym-mirror-3-pack", name: "TRAHOME Frameless Gym Mirror, 48 x 24 inch (3 Pack)", brand: "TRAHOME", price: "$139.99", url: amz("B0DFTYP5HR"),
    availability: "in-stock", soldBy: "TRAHOME DECOR",
    specs: ["Three 48 x 24 inch mirror tiles", "HD float glass with polished edges", "Wall mounted; needs a flat wall"],
    body: "Three tiles make a 6 x 4 foot mirror. A low-cost way to mirror one wall; for a full mirrored wall in a commercial unit, get a glazier to quote.",
    pros: ["Low cost per square foot", "Ships in manageable pieces"], cons: ["Seams between tiles"],
  },
  monkWipes: {
    id: "monk-disinfecting-wipes", name: "Monk Disinfecting Wipes, 4 Refills of 800", brand: "Monk", price: "$103.49", url: amz("B00B5I4LFG"),
    availability: "in-stock", soldBy: "Amazon.com",
    specs: ["3,200 wipes in four refill rolls", "EPA-registered; disinfects hard, non-porous surfaces in 10 minutes when used as directed", "For gym equipment, mats and counters"],
    body: "Bulk wipes for cleaning machines and props between classes. Check your reformer maker's care guide before using any disinfectant on upholstery.",
    pros: ["Bulk price per wipe", "Made for gym equipment"], cons: ["Refills need a dispenser bucket"],
  },
  matCleanerGallon: {
    id: "mat-cleaner-gallon", name: "Getcleaners Mat Cleaner Spray, 1 Gallon", brand: "Getcleaners", price: "$38.57", url: amz("B00NUQT3MM"),
    availability: "in-stock", soldBy: "Getcleaners",
    specs: ["One gallon refill size", "USDA Certified Biobased, per the listing", "Essential oils with a light citrus scent", "No sticky or slippery residue, per the listing"],
    body: "A gallon jug to refill small spray bottles around the room. Far cheaper per class than retail-size bottles.",
    pros: ["Refill size", "No slippery residue"], cons: ["Needs separate spray bottles"],
  },
  sharkCordless: {
    id: "shark-powerpro-plus-cordless", name: "Shark PowerPro Plus Cordless Vacuum", brand: "Shark", price: "$318.50", url: amz("B0F2GRSBY2"),
    availability: "in-stock", wasPrice: "$349.99", wasLabel: "List", pctOff: 9, soldBy: "Amazon.com",
    specs: ["Up to 50 minutes of runtime (measured at the hand vac in standard mode)", "Detects carpet or hard floor and adjusts", "Converts to a hand vac"],
    body: "A cordless vacuum for a quick pass between classes. Grip-sock lint and hair build up fast on a studio floor.",
    pros: ["No cord around machines", "Quick to grab"], cons: ["A household machine, not a commercial one"],
  },
  utopiaTowels: {
    id: "utopia-cotton-towels-24", name: "Utopia Towels Cotton Salon Towels, 24 Pack", brand: "Utopia Towels", price: "$46.99", url: amz("B008R51V94"),
    availability: "in-stock", soldBy: "Utopia Brands",
    specs: ["24 white towels, 16 x 27 inches", "100% ring-spun cotton"],
    body: "Hand-size cotton towels for clients. White shows when a towel needs replacing.",
    pros: ["Low cost per towel", "Cotton"], cons: ["Small: a sweat towel, not a shower towel"],
  },
  unimadeTowels: {
    id: "unimade-microfiber-towels-24", name: "UNIMADE Microfiber Towels, 24 Pack", brand: "UNIMADE", price: "$29.99", url: amz("B0CQM6V3PJ"),
    availability: "in-stock", soldBy: "UNIMADE Global",
    specs: ["24 black towels, 16 x 29 inches", "Microfiber"],
    body: "Black microfiber towels that dry quickly, for wiping down machines or as client sweat towels.",
    pros: ["Dry fast", "Low cost per towel"], cons: ["Microfiber feel is not for everyone"],
  },
  storageworksHamper: {
    id: "storageworks-rolling-hamper", name: "StorageWorks Rolling Laundry Hamper, 160 L", brand: "StorageWorks", price: "$42.99", url: amz("B0CHJ6XYF5"),
    availability: "in-stock", wasPrice: "$59.99", wasLabel: "List", pctOff: 28, soldBy: "StorageWorks",
    specs: ["160 liter (42 gallon) capacity", "Metal frame on swivel wheels"],
    body: "A rolling hamper for used towels. Park it by the door so towels do not end up on the floor.",
    pros: ["Rolls to the laundry", "Large capacity"], cons: ["Fabric bag, not a commercial cart"],
  },
  squareReader: {
    id: "square-reader-2nd-gen", name: "Square Reader for Contactless and Chip (2nd Generation)", brand: "Square", price: "$40.50", url: amz("B0C29GRRCZ"),
    availability: "in-stock", wasPrice: "$58.99", wasLabel: "List", pctOff: 31, soldBy: "Amazon.com",
    specs: ["Takes contactless cards, chip cards, Apple Pay and Google Pay", "No monthly fee or long-term contract for the reader, per the listing", "Offline payments for up to 24 hours"],
    body: "A pocket-size card reader for retail and drop-in sales at the desk. Check that it works with the booking software you choose before you buy.",
    pros: ["Tiny and wireless", "No contract for the reader"], cons: ["Transaction fees apply"],
  },
  abovetekStand: {
    id: "abovetek-ipad-kiosk-stand", name: "AboveTEK Retail Kiosk iPad Stand", brand: "AboveTEK", price: "$39.99", url: amz("B06XB7KWGV"),
    availability: "in-stock", soldBy: "AboveTEK",
    specs: ["Fits tablets with 6 to 13 inch screens", "360 degree rotating base with a folding arm", "Quick-release holder"],
    body: "A swivel tablet stand for check-in and payments at the front desk.",
    pros: ["Swivels to face the client", "Fits most tablets"], cons: ["Not a locking, anti-theft enclosure"],
  },
  vasagleBench: {
    id: "vasagle-shoe-bench", name: "VASAGLE Shoe Bench with Cushion, 15 Compartments", brand: "VASAGLE", price: "$62.20", url: amz("B07ZBBPMXC"),
    availability: "in-stock", wasPrice: "$79.99", wasLabel: "List", pctOff: 22, soldBy: "Amazon.com",
    specs: ["15 open compartments for 15 pairs of shoes", "Padded seat; 41.3 inches wide", "12 mm particleboard"],
    body: "A bench where clients sit to swap shoes for grip socks, with a cubby for each pair. Buy two for a busy entrance.",
    pros: ["Seat plus shoe storage", "Low price"], cons: ["Particleboard: fine for a boutique, light for heavy traffic"],
  },
  viyetLockers: {
    id: "viyet-6-door-lockers", name: "VIYET 6 Door Metal Lockers, 72 inch", brand: "VIYET", price: "$233.99", url: amz("B0DPX739DH"),
    availability: "in-stock", wasPrice: "$259.99", wasLabel: "List", pctOff: 10, soldBy: "BIZOE TRADING INC.",
    specs: ["Six lockable compartments", "16-gauge cold-rolled steel, per the listing", "Raised legs keep the cabinet 1.5 inches off the floor"],
    body: "A six-door steel locker bank for bags and phones. One bank suits a small class; add more as you grow.",
    pros: ["Lockable", "Steel"], cons: ["Needs assembly"],
  },
  cubeStorage: {
    id: "cahome-16-cube-organizer", name: "C&AHOME 16 Cube Storage Organizer", brand: "C&AHOME", price: "$59.99", url: amz("B085ZG27N1"),
    availability: "in-stock", soldBy: "C&AHOME",
    specs: ["16 cubes, each 11.8 inches", "48.4 x 12.4 x 48 inches overall", "Plastic panels on a metal frame"],
    body: "Open cubbies for props, towels or client bags where lockers are not needed.",
    pros: ["Very low price", "Modular"], cons: ["Plastic: a starter fix, not a forever fixture"],
  },
  levoitVital200: {
    id: "levoit-vital-200s", name: "Levoit Vital 200S Smart Air Purifier", brand: "Levoit", price: "$189.99", url: amz("B0BGPF71Q6"),
    availability: "in-stock", soldBy: "Amazon.com",
    specs: ["For large rooms up to 1,875 sq ft, per the listing", "AHAM Verifide", "Air quality monitor; as quiet as 27 dB"],
    body: "A quiet purifier for a room full of people breathing hard. It runs unnoticed under class music.",
    pros: ["Quiet", "Covers a large room"], cons: ["Filters need replacing"],
  },
  brioCooler: {
    id: "brio-water-cooler", name: "Brio Bottom Loading Water Cooler", brand: "Brio", price: "$149.99", url: amz("B07T6C64BX"),
    availability: "in-stock", wasPrice: "$199.99", wasLabel: "List", pctOff: 25, soldBy: "Amazon.com",
    specs: ["Takes 5 gallon bottles, loaded at the bottom", "Hot, cold and room-temperature spouts", "Child safety lock on the hot spout"],
    body: "A water station for refilling bottles. Bottom loading saves lifting a 40 lb bottle onto the top.",
    pros: ["No plumbing needed", "Three temperatures"], cons: ["Bottle deliveries are an ongoing cost"],
  },
  airScent: {
    id: "airscent-waterless-diffuser", name: "AirScent Waterless Diffuser", brand: "Air-Scent", price: "$99.99", url: amz("B0DXHGTMQL"),
    availability: "in-stock", soldBy: "Air-Scent",
    specs: ["Cold-air diffuser that uses fragrance oil, no water", "Quiet operation", "Refill bottles sold separately"],
    body: "A waterless scent diffuser for the reception area. Keep it subtle: some clients are sensitive to fragrance.",
    pros: ["No water to top up", "Quiet"], cons: ["Oils are an ongoing cost"],
  },
  firstAid: {
    id: "vriexsd-first-aid-kit", name: "VRIEXSD 320-Piece First Aid Kit", brand: "VRIEXSD", price: "$22.99", url: amz("B0DF7K191C"),
    availability: "in-stock", soldBy: "VRIEXSD",
    specs: ["320 pieces in a hard-shell case", "Labeled compartments", "8.65 x 5.88 x 3.54 inches"],
    body: "A basic kit to keep at the desk. Check your local rules: some places set out what a workplace first aid kit must contain.",
    pros: ["Compact", "Organized"], cons: ["A basic kit, not a workplace-certified one"],
  },
  bbAeromat: {
    id: "balanced-body-aeromat", name: "Balanced Body Aeromat Pilates Mat", brand: "Balanced Body", price: "$70.00", url: amz("B07BSVMQ8M"),
    availability: "in-stock", soldBy: "Balanced Body Inc.",
    specs: ["Extra-thick closed-cell foam", "Non-slip surface", "Nonporous skin that wipes clean"],
    body: "A thick studio mat from a Pilates equipment maker. Pilates involves rolling on the spine, so it needs more padding than a yoga mat gives.",
    pros: ["Thick enough for rolling", "Wipes clean"], cons: ["Bulkier to store than a yoga mat"],
  },
  basicsRoller36: {
    id: "amazon-basics-foam-roller-36", name: "Amazon Basics High-Density Foam Roller, 36 inch", brand: "Amazon Basics", price: "$31.29", url: amz("B072J37MQJ"),
    availability: "in-stock", soldBy: "Amazon.com",
    specs: ["36 inches long", "Firm polypropylene that keeps its shape", "Molded edges"],
    body: "Full-length rollers at a price that makes sense when you need one per station.",
    pros: ["Low price per roller", "Full length"], cons: ["Firm, with no soft option"],
  },
  basicsDumbbells: {
    id: "amazon-basics-neoprene-dumbbells", name: "Amazon Basics Neoprene Dumbbells with Stand (3, 5 and 8 lb pairs)", brand: "Amazon Basics", price: "$42.15", url: amz("B01LR5SM74"),
    availability: "in-stock", soldBy: "Amazon.com",
    specs: ["Pairs of 3, 5 and 8 lb weights", "Neoprene coating; hexagon ends that do not roll", "Storage stand included"],
    body: "A three-pair set with its own stand. Most group classes use light weights, so buy several sets.",
    pros: ["Stand included", "Do not roll"], cons: ["One pair of each weight per set"],
  },
  fitSimplifyBands: {
    id: "fit-simplify-loop-bands", name: "Fit Simplify Resistance Loop Bands, Set of 5", brand: "Fit Simplify", price: "$9.98", url: amz("B01AVDVHTI"),
    availability: "in-stock", soldBy: "Fit_Simplify",
    specs: ["Five resistance levels", "12 x 2 inch loops", "Carry bag included"],
    body: "Loop bands for glute and shoulder work. One of the best-selling band sets on Amazon, and cheap enough to replace often.",
    pros: ["Costs under $10 a set", "Five strengths"], cons: ["Rubber bands wear out and snap: inspect them"],
  },
  bbArc: {
    id: "balanced-body-pilates-arc", name: "Balanced Body Pilates Arc", brand: "Balanced Body", price: "$189.99", url: amz("B002XVSNRG"),
    availability: "in-stock", soldBy: "Balanced Body Inc.",
    specs: ["High-density foam; weighs 4 lbs", "Asymmetrical: use as a spine corrector or a barrel", "Works on the floor or on a reformer"],
    body: "A light foam barrel that does much of the work of a wooden spine corrector at a fraction of the price and weight.",
    pros: ["Light enough to stack", "Two curves in one"], cons: ["Foam, not the classic wooden barrel"],
  },
  gymOrganizer: {
    id: "mythinglogic-gym-organizer", name: "Mythinglogic Rolling Gym Organizer", brand: "Mythinglogic", price: "$79.99", url: amz("B097DTNTD1"),
    availability: "in-stock", soldBy: "Mythinglogic",
    specs: ["Three mesh shelves for weights and small props", "Side holder for mats and rollers", "On wheels"],
    body: "One rolling rack for weights, mats, rollers and bands, so props have a home between classes.",
    pros: ["Holds mixed props", "Rolls out of the way"], cons: ["Sized for a small studio"],
  },
  gaiamSliders: {
    id: "gaiam-core-sliding-discs", name: "Gaiam Core Sliding Discs, Set of 2", brand: "Gaiam", price: "$10.99", url: amz("B0964G1N18"),
    availability: "in-stock", wasPrice: "$12.55", wasLabel: "List", pctOff: 12, soldBy: "Amazon.com",
    specs: ["Dual sided for carpet and hard floors", "Set of two"],
    body: "Sliding discs for lunges and plank work off the machine: warm-ups, overflow stations and floor classes.",
    pros: ["Very low price", "Work on any floor"], cons: ["Easy to lose: buy spares"],
  },
  balaBars: {
    id: "bala-bars-2-lb", name: "Bala Bars, 2 lb (Set of 2)", brand: "Bala", price: "$49.00", url: amz("B0F2JLZFX5"),
    availability: "in-stock", soldBy: "Bala Bangles",
    specs: ["Two 2 lb bars", "Slim, ergonomic shape"],
    body: "Good-looking light weights that suit a boutique studio. They also sell well from a retail shelf.",
    pros: ["Look the part", "Easy to hold"], cons: ["Cost more than plain dumbbells"],
  },
  sportneerAnkle: {
    id: "sportneer-ankle-weights", name: "Sportneer Adjustable Ankle Weights (2 to 10 lb per Pair)", brand: "Sportneer", price: "$29.44", url: amz("B07F25L7QK"),
    availability: "in-stock", wasPrice: "$30.99", wasLabel: "List", pctOff: 5, soldBy: "Sportneer Direct",
    specs: ["Each weight adjusts from 1 to 5 lb", "Fits ankles from 7.5 to 12.5 inches", "Neoprene"],
    body: "Adjustable ankle weights for leg work. One pair covers several levels of difficulty.",
    pros: ["Adjustable", "Low price"], cons: ["Take a moment to put on"],
  },
  goveeLed: {
    id: "govee-rgbic-led-strip", name: "Govee RGBIC LED Strip Lights, 16.4 ft", brand: "Govee", price: "$11.99", url: amz("B0991Q94KP"),
    availability: "in-stock", wasPrice: "$14.99", wasLabel: "List", pctOff: 20, soldBy: "Govee US",
    specs: ["16.4 ft strip showing several colors at once", "Controlled from the Govee Home app"],
    body: "Low-cost colored lighting for the dim, music-led look many high-intensity studios use.",
    pros: ["Costs very little", "App control"], cons: ["Consumer grade: plan proper lighting for the long term"],
  },
  bulkGripSocks: {
    id: "bulk-grip-socks-50-pairs", name: "Grip Socks, 50 Pairs (Bulk Pack)", brand: "Sureio", price: "$41.49", url: amz("B0BRKP6X3F"),
    availability: "in-stock", soldBy: "Yeyuaniss",
    specs: ["50 pairs of non-slip socks with grip dots", "Polyester and cotton blend", "About 8.7 inches in foot length, one size"],
    body: "A bulk pack for the front desk: hand a pair to the client who forgot theirs, or sell them at a low price. Not a premium sock, but far cheaper per pair than retail brands.",
    pros: ["Under a dollar a pair", "Saves a class for a client without socks"], cons: ["One size", "Basic quality"],
  },
  proBodyYogaBall: {
    id: "probody-yoga-ball-65", name: "ProBody Pilates Yoga Ball, 65 cm", brand: "ProBody Pilates", price: "$19.95", url: amz("B01DVHNRVM"),
    availability: "in-stock", soldBy: "ProBody Pilates",
    specs: ["65 cm anti-burst PVC stability ball", "Static load tested to 660 lb; for users up to 270 lb, per the listing", "Pump, two plugs and an exercise guide included", "Also sold in 55 cm and 75 cm"],
    body: "A full-size stability ball for core, balance and prenatal work. The 65 cm suits most adults; smaller and taller clients need the 55 cm and 75 cm.",
    pros: ["Pump included", "Three sizes on the listing"], cons: ["Bulky to store inflated"],
  },
} satisfies Record<string, Base>;

export type StudioKey = keyof typeof STUDIO_ITEMS;

export function studio(key: StudioKey, badge: string, overrides: Partial<GuideItem> = {}): GuideItem {
  return { ...(STUDIO_ITEMS[key] as Base), badge, ...overrides } as GuideItem;
}
