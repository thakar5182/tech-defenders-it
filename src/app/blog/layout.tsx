import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights",
  description:
    "Practical engineering guides and articles from Tech Defenders on software architecture, AI automation, cloud DevOps, and zero-trust cybersecurity.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Engineering Insights | Tech Defenders",
    description:
      "Technical articles on enterprise software, business automation, cloud infrastructure, and cybersecurity from Tech Defenders.",
    url: "https://www.techdefenderss.com/blog",
    type: "website",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
