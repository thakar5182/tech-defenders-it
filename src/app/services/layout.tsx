import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Services in Ahmedabad | Software, Web, Mobile, AI & Security",
  description:
    "Explore full-spectrum IT services from Tech Defenders: custom software, website development, mobile apps, AI automation, ERP/CRM, cloud DevOps, UI/UX design, and cybersecurity.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "IT Services | Tech Defenders Ahmedabad",
    description:
      "Custom software development, Next.js websites, mobile apps, AI automation, ERP/CRM, cloud infrastructure, and cybersecurity services.",
    url: "https://www.techdefenderss.com/services",
    type: "website",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
