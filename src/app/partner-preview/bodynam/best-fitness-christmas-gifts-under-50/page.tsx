import type { Metadata } from "next";
import Guide from "@/app/blog/best-fitness-christmas-gifts-under-50/guide";

// Private partner preview: the live guide with the Bodynam card switched on. Not indexed, not linked.
export const metadata: Metadata = {
  title: "Preview: Best Fitness Christmas Gifts Under $50",
  description: "Private partner preview, not published.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Guide showPartner />;
}
