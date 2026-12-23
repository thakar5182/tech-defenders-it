import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";
import { ClientLayout } from "@/components/ClientLayout";
import { getRootGraphSchema, SITE_URL } from "@/lib/schema";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tech Defenders | Software Development, Web, AI & Cybersecurity in Ahmedabad",
    template: "%s | Tech Defenders",
  },
  description:
    "Tech Defenders is an IT and software engineering company in Ahmedabad, Gujarat specializing in custom software, website development, mobile apps, AI automation, ERP/CRM, cloud DevOps, and cybersecurity.",
  keywords: [
    "Tech Defenders",
    "Tech Defenders IT",
    "Tech Defenders Ahmedabad",
    "Software Development Company Ahmedabad",
    "Website Development Company Ahmedabad",
    "Mobile App Development Ahmedabad",
    "Custom Software Development",
    "ERP CRM Software Development",
    "AI Automation Company",
    "Cybersecurity Services Ahmedabad",
    "SaaS Development Company India",
  ],
  authors: [{ name: "Tech Defenders", url: `${SITE_URL}/` }],
  creator: "Tech Defenders",
  publisher: "Tech Defenders",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    title: "Tech Defenders | Software Development, Web, AI & Cybersecurity",
    description:
      "Custom software, Next.js websites, mobile apps, ERP/CRM systems, AI automation, cloud DevOps, and cybersecurity services from Tech Defenders in Ahmedabad, India.",
    siteName: "Tech Defenders",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Defenders | Software Development, Web, AI & Cybersecurity",
    description:
      "IT and software engineering company in Ahmedabad building custom software, web platforms, mobile apps, AI automation, and secure cloud infrastructure.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const rootSchema = getRootGraphSchema();

  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-bg text-ink min-h-screen overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
