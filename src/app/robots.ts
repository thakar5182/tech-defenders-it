import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    host: "https://www.techdefenderss.com",
    sitemap: "https://www.techdefenderss.com/sitemap.xml",
  };
}
