import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — IT & Software Company in Ahmedabad",
  description:
    "Learn about Tech Defenders, an Ahmedabad-based software development, web engineering, AI automation, and cybersecurity company dedicated to reliable digital systems.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Tech Defenders | IT & Software Company in Ahmedabad",
    description:
      "Meet the mission, engineering philosophy, and leadership behind Tech Defenders in Ahmedabad, Gujarat, India.",
    url: "https://www.techdefenderss.com/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
