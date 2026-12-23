export const SITE_URL = "https://www.techdefenderss.com";
export const BRAND_NAME = "Tech Defenders";
export const LEGAL_NAME = "Tech Defenders IT";

export const BUSINESS = {
  name: BRAND_NAME,
  alternateName: [LEGAL_NAME, "Tech Defenders Ahmedabad"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  email: "techdefenderss@gmail.com",
  phone: "+91 7600426578",
  phoneE164: "+91-7600426578",
  whatsapp:
    "https://wa.me/917600426578?text=Hello%20Tech%20Defenders%2C%20I%20would%20like%20to%20discuss%20a%20project.",
  streetAddress: "1/9 Bhaktinagar Society, Bapunagar",
  addressLocality: "Ahmedabad",
  addressRegion: "Gujarat",
  postalCode: "380024",
  addressCountry: "IN",
  sameAs: ["https://www.linkedin.com/company/tech-defenders-it"],
  description:
    "Tech Defenders is an IT and software engineering company in Ahmedabad, Gujarat, India specializing in custom software development, website development, mobile apps, AI automation, SaaS, ERP/CRM systems, cloud DevOps, and cybersecurity.",
};

export function getRootGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        url: BUSINESS.url,
        logo: {
          "@type": "ImageObject",
          url: BUSINESS.logo,
          caption: "Tech Defenders Logo",
        },
        email: BUSINESS.email,
        telephone: BUSINESS.phoneE164,
        description: BUSINESS.description,
        sameAs: BUSINESS.sameAs,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.addressLocality,
          addressRegion: BUSINESS.addressRegion,
          postalCode: BUSINESS.postalCode,
          addressCountry: BUSINESS.addressCountry,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: BUSINESS.phoneE164,
            email: BUSINESS.email,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi", "Gujarati"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#localbusiness`,
        name: BUSINESS.name,
        alternateName: LEGAL_NAME,
        url: BUSINESS.url,
        image: BUSINESS.logo,
        telephone: BUSINESS.phoneE164,
        email: BUSINESS.email,
        description: BUSINESS.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.streetAddress,
          addressLocality: BUSINESS.addressLocality,
          addressRegion: BUSINESS.addressRegion,
          postalCode: BUSINESS.postalCode,
          addressCountry: BUSINESS.addressCountry,
        },
        areaServed: [
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "State", name: "Gujarat" },
          { "@type": "Country", name: "India" },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "19:00",
          },
        ],
        sameAs: BUSINESS.sameAs,
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BUSINESS.name,
        alternateName: LEGAL_NAME,
        url: BUSINESS.url,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema(params: {
  headline: string;
  description: string;
  slug: string;
  datePublished: string;
  authorName: string;
}) {
  const isoDate = new Date(params.datePublished).toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${params.slug}`,
    },
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      "@type": "Organization",
      name: params.authorName,
      url: BUSINESS.url,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    image: `${SITE_URL}/opengraph-image`,
  };
}
