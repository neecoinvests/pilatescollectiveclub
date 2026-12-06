import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { jsonLdHtml } from "@/lib/schema";

const BASE_URL = "https://pilatescollectiveclub.com";

// The address is split here and joined in the browser (see the inline Script
// below) so the served HTML never contains a harvestable mailto: string.
// Change these two parts to change the published address.
const EMAIL_USER = "info";
const EMAIL_DOMAIN = "pilatescollectiveclub.com";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Pilates Collective Club about paid partnerships and advertising, suggesting a studio for a city guide, or correcting something we have published.",
  openGraph: {
    title: "Contact",
    description:
      "Contact Pilates Collective Club about paid partnerships, studio suggestions, or corrections.",
    type: "website",
    url: `${BASE_URL}/contact`,
  },
  alternates: { canonical: `${BASE_URL}/contact` },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${BASE_URL}/contact#webpage`,
      "url": `${BASE_URL}/contact`,
      "name": "Contact",
      "description":
        "Contact Pilates Collective Club about paid partnerships and advertising, suggesting a studio for a city guide, or correcting something we have published.",
      "isPartOf": { "@id": `${BASE_URL}/#website` },
      "about": { "@id": `${BASE_URL}/#organization` },
      "inLanguage": "en",
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      "name": "Pilates Collective Club",
      "url": BASE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${BASE_URL}/pictures/pcc-logo.png`,
        "width": 859,
        "height": 286,
      },
      // Deliberately a URL and not an email address: putting the address in
      // JSON-LD would publish it in the served HTML and defeat the runtime
      // assembly below.
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "url": `${BASE_URL}/contact`,
          "contactType": "editorial, advertising and paid partnership enquiries",
          "availableLanguage": ["en"],
        },
      ],
      "sameAs": [
        "https://www.instagram.com/pilatescollectiveclub",
        "https://www.pinterest.com/pilatescollectiveclub",
      ],
    },
  ],
};

const s = { h2: { fontSize: "22px", fontWeight: 600, color: "#0a0a0a", marginTop: "48px", marginBottom: "16px" } as React.CSSProperties, p: { fontSize: "17px", color: "#3a3530", lineHeight: 1.55, marginBottom: "16px" } as React.CSSProperties, card: { backgroundColor: "#ede9e3", borderRadius: "16px", padding: "24px 26px" } as React.CSSProperties, cardTitle: { fontSize: "17px", fontWeight: 600, color: "#0a0a0a", marginBottom: "10px" } as React.CSSProperties, cardBody: { fontSize: "16px", color: "#3a3530", lineHeight: 1.55, margin: 0 } as React.CSSProperties, email: { fontSize: "19px", fontWeight: 400, color: "#0a0a0a", textDecoration: "none", wordBreak: "break-word" as const } as React.CSSProperties };

const CARDS = [
  {
    title: "Paid partnerships",
    body: (
      <>
        We are open to paid partnerships: featured placements in our guides,
        sponsored articles and affiliate deals. Tell us what you sell and who it
        is for. Details are on the{" "}
        <Link href="/advertise" style={{ color: "#0a0a0a", textDecoration: "underline" }}>
          advertise
        </Link>{" "}
        page.
      </>
    ),
  },
  {
    title: "Suggest a listing",
    body: (
      <>
        Send a studio you think belongs in a{" "}
        <Link href="/cities" style={{ color: "#0a0a0a", textDecoration: "underline" }}>
          city guide
        </Link>
        . Include the city, the studio name and its website. Suggestions are free
        and are not a purchase.
      </>
    ),
  },
  {
    title: "Corrections",
    body: (
      <>
        Prices move and studios close. If something we published is wrong, send
        the page address and what is wrong with it. We will check it and fix it.
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <Header />
      <main style={{ backgroundColor: "#f7f4f0", minHeight: "100vh" }}>
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-2xl mx-auto">
            <p style={{ fontSize: "12.5px", fontWeight: 600, color: "#0a0a0a", marginBottom: "16px" }}>Contact</p>
            <h1 className="r-d r-h1" style={{ marginBottom: "12px" }}>Contact</h1>
            <p style={{ fontSize: "15px", color: "#6f6964", marginBottom: "48px" }}>One address, read by a person. We are open to paid partnerships with brands.</p>

            <div style={{ width: "48px", height: "2px", backgroundColor: "#ddd6cc", marginBottom: "48px" }} />

            {/* Email. Assembled client side, with a readable fallback for
                visitors without JavaScript. */}
            <div style={{ backgroundColor: "#ede9e3", borderRadius: "16px", padding: "28px 32px", marginBottom: "40px" }}>
              <p style={{ fontSize: "13px", fontWeight: 600, color: "#0a0a0a", marginBottom: "12px" }}>Email</p>
              <a id="pcc-contact-email" style={s.email} />
              <noscript>
                <p style={{ ...s.cardBody, fontSize: "16px" }}>
                  {EMAIL_USER} at {EMAIL_DOMAIN.replace(/\./g, " dot ")}
                </p>
              </noscript>
              <p style={{ fontSize: "15px", color: "#6f6964", lineHeight: 1.55, marginTop: "14px", marginBottom: 0 }}>
                Put the topic in the subject line. It gets to the right place faster.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ marginBottom: "40px" }}>
              {CARDS.map((c) => (
                <div key={c.title} style={s.card}>
                  <h2 className="r-d r-h2" style={s.cardTitle}>{c.title}</h2>
                  <p style={s.cardBody}>{c.body}</p>
                </div>
              ))}
            </div>

            <div style={{ backgroundColor: "#ede9e3", borderRadius: "12px", padding: "20px 24px" }}>
              <p style={{ fontSize: "16px", color: "#3a3530", lineHeight: 1.55, margin: 0 }}>
                Paid content is labeled. Any page an advertiser has paid for says so
                at the top of that page. See our{" "}
                <Link href="/affiliate-disclosure" style={{ color: "#0a0a0a", textDecoration: "underline" }}>
                  affiliate disclosure
                </Link>{" "}
                for how commission links work.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Script id="pcc-contact-email-assemble">{`
        (function () {
          var el = document.getElementById('pcc-contact-email');
          if (!el) return;
          var addr = ${JSON.stringify(EMAIL_USER)} + String.fromCharCode(64) + ${JSON.stringify(EMAIL_DOMAIN)};
          el.setAttribute('href', 'mailto:' + addr);
          el.textContent = addr;
        })();
      `}</Script>
    </>
  );
}
