import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team — Engineers & Specialists",
  description:
    "Meet the leadership and engineering team at Tech Defenders in Ahmedabad building custom software, web applications, AI automation, and cybersecurity solutions.",
  alternates: {
    canonical: "/team",
  },
  openGraph: {
    title: "Our Team | Tech Defenders",
    description:
      "Meet the software architects, full-stack engineers, and security specialists behind Tech Defenders.",
    url: "https://www.techdefenderss.com/team",
    type: "website",
  },
};

export default function TeamLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
