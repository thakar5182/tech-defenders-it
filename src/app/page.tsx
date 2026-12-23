import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: {
    absolute:
      "Tech Defenders | Software Development, Web, AI & Cybersecurity in Ahmedabad",
  },
  description:
    "Tech Defenders is an IT and software engineering company in Ahmedabad, Gujarat specializing in custom software, website development, mobile apps, AI automation, ERP/CRM, cloud DevOps, and cybersecurity.",
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <HomeClient />;
}
