import type { Metadata } from "next";
import Content from "@/app/blog/best-pilates-reformer-under-3000/guide";

// Private partner preview: the live guide with the partner card switched on. Not indexed, not linked.
export const metadata: Metadata = {
  title: "Preview: Best Pilates Reformer Under $3,000",
  description: "Private partner preview, not published.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Content showPartner />;
}
