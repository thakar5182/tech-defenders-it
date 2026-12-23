import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Get a Project Quote in Ahmedabad",
  description:
    "Contact Tech Defenders in Ahmedabad for custom software development, website design, mobile apps, ERP/CRM, AI automation, or cybersecurity consultation. Call +91 7600426578.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Tech Defenders | Ahmedabad, India",
    description:
      "Start your software, website, mobile app, AI automation, or cybersecurity project with Tech Defenders. Fast response via phone, email, or WhatsApp.",
    url: "https://www.techdefenderss.com/contact",
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
