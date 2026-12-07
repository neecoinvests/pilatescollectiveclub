import type { Metadata } from "next";
import Article from "@/app/blog/bodynam-grip-socks/article";

// Partner preview link kept working after approval; the live article is /blog/bodynam-grip-socks. Not indexed.
export const metadata: Metadata = {
  title: "Preview: Bodynam Grip Socks",
  description: "Private partner preview, not published.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Article />;
}
