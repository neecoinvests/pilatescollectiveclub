import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { ecowiseMat, gaiamBall, gaiamRing } from "@/lib/beginnerKit";

const SLUG = "pilates-terms";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-hands-on-carriage.png";
const TITLE = "Pilates Terms Explained: 44 Words Beginners Hear in Class (2027)";
const DESCRIPTION = "Pilates terms for beginners in plain English: powerhouse, neutral spine, imprint, tabletop, C-curve, reformer parts, apparatus names and the six principles.";

const GUIDE: EquipmentGuideProps = {
  "slug": "pilates-terms",
  "editorial": true,
  "title": "Pilates Terms Explained: 44 Words Beginners Hear in Class (2027)",
  "description": "Pilates terms for beginners in plain English: powerhouse, neutral spine, imprint, tabletop, C-curve, reformer parts, apparatus names and the six principles.",
  "breadcrumb": "Pilates Terms Explained",
  "eyebrow": "Beginners",
  "eyebrowAccent": "Glossary",
  "h1": "Pilates Terms Explained",
  "h1Accent": "44 Words Beginners Hear in Class",
  "readTime": "10 min read",
  "updatedLabel": "Updated December 28, 2026",
  "datePublished": "2026-12-28",
  "dateModified": "2026-12-28",
  "heroImage": "/pictures/stitch-hands-on-carriage.png",
  "heroAlt": "Hands resting on the carriage of a Pilates reformer",
  "heroCaption": "Carriage, footbar, springs, straps",
  "intro": [
    "Pilates has its own vocabulary, and instructors use it fast. Tabletop, imprint, powerhouse, footbar, short box: none of it is hard, but nobody explains it mid-class. This page defines the 44 terms a beginner is most likely to hear, grouped by where you will meet them.",
    "Definitions follow the wording used by equipment makers and teaching organizations, including Balanced Body, Merrithew, Peak Pilates and the Pilates Method Alliance. Schools differ on some cues, so where your teacher says something different, follow your teacher."
  ],
  "blocks": [
    {
      "kind": "cards",
      "id": "positions",
      "eyebrow": "Body positions",
      "heading": "Pilates terms for positions and shapes",
      "intro": "The words used to set you up before an exercise starts.",
      "cards": [
        {
          "h": "Neutral spine",
          "b": "The position that keeps the natural curve of the lower back. Merrithew describes neutral placement as maintaining the normal curve of the lower back."
        },
        {
          "h": "Imprint",
          "b": "A slight tilt of the pelvis that lengthens the lower back toward the mat. In the STOTT PILATES method it is used for stability when both legs are lifted off the mat."
        },
        {
          "h": "Tabletop",
          "b": "Lying on your back with the hips and knees each bent to 90 degrees, shins parallel to the floor."
        },
        {
          "h": "C-curve",
          "b": "The rounded shape the torso makes when the spine flexes forward, like the letter C."
        },
        {
          "h": "Pilates stance (Pilates V)",
          "b": "Heels together and toes slightly apart, forming a small V, with the legs turned out a little from the hips."
        },
        {
          "h": "Supine and prone",
          "b": "Supine is lying on your back. Prone is lying face down."
        },
        {
          "h": "The box",
          "b": "An imaginary rectangle from shoulder to shoulder and hip to hip. Peak Pilates describes it as the frame used to work square and even."
        },
        {
          "h": "Long spine",
          "b": "A cue to lengthen from the tailbone through the crown of the head, without lifting the chin."
        },
        {
          "h": "Parallel and turned out",
          "b": "Parallel means feet and knees pointing straight ahead. Turned out means the legs rotate outward from the hip."
        }
      ]
    },
    {
      "kind": "cards",
      "id": "cues",
      "eyebrow": "Cues",
      "heading": "Pilates cues you will hear in class",
      "intro": "What the instructor is asking your body to do.",
      "cards": [
        {
          "h": "Powerhouse",
          "b": "Joseph Pilates' term for the muscles of the center of the body. Peak Pilates describes it as the core but more, taking in the abdominals, the gluteals and the inner thighs."
        },
        {
          "h": "Scoop",
          "b": "Drawing the abdominals in and up. Peak Pilates describes it as lifting the abs in and up to help stabilize the pelvis and lower back."
        },
        {
          "h": "Lateral breathing",
          "b": "Breathing into the sides and back of the ribcage so the abdominals can stay engaged. Merrithew describes the ribcage expanding out to the sides without the shoulders lifting."
        },
        {
          "h": "Articulation",
          "b": "Moving the spine one vertebra at a time, as in rolling up or down through a bridge."
        },
        {
          "h": "Peel",
          "b": "A cue for articulation: lift or lower the spine off the mat bone by bone."
        },
        {
          "h": "Engage",
          "b": "Gently switch a muscle on. It does not mean clench."
        },
        {
          "h": "Shoulders down",
          "b": "Let the shoulder blades slide down the back so the neck stays long."
        },
        {
          "h": "Zip up",
          "b": "An image for drawing the lower abdominals in and up, as if closing a zip."
        },
        {
          "h": "Oppositional reach",
          "b": "Lengthening in two directions at once, for example reaching the arms forward as the spine rounds back."
        }
      ]
    },
    {
      "kind": "cards",
      "id": "reformer",
      "eyebrow": "The reformer",
      "heading": "Reformer Pilates terms: the parts of the machine",
      "intro": "Balanced Body describes the reformer as a sliding carriage on a frame, with adjustable springs, a footbar and straps.",
      "cards": [
        {
          "h": "Carriage",
          "b": "The padded platform that slides along the frame. You lie, sit, kneel or stand on it."
        },
        {
          "h": "Footbar",
          "b": "The adjustable bar at one end that you push against with the feet or hands."
        },
        {
          "h": "Springs",
          "b": "The source of resistance. They hook between the carriage and the frame, and are color coded by each manufacturer in its own way."
        },
        {
          "h": "Spring bar (gear bar)",
          "b": "The bar the springs attach to. On some reformers it moves to change the starting tension."
        },
        {
          "h": "Straps, ropes and loops",
          "b": "Ropes run through pulleys to loops or handles, which you hold in the hands or place around the feet."
        },
        {
          "h": "Headrest",
          "b": "The padded rest at the head of the carriage. It can be raised to support the neck and is laid flat for exercises that lift the hips."
        },
        {
          "h": "Shoulder blocks (shoulder rests)",
          "b": "The two padded blocks that stop you sliding off the carriage when you push."
        },
        {
          "h": "Box (long box, short box)",
          "b": "A padded box placed on the carriage. Short box means it sits across the carriage against the shoulder blocks. Long box means it lies lengthwise."
        },
        {
          "h": "Jump board",
          "b": "A padded board fitted at the footbar end, for low-impact jumping while lying on the carriage."
        },
        {
          "h": "Standing platform",
          "b": "The fixed platform at the footbar end, used for standing work."
        }
      ]
    },
    {
      "kind": "cards",
      "id": "apparatus",
      "eyebrow": "Other equipment",
      "heading": "Pilates apparatus and props",
      "intro": "Beyond the mat and the reformer. The Pilates Method Alliance names the reformer, trapeze table, ladder barrel, Wunda chair and spine corrector.",
      "cards": [
        {
          "h": "Mat",
          "b": "Padded floor work using body weight. The original mat exercises are the foundation of the method."
        },
        {
          "h": "Cadillac (trapeze table)",
          "b": "A raised table with a tall four-post metal frame overhead, fitted with springs, bars and a trapeze."
        },
        {
          "h": "Tower",
          "b": "A vertical frame with springs and bars, fixed to a wall or to the end of a reformer, that gives many Cadillac exercises in less space."
        },
        {
          "h": "Wunda chair",
          "b": "A compact box-shaped seat with a spring-loaded pedal."
        },
        {
          "h": "Ladder barrel",
          "b": "A curved barrel joined to a short ladder, used for stretching and back extension."
        },
        {
          "h": "Spine corrector",
          "b": "A small arc-shaped barrel used on the floor."
        },
        {
          "h": "Magic circle (Pilates ring)",
          "b": "A lightweight, flexible ring you squeeze for resistance."
        },
        {
          "h": "Springboard",
          "b": "A wall-mounted board with springs, a simpler relative of the tower."
        }
      ]
    },
    {
      "kind": "cards",
      "id": "method",
      "eyebrow": "The method",
      "heading": "Pilates styles, principles and names",
      "intro": "The words used about Pilates itself.",
      "cards": [
        {
          "h": "Contrology",
          "b": "Joseph Pilates' own name for his method. His book Return to Life Through Contrology was published in 1945."
        },
        {
          "h": "Classical Pilates",
          "b": "Teaching that keeps close to the original exercises and their order. Balanced Body describes it as the original method, with the order of movements kept true to the original system."
        },
        {
          "h": "Contemporary Pilates",
          "b": "Teaching that adapts the original work using modern exercise science. Merrithew describes STOTT PILATES as a contemporary approach to the original method."
        },
        {
          "h": "The six principles",
          "b": "Centering, concentration, control, breath, precision and flow. The list was drawn up by students of Joseph Pilates after his death, not by Pilates himself."
        },
        {
          "h": "The Hundred",
          "b": "A classic mat warm-up: the arms pump up and down in time with the breath for a count of 100."
        },
        {
          "h": "Footwork",
          "b": "The opening reformer series, pressing the carriage out and in with the feet on the footbar."
        },
        {
          "h": "Series of Five",
          "b": "Five abdominal mat exercises taught in a row, starting with the single leg stretch."
        },
        {
          "h": "Level 1, 1.5, 2",
          "b": "Studio labels for difficulty. Club Pilates, for example, offers most formats at levels 1, 1.5, 2 and 2.5."
        }
      ]
    },
    {
      "kind": "prose",
      "eyebrow": "Springs",
      "heading": "A note on spring colors",
      "paragraphs": [
        "Spring colors are the term most likely to trip up someone changing studios. Each maker uses its own code. Peak Pilates states that a blue spring on its classical reformer does not equal a blue spring on its MVe reformer, and that is within one brand.",
        "So when an instructor calls for one red and one blue, the instruction only holds on that studio's machines. Our guide to reformer springs lists the color codes published by each manufacturer."
      ]
    },
    {
      "kind": "prose",
      "eyebrow": "History",
      "heading": "Where the words come from",
      "paragraphs": [
        "Joseph Pilates published his ideas in Your Health in 1934 and Return to Life Through Contrology in 1945, according to the Pilates Method Alliance. He died in 1967. Many of the terms above, including powerhouse, come from him and his first students.",
        "The word Pilates itself is not owned by anyone. The Pilates Method Alliance records that a US court decision in 2000 denied the use of the word as a trademark, which is why studios with very different styles all use the name."
      ]
    },
    {
      "kind": "products",
      "id": "props",
      "eyebrow": "Props",
      "heading": "The props named above, if you want to try them",
      "intro": "Optional for beginners. Prices and stock are from Amazon on December 28, 2026.",
      "items": [
        gaiamRing,
        gaiamBall,
        ecowiseMat
      ]
    }
  ],
  "faqs": [
    {
      "q": "What is the powerhouse in Pilates?",
      "a": "It is Joseph Pilates' term for the muscles of the center of the body. Peak Pilates describes it as the core but more, including the abdominals, the gluteals and the inner thighs."
    },
    {
      "q": "What does neutral spine mean in Pilates?",
      "a": "Keeping the natural curve of your lower back, neither flattened nor arched. Merrithew describes neutral placement as maintaining the normal curve of the lower back."
    },
    {
      "q": "What is the difference between neutral and imprint?",
      "a": "Neutral keeps the natural curve of the lower back. Imprint tilts the pelvis slightly so the lower back lengthens toward the mat, and in the STOTT PILATES method it is used for stability when both legs are off the mat."
    },
    {
      "q": "What is tabletop position in Pilates?",
      "a": "Lying on your back with the hips and knees each bent to 90 degrees and the shins parallel to the floor."
    },
    {
      "q": "What is a C-curve in Pilates?",
      "a": "The rounded, forward-flexed shape of the torso, like the letter C, used in exercises such as rolling like a ball."
    },
    {
      "q": "What are the parts of a Pilates reformer called?",
      "a": "The main parts are the carriage, footbar, springs, spring bar, ropes and straps, headrest and shoulder blocks. Accessories include the box and the jump board."
    },
    {
      "q": "What are the six principles of Pilates?",
      "a": "Centering, concentration, control, breath, precision and flow. They were set out by students of Joseph Pilates, not by Pilates himself. Some schools use their own lists: STOTT PILATES teaches five basic principles."
    },
    {
      "q": "What is the difference between a Cadillac and a tower?",
      "a": "A Cadillac, also called a trapeze table, is a raised table with a four-post frame overhead. A tower is a single vertical frame with springs, attached to a wall or a reformer, that offers many of the same exercises in less space."
    }
  ],
  "related": [
    {
      "title": "Your First Pilates Class: What to Expect, Wear and Bring",
      "excerpt": "What to wear, what to bring, when to arrive and what happens in the room.",
      "imageUrl": "/pictures/stitch-studio-entryway.png",
      "category": "Beginners",
      "readTime": "9 min read",
      "href": "/blog/first-pilates-class-what-to-expect"
    },
    {
      "title": "Beginner's Guide to Reformer Pilates",
      "excerpt": "What to expect from your first reformer class and how to prepare.",
      "href": "/blog/beginners-guide-to-reformer-pilates",
      "imageUrl": "/pictures/esma-eserghep-NUQi80iMLrI-unsplash.jpg",
      "category": "Beginners",
      "readTime": "8 min read"
    },
    {
      "title": "Reformer Springs Explained: Spring Colors and Settings, Studio vs Home",
      "excerpt": "Spring colors by brand from each maker's own pages, springs vs cords, and why a lighter spring can be harder.",
      "href": "/blog/reformer-spring-settings-studio-vs-home",
      "imageUrl": "/pictures/stitch-reformer-spring-detail.png",
      "category": "Equipment",
      "readTime": "9 min read"
    },
    {
      "title": "Classical vs Contemporary Pilates",
      "excerpt": "The split between the original Contrology method and modern functional interpretations.",
      "href": "/blog/classical-vs-contemporary-pilates",
      "imageUrl": "/pictures/junseong-lee-G9H5edUL0T8-unsplash.jpg",
      "category": "Method",
      "readTime": "8 min read"
    },
    {
      "title": "10 Pilates Exercises for Beginners: The Essential Foundation",
      "excerpt": "The Hundred, Roll Up, Single Leg Stretch: the 10 exercises every beginner should master before anything else.",
      "href": "/blog/pilates-exercises-for-beginners",
      "imageUrl": "/pictures/ginny-rose-stewart-UxkcSzRWM2s-unsplash.jpg",
      "category": "Beginners",
      "readTime": "11 min read"
    },
    {
      "title": "Best Pilates Ring / Magic Circle (2027)",
      "excerpt": "Joseph Pilates invented it. We compared six versions, from budget rings to Balanced Body, for resistance, pad quality, and durability.",
      "href": "/blog/best-pilates-ring",
      "imageUrl": "/pictures/roxana-popovici-5JQxj-zc5ng-unsplash.jpg",
      "category": "Equipment",
      "readTime": "8 min read"
    }
  ],
  "sources": [
    {
      "label": "Pilates Anytime: a comprehensive glossary of Pilates terms",
      "url": "https://www.pilatesanytime.com/blog/beginners/a-comprehensive-glossary-of-pilates-terms"
    },
    {
      "label": "Balanced Body: the ultimate guide to the Pilates reformer",
      "url": "https://www.pilates.com/ultimate-guide-to-the-pilates-reformer/"
    },
    {
      "label": "Balanced Body: all about reformer Pilates",
      "url": "https://www.pilates.com/all-about-reformer-pilates/"
    },
    {
      "label": "Balanced Body Contrology: classical Pilates",
      "url": "https://contrology.pilates.com/pages/classical-pilates"
    },
    {
      "label": "Merrithew: the five basic principles of STOTT PILATES",
      "url": "https://www.merrithew.com/blog/post/2016-03-01/back-to-basics-the-five-basic-principles-of-stott-pilates"
    },
    {
      "label": "Merrithew: STOTT PILATES frequently asked questions",
      "url": "https://www.merrithew.com/about/education-programs/stott-pilates/faqs"
    },
    {
      "label": "Peak Pilates: why key concepts are key",
      "url": "https://www.peakpilates.com/blogs/theteaser/why-key-concepts-are-key"
    },
    {
      "label": "Peak Pilates: reformer spring resistance, the basics",
      "url": "https://www.peakpilates.com/blogs/theteaser/reformer-spring-resistance-the-basics"
    },
    {
      "label": "Pilates Method Alliance: what is Pilates",
      "url": "https://www.pilatesmethodalliance.org/about-the-pilates-method-what-is-pilates"
    },
    {
      "label": "Pilates Method Alliance: Pilates history",
      "url": "https://www.pilatesmethodalliance.org/pilates-history"
    },
    {
      "label": "Di Lorenzo, Sports Health 2011: Pilates, what is it?",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3445206/"
    },
    {
      "label": "Complete Pilates: the Pilates principles",
      "url": "https://complete-pilates.co.uk/pilates-principles/"
    },
    {
      "label": "Club Pilates: frequently asked questions",
      "url": "https://www.clubpilates.com/faq"
    }
  ],
  "ctaTitle": "Find a studio near you",
  "ctaSubtitle": "Use our city guides to find Pilates studios worldwide."
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["pilates terms", "pilates terminology for beginners", "pilates terms to know", "reformer pilates terms", "pilates glossary", "pilates terms and phrases", "basic pilates terminology"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "Hands resting on the carriage of a Pilates reformer" }] },
  twitter: { card: "summary_large_image", title: "Pilates Terms Explained", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
