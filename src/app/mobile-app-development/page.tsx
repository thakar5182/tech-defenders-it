import type { Metadata } from "next";
import ServiceLandingPage from "@/components/ServiceLandingPage";
import { SERVICE_PAGES } from "@/data/service-pages";

const data = SERVICE_PAGES["mobile-app-development"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: { canonical: `/${data.slug}` },
  openGraph: {
    title: `${data.metaTitle} | Tech Defenders`,
    description: data.metaDescription,
    url: `https://www.techdefenderss.com/${data.slug}`,
    type: "website",
  },
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
