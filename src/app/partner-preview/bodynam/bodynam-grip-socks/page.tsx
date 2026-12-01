import type { Metadata } from "next";
import Article from "./article";

// Private draft for Bodynam to review. Not indexed, not linked. Moves to /blog/bodynam-grip-socks once approved.
export const metadata: Metadata = {
  title: "Preview: Bodynam Grip Socks",
  description: "Private partner preview, not published.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Article />;
}
