import type { Metadata } from "next";
import Content from "@/app/blog/best-studio-pilates-reformers/content";

// Private partner preview: the live guide with the partner card switched on. Not indexed, not linked.
export const metadata: Metadata = {
  title: "Preview: Best Studio Pilates Reformers",
  description: "Private partner preview, not published.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Content showPartner />;
}
