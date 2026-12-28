import type { Metadata } from "next";
import EquipmentGuide, { type EquipmentGuideProps } from "@/components/EquipmentGuide";
import { ecowiseMat, gaiamRing, toesoxHalfToe } from "@/lib/beginnerKit";

const SLUG = "types-of-pilates";
const URL = `https://pilatescollectiveclub.com/blog/${SLUG}`;
const HERO = "/pictures/stitch-studio-shelf-props.png";
const TITLE = "Types of Pilates Explained (2027): Mat, Reformer, Classical and More";
const DESCRIPTION = "The different types of Pilates explained: mat, reformer, tower, chair, classical, contemporary, clinical, hot and wall, how Lagree differs and where to start.";

const GUIDE: EquipmentGuideProps = {
  "slug": "types-of-pilates",
  "editorial": true,
  "title": "Types of Pilates Explained (2027): Mat, Reformer, Classical and More",
  "description": "The different types of Pilates explained: mat, reformer, tower, chair, classical, contemporary, clinical, hot and wall, how Lagree differs and where to start.",
  "breadcrumb": "Types of Pilates",
  "eyebrow": "Beginners",
  "eyebrowAccent": "Explained",
  "h1": "Types of Pilates Explained",
  "h1Accent": "Mat, Reformer, Classical, Contemporary and More",
  "readTime": "11 min read",
  "updatedLabel": "Updated December 28, 2026",
  "datePublished": "2026-12-28",
  "dateModified": "2026-12-28",
  "heroImage": "/pictures/stitch-studio-shelf-props.png",
  "heroAlt": "A studio shelf holding Pilates props including rings and balls",
  "heroCaption": "One method, many formats",
  "intro": [
    "Studio timetables list mat, reformer, tower, chair, classical, contemporary, clinical, hot and wall Pilates, and it is not obvious how they relate. They sort along two lines: the equipment you use, and the teaching style behind the class.",
    "All of them come from one method. The Pilates Method Alliance defines Pilates as a method of exercise and physical movement designed to stretch, strengthen and balance the body. This guide explains each type in turn, says what a class is like, and ends with which to try first."
  ],
  "blocks": [
    {
      "kind": "table",
      "id": "types-at-a-glance",
      "eyebrow": "At a glance",
      "heading": "The main types of Pilates",
      "columns": [
        "Type",
        "Equipment",
        "What sets it apart",
        "Good first class?"
      ],
      "rows": [
        [
          "Mat Pilates",
          "A mat, sometimes small props",
          "Body weight is the main resistance",
          "Yes"
        ],
        [
          "Reformer Pilates",
          "Reformer: sliding carriage, springs, footbar, straps",
          "Adjustable spring resistance and support",
          "Yes, in an intro class"
        ],
        [
          "Tower or Cadillac",
          "Vertical frame or table with springs and bars",
          "Spring work without a moving carriage",
          "Yes, often in mixed classes"
        ],
        [
          "Chair",
          "Wunda chair with a spring-loaded pedal",
          "Compact, with a lot of standing and balance work",
          "Better after some experience"
        ],
        [
          "Classical Pilates",
          "Mat and original-style apparatus",
          "Keeps the original exercises and their order",
          "Yes"
        ],
        [
          "Contemporary Pilates",
          "Any",
          "Adapts the method with modern exercise science",
          "Yes"
        ],
        [
          "Clinical Pilates",
          "Any, often one to one",
          "Taught or overseen by a physiotherapist",
          "When recovering from injury, on professional advice"
        ],
        [
          "Hot Pilates",
          "Mat in a heated room",
          "Heat adds strain",
          "Not ideal for a first class"
        ],
        [
          "Wall Pilates",
          "A mat and a wall",
          "Mat work using a wall for support or resistance",
          "Yes, at home"
        ]
      ],
      "note": "Lagree is often listed beside these. Its maker states that it is not Pilates. See the Lagree section below."
    },
    {
      "kind": "prose",
      "eyebrow": "By equipment",
      "heading": "Mat Pilates",
      "paragraphs": [
        "Mat Pilates is done on a cushioned mat using body weight as the main source of resistance, as the American Council on Exercise describes it. With no machine to help, ACE notes that you must learn to stabilize and control your movements without assistance from specialized equipment.",
        "It is the most widely available and lowest-cost type, and the one you can do at home. ACE suggests mat Pilates may be the better option for someone seeking core control and flexibility. Classes sometimes add a ring, a small ball or light weights."
      ],
      "id": "mat-pilates"
    },
    {
      "kind": "prose",
      "eyebrow": "By equipment",
      "heading": "Reformer Pilates",
      "paragraphs": [
        "A reformer is a sliding carriage on a frame, with adjustable springs, a footbar and straps. The springs can make a movement heavier or support you through it, which is why Balanced Body says the reformer is often more supportive for a total beginner than a mat class.",
        "ACE suggests reformer Pilates may be the better choice for someone focused mainly on muscular fitness. The trade-off is cost: classes are priced higher than mat classes, and ACE notes that machines typically cost thousands of dollars. Balanced Body recommends starting with an introductory class or a private session."
      ],
      "id": "reformer-pilates"
    },
    {
      "kind": "prose",
      "eyebrow": "By equipment",
      "heading": "Tower, Cadillac and chair",
      "paragraphs": [
        "The Cadillac, also called the trapeze table, is a raised table under a four-post frame fitted with springs, bars and a trapeze. A Balanced Body instructor describes it as the most versatile piece of equipment in the studio. A tower is a space-saving version: a vertical frame with the same kind of springs, fixed to a wall or to the end of a reformer.",
        "The Wunda chair is a small box-shaped seat with a spring-loaded pedal. It asks for more balance and control than the larger machines, so chair classes usually suit people with some experience. Studios also use barrels and the spine corrector, mostly in private sessions.",
        "The Pilates Method Alliance lists the reformer, trapeze table, ladder barrel, Wunda chair and spine corrector as apparatus of the method."
      ],
      "id": "apparatus"
    },
    {
      "kind": "prose",
      "eyebrow": "By teaching style",
      "heading": "Classical vs contemporary Pilates",
      "paragraphs": [
        "Classical Pilates keeps to the exercises Joseph Pilates taught and the order he taught them in. Balanced Body describes it as the original method developed in the 1920s, with the order of movements, breathing and use of equipment kept true to the original system. Classes move through a set sequence with few pauses.",
        "Contemporary Pilates starts from the same exercises and adapts them. Merrithew describes its STOTT PILATES method as a contemporary approach that incorporates modern exercise principles, including current thinking on spinal rehabilitation. Expect more variations, more props and a neutral spine as the default position.",
        "Neither is better for a beginner. The equipment can differ as well: classical studios tend to use reformers built to the original dimensions with their own spring weights. Our guide to classical vs contemporary Pilates compares the two in detail."
      ],
      "id": "classical-vs-contemporary"
    },
    {
      "kind": "prose",
      "eyebrow": "By setting",
      "heading": "Clinical Pilates",
      "paragraphs": [
        "Clinical Pilates has no single official definition. In practice it means Pilates-based exercise taught or supervised by a physiotherapist as part of treatment. Complete Pilates, a UK physio-led group, describes its clinical classes as one to one and taught or overseen by a qualified physiotherapist. The UK's Chartered Society of Physiotherapy notes that many physiotherapists use Pilates as part of a rehabilitation program.",
        "A review in the journal Sports Health makes the boundary clear: Pilates is not physical therapy. If you are recovering from an injury or surgery, see a physiotherapist or doctor first and let them direct you to a suitable class."
      ],
      "id": "clinical-pilates"
    },
    {
      "kind": "prose",
      "eyebrow": "By setting",
      "heading": "Hot Pilates and wall Pilates",
      "paragraphs": [
        "Hot Pilates is a mat class in a heated room. A sports medicine physician at Henry Ford Health says heated workouts in general run in rooms from 80 to over 120 degrees Fahrenheit, and that anyone with heart disease or a condition that makes it hard to regulate body temperature should avoid them. He recommends bringing water or an electrolyte drink. It is a format to try once you know the basic exercises.",
        "Wall Pilates is mat work that uses a wall for the feet or back. Pilates Anytime describes it as needing only a mat and a nearby wall, and as a useful choice for people who cannot lie flat on their back for long. It became popular through home workout videos, and our wall Pilates guide covers it in full."
      ],
      "id": "hot-and-wall"
    },
    {
      "kind": "prose",
      "eyebrow": "Not Pilates",
      "heading": "Where Lagree fits",
      "paragraphs": [
        "Lagree is taught on a machine that looks like a large reformer, so it is often listed as a type of Pilates. Lagree Fitness says otherwise, in these words: Lagree is not Pilates, reformer Pilates, or a modern variation of Pilates.",
        "According to Lagree Fitness, the method is performed on the Megaformer, its own proprietary equipment, with slow, deliberate movements where time under tension is fundamental. It describes the workout as high intensity and low impact. If a studio's timetable says Lagree or Megaformer, expect a different class from a Pilates reformer session. We compare them in Lagree vs Pilates."
      ],
      "id": "lagree"
    },
    {
      "kind": "steps",
      "id": "which-first",
      "eyebrow": "Where to start",
      "heading": "Which type of Pilates is best for beginners?",
      "intro": "Any beginner-level class works. These steps narrow it down.",
      "steps": [
        {
          "h": "Check for health limits first",
          "b": "If you are pregnant, injured or managing a health condition, speak to a doctor or physiotherapist, as the NHS advises, and ask which format suits you."
        },
        {
          "h": "Choose by budget and access",
          "b": "Mat classes cost least and can be done at home. Reformer classes cost more and need a studio."
        },
        {
          "h": "Pick an intro or level 1 class",
          "b": "Whatever the type, the label matters more than the equipment. Balanced Body recommends an introductory class or private session for the reformer."
        },
        {
          "h": "Try both mat and reformer",
          "b": "They teach the same method from two sides. Many studios offer a low-cost or free first class: Club Pilates says its introductory class is free."
        },
        {
          "h": "Leave hot and advanced formats for later",
          "b": "Heat, chair classes and fast-paced formats are easier to enjoy once the basic positions are familiar."
        }
      ]
    },
    {
      "kind": "products",
      "id": "starter-kit",
      "eyebrow": "To get started",
      "heading": "What you need for a first mat or reformer class",
      "intro": "A mat for home or mat classes, grip socks for studio reformer classes. Prices and stock are from Amazon on December 28, 2026.",
      "items": [
        ecowiseMat,
        toesoxHalfToe,
        gaiamRing
      ]
    }
  ],
  "faqs": [
    {
      "q": "What are the different types of Pilates?",
      "a": "By equipment: mat, reformer, tower or Cadillac, and chair. By teaching style: classical and contemporary. By setting: clinical, hot and wall Pilates."
    },
    {
      "q": "Which type of Pilates is best for beginners?",
      "a": "A beginner-level mat or reformer class. Balanced Body says the reformer is often more supportive for a total beginner, and recommends an introductory class or private session. Mat classes cost less and are easier to find."
    },
    {
      "q": "What is the difference between mat and reformer Pilates?",
      "a": "Mat Pilates uses body weight on a cushioned mat. Reformer Pilates uses a machine with a sliding carriage and springs that add adjustable resistance. ACE suggests mat for core control and flexibility, and reformer for muscular fitness."
    },
    {
      "q": "Is reformer Pilates harder than mat?",
      "a": "Not necessarily. Springs can assist a movement or resist it, while on the mat you control your body weight without help. Many people find some mat exercises harder than the reformer versions."
    },
    {
      "q": "What is the difference between classical and contemporary Pilates?",
      "a": "Classical Pilates keeps the original exercises and their order. Contemporary Pilates adapts them using modern exercise science. Merrithew describes STOTT PILATES as a contemporary approach to the original method."
    },
    {
      "q": "What is clinical Pilates?",
      "a": "Pilates-based exercise taught or overseen by a physiotherapist, usually one to one, as part of rehabilitation. It has no single official definition."
    },
    {
      "q": "Is Lagree a type of Pilates?",
      "a": "No. Lagree Fitness states that Lagree is not Pilates, reformer Pilates, or a modern variation of Pilates. It is a separate method done on the Megaformer."
    },
    {
      "q": "Is hot Pilates safe for beginners?",
      "a": "A physician at Henry Ford Health says anyone with heart disease or a condition that makes it hard to regulate body temperature should avoid hot workouts. Others should bring water and learn the basic exercises in a normal room first."
    }
  ],
  "related": [
    {
      "title": "Classical vs Contemporary Pilates",
      "excerpt": "The split between the original Contrology method and modern functional interpretations.",
      "href": "/blog/classical-vs-contemporary-pilates",
      "imageUrl": "/pictures/junseong-lee-G9H5edUL0T8-unsplash.jpg",
      "category": "Method",
      "readTime": "8 min read"
    },
    {
      "title": "Lagree vs Pilates: What's the Real Difference?",
      "excerpt": "Both use reformer-style machines. But Lagree and Pilates are fundamentally different methods: this guide explains the real distinctions.",
      "href": "/blog/lagree-vs-pilates",
      "imageUrl": "/pictures/ahmet-kurt-a1IhqqW8JQE-unsplash.jpg",
      "category": "Comparison",
      "readTime": "9 min read"
    },
    {
      "title": "Wall Pilates Complete Guide (2027): What It Is and Whether It Works",
      "excerpt": "The honest guide to wall Pilates: what the exercises are, the science behind them, and what equipment actually helps.",
      "href": "/blog/wall-pilates-guide",
      "imageUrl": "/pictures/stitch-wall-art-line-drawing.png",
      "category": "Guide",
      "readTime": "8 min read"
    },
    {
      "title": "Your First Pilates Class: What to Expect, Wear and Bring",
      "excerpt": "What to wear, what to bring, when to arrive and what happens in the room.",
      "imageUrl": "/pictures/stitch-studio-entryway.png",
      "category": "Beginners",
      "readTime": "9 min read",
      "href": "/blog/first-pilates-class-what-to-expect"
    },
    {
      "title": "Pilates Terms Explained: 44 Words Beginners Hear in Class",
      "excerpt": "Powerhouse, imprint, tabletop, footbar: the vocabulary in plain English.",
      "imageUrl": "/pictures/stitch-hands-on-carriage.png",
      "category": "Beginners",
      "readTime": "10 min read",
      "href": "/blog/pilates-terms"
    },
    {
      "title": "Best Pilates Wunda Chair (2027): Balanced Body, Merrithew & Gratz",
      "excerpt": "The definitive guide to the Pilates Wunda Chair: what it does, who makes the best one, and who should buy it.",
      "href": "/blog/best-pilates-chair",
      "imageUrl": "/pictures/samantha-sheppard-b8Q5fHBsyik-unsplash.jpg",
      "category": "Equipment",
      "readTime": "10 min read"
    }
  ],
  "sources": [
    {
      "label": "Pilates Method Alliance: what is Pilates",
      "url": "https://www.pilatesmethodalliance.org/about-the-pilates-method-what-is-pilates"
    },
    {
      "label": "ACE: a Pilates primer, mat vs reformer",
      "url": "https://www.acefitness.org/resources/pros/expert-articles/9215/a-pilates-primer-mat-vs-reformer/"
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
      "label": "Balanced Body: the Contrology Cadillac",
      "url": "https://thecore.pilates.com/the-contrology-cadillac-versatile-challenging-effective/"
    },
    {
      "label": "Merrithew: STOTT PILATES frequently asked questions",
      "url": "https://www.merrithew.com/about/education-programs/stott-pilates/faqs"
    },
    {
      "label": "Complete Pilates: types of Pilates",
      "url": "https://complete-pilates.co.uk/types-of-pilates/"
    },
    {
      "label": "Chartered Society of Physiotherapy: Pilates and yoga",
      "url": "https://www.csp.org.uk/professional-clinical/professional-guidance/insurance/pilates-yoga"
    },
    {
      "label": "Di Lorenzo, Sports Health 2011: Pilates, what is it?",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3445206/"
    },
    {
      "label": "Henry Ford Health: how safe are hot workouts?",
      "url": "https://www.henryford.com/blog/2026/04/how-safe-are-hot-workouts"
    },
    {
      "label": "Pilates Anytime: what is wall Pilates",
      "url": "https://www.pilatesanytime.com/blog/equipment/what-is-wall-pilates"
    },
    {
      "label": "Lagree Fitness: Lagree vs Pilates",
      "url": "https://www.lagreefitness.com/lagree-vs-pilates"
    },
    {
      "label": "NHS: Pilates video for beginners",
      "url": "https://www.nhs.uk/live-well/exercise/pilates-and-yoga/pilates-for-beginners/"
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
  keywords: ["types of pilates", "different types of pilates", "types of pilates classes", "mat vs reformer pilates", "classical vs contemporary pilates", "clinical pilates", "which type of pilates is best for beginners", "lagree vs pilates"],
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: URL, images: [{ url: `https://pilatescollectiveclub.com${HERO}`, width: 1200, height: 630, alt: "A studio shelf holding Pilates props including rings and balls" }] },
  twitter: { card: "summary_large_image", title: "Types of Pilates Explained", description: DESCRIPTION, images: [`https://pilatescollectiveclub.com${HERO}`] },
  alternates: { canonical: URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export default function Page() {
  return <EquipmentGuide {...GUIDE} />;
}
