export interface ServicePageFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  serviceType: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  deliverablesHeading: string;
  deliverables: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  faqs: ServicePageFaq[];
  relatedSlugs: { slug: string; label: string }[];
  contactServiceParam: string;
}

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  "software-development": {
    slug: "software-development",
    serviceType: "Custom Software Development",
    eyebrow: "CUSTOM SOFTWARE & SAAS ENGINEERING",
    metaTitle: "Custom Software Development Company in Ahmedabad",
    metaDescription:
      "Tech Defenders builds scalable custom software, SaaS platforms, REST/GraphQL APIs, and internal business systems for startups and enterprises in Ahmedabad, Gujarat, India.",
    h1: "Custom Software Development Built for Long-Term Scale",
    intro:
      "From multi-tenant SaaS products to internal operations platforms, Tech Defenders designs, engineers, and maintains custom software tailored to your exact business workflows — without vendor lock-in.",
    overviewHeading: "Engineering Reliable Software Around Your Operations",
    overviewParagraphs: [
      "Off-the-shelf tools force growing businesses to adapt their processes around rigid software limits. At Tech Defenders in Ahmedabad, we architect custom applications directly around how your teams sell, deliver, bill, and report.",
      "Every codebase follows modular architecture principles, typed APIs, role-based access control, automated testing hooks, and clean documentation so your software remains fast to evolve as user volume grows.",
    ],
    deliverablesHeading: "What We Build",
    deliverables: [
      {
        title: "Multi-Tenant SaaS Platforms",
        description:
          "Subscription-ready web platforms with tenant isolation, role permissions, billing workflows, and admin dashboards.",
      },
      {
        title: "Internal Business Tools",
        description:
          "Custom portals, approval pipelines, reporting dashboards, and back-office automation software that replace fragile spreadsheets.",
      },
      {
        title: "API & System Integration",
        description:
          "Well-documented REST and GraphQL APIs connecting payment gateways, ERPs, CRMs, accounting software, and third-party services.",
      },
      {
        title: "Legacy System Modernization",
        description:
          "Phased migration of slow monolithic systems into maintainable, cloud-ready web applications with zero data loss.",
      },
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "REST & GraphQL",
      "Docker",
    ],
    faqs: [
      {
        question: "How long does custom software development typically take?",
        answer:
          "A focused MVP or internal tool typically ships in 4 to 8 weeks. Larger multi-module enterprise or SaaS platforms are delivered in iterative milestones over 10 to 20 weeks, with usable builds shared at every phase.",
      },
      {
        question: "Do we own the source code after project completion?",
        answer:
          "Yes. Upon final handover, you receive full ownership of the source code, database schema, deployment documentation, and configuration assets.",
      },
      {
        question: "Can you integrate custom software with our existing tools?",
        answer:
          "Yes. We regularly integrate new software with existing accounting systems, WhatsApp/email notifications, payment gateways, CRMs, and warehouse tools through secure APIs and webhooks.",
      },
    ],
    relatedSlugs: [
      { slug: "erp-crm-development", label: "ERP & CRM Development" },
      { slug: "ai-automation", label: "AI & Business Automation" },
      { slug: "cloud-devops", label: "Cloud & DevOps" },
    ],
    contactServiceParam: "Software Development",
  },
  "website-development": {
    slug: "website-development",
    serviceType: "Website Development",
    eyebrow: "WEB ENGINEERING & SEO PERFORMANCE",
    metaTitle: "Website Development Company in Ahmedabad",
    metaDescription:
      "Fast, mobile-first, SEO-ready corporate websites, Next.js web applications, and e-commerce platforms engineered by Tech Defenders in Ahmedabad, Gujarat.",
    h1: "High-Performance Website Development That Converts",
    intro:
      "Your website is often the first impression buyers, partners, and search engines see. Tech Defenders builds responsive, fast-loading, technically SEO-sound websites using modern frameworks like Next.js and React.",
    overviewHeading: "Built for Speed, Search Visibility, and Mobile Users",
    overviewParagraphs: [
      "Slow templates and bloated page builders hurt both search rankings and conversion rates. We engineer clean, semantic HTML and server-rendered Next.js sites tuned for Core Web Vitals, clean canonical URLs, structured data, and crisp mobile UX.",
      "Whether you need a corporate company website in Ahmedabad, a high-conversion B2B landing system, or a custom e-commerce storefront, every build includes technical SEO fundamentals out of the box.",
    ],
    deliverablesHeading: "Website Capabilities",
    deliverables: [
      {
        title: "Corporate & Business Websites",
        description:
          "Brand-aligned multi-page websites structured for Google indexing, clear service positioning, and lead capture.",
      },
      {
        title: "Custom E-Commerce Platforms",
        description:
          "Product catalogs, secure checkout flows, payment gateway integration, order tracking, and mobile-optimized shopping.",
      },
      {
        title: "Next.js & React Web Apps",
        description:
          "Server-rendered web applications offering instant page transitions, dynamic routing, and strong SEO performance.",
      },
      {
        title: "Technical SEO & Speed Optimization",
        description:
          "Clean metadata, XML sitemaps, JSON-LD schema, WebP/AVIF media optimization, and Lighthouse performance tuning.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Structured Data",
      "Vercel / Cloud",
    ],
    faqs: [
      {
        question: "Will my new website be mobile-friendly and SEO-ready?",
        answer:
          "Yes. Every website we build is tested across mobile and desktop viewports and includes semantic headings, meta titles and descriptions, canonical URLs, XML sitemap generation, robots.txt, and valid Schema.org structured data.",
      },
      {
        question: "Can you redesign an existing slow website without losing Google rankings?",
        answer:
          "Yes. We map existing indexed URLs and configure permanent 301 redirects so search equity is preserved when launching the redesigned website.",
      },
      {
        question: "Do you provide ongoing maintenance and hosting setup?",
        answer:
          "Yes. We handle domain configuration, SSL/HTTPS setup, cloud deployment, analytics wiring, and optional ongoing maintenance.",
      },
    ],
    relatedSlugs: [
      { slug: "ui-ux-design", label: "UI/UX & Digital Design" },
      { slug: "software-development", label: "Custom Software Development" },
      { slug: "cybersecurity-services", label: "Cybersecurity Services" },
    ],
    contactServiceParam: "Website Development",
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    serviceType: "Mobile App Development",
    eyebrow: "IOS, ANDROID & CROSS-PLATFORM APPS",
    metaTitle: "Mobile App Development Company in Ahmedabad",
    metaDescription:
      "Tech Defenders develops reliable Android, iOS, and React Native cross-platform mobile applications for customer portals, field teams, and startups in Ahmedabad, India.",
    h1: "Mobile App Development for Android, iOS & Business Teams",
    intro:
      "We build responsive, secure mobile applications using React Native and modern backend APIs — helping businesses launch on both Google Play and the Apple App Store efficiently.",
    overviewHeading: "One Reliable Engineering Process Across Platforms",
    overviewParagraphs: [
      "Cross-platform development with React Native lets businesses reach Android and iOS users from a shared codebase without sacrificing smooth navigation, push notifications, or offline resilience.",
      "Our mobile engineers handle architecture, UI/UX design, API integration, authentication security, testing across real device sizes, and store submission preparation.",
    ],
    deliverablesHeading: "Mobile Engineering Scope",
    deliverables: [
      {
        title: "Cross-Platform React Native Apps",
        description:
          "Shared Android and iOS applications engineered for fast iteration, consistent UX, and lower long-term maintenance cost.",
      },
      {
        title: "Customer-Facing Mobile Portals",
        description:
          "Service booking, order management, loyalty, and support apps that keep customers connected with your brand.",
      },
      {
        title: "Enterprise & Field Operations Apps",
        description:
          "Inventory scanning, attendance, delivery tracking, and sales rep tools integrated directly with your ERP or CRM.",
      },
      {
        title: "API & Authentication Security",
        description:
          "Encrypted token storage, role-based access, and hardened API communication protecting user data on mobile networks.",
      },
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js APIs",
      "REST / GraphQL",
      "Push Notifications",
      "iOS & Android",
    ],
    faqs: [
      {
        question: "Should we build a native app or a React Native cross-platform app?",
        answer:
          "For most business, SaaS, and customer apps, React Native delivers near-native performance while reducing build and maintenance costs because Android and iOS share the same core codebase.",
      },
      {
        question: "Can the mobile app connect to our existing website or ERP backend?",
        answer:
          "Yes. We can connect directly to your existing APIs or build a secure API bridge so web, mobile, and back-office data stay synchronized.",
      },
      {
        question: "Do you help publish the app to Google Play and the App Store?",
        answer:
          "Yes. We assist with production build packaging, store listing assets, privacy compliance checks, and submission guidance.",
      },
    ],
    relatedSlugs: [
      { slug: "ui-ux-design", label: "UI/UX & Digital Design" },
      { slug: "software-development", label: "Custom Software Development" },
      { slug: "erp-crm-development", label: "ERP & CRM Development" },
    ],
    contactServiceParam: "Mobile App Development",
  },
  "ai-automation": {
    slug: "ai-automation",
    serviceType: "AI Automation & Business Process Automation",
    eyebrow: "AI INTEGRATIONS & WORKFLOW AUTOMATION",
    metaTitle: "AI Automation Company in Ahmedabad",
    metaDescription:
      "Automate repetitive business workflows, integrate AI assistants and LLM APIs, and connect your CRM, email, and WhatsApp operations with Tech Defenders in Ahmedabad.",
    h1: "Practical AI Automation That Removes Manual Bottlenecks",
    intro:
      "Tech Defenders helps businesses replace repetitive manual copy-pasting, slow ticket routing, and disconnected spreadsheets with dependable AI integrations and automated workflows.",
    overviewHeading: "Focused on Measurable Operational Savings",
    overviewParagraphs: [
      "Useful automation starts with clear business processes — not hype. We map where your team loses time on lead follow-ups, data entry, document parsing, reporting, and status updates, then automate those steps cleanly.",
      "Every AI integration is built with human-in-the-loop review options, strict API key security, logging, and fallback handling so production workflows stay reliable.",
    ],
    deliverablesHeading: "Automation Solutions",
    deliverables: [
      {
        title: "AI API & Assistant Integration",
        description:
          "Embed context-aware chat assistants, drafting helpers, and smart search into your website or internal software.",
      },
      {
        title: "Lead & Customer Workflow Automation",
        description:
          "Automated lead capture, CRM assignment, WhatsApp/email acknowledgements, and follow-up reminders.",
      },
      {
        title: "Document & Data Processing",
        description:
          "Extract structured fields from invoices, forms, and reports directly into databases or spreadsheets.",
      },
      {
        title: "Multi-App Webhook Pipelines",
        description:
          "Keep ERP, CRM, billing, inventory, and notification systems automatically synchronized in real time.",
      },
    ],
    techStack: [
      "Python",
      "Node.js",
      "LLM & AI APIs",
      "Webhooks",
      "REST APIs",
      "Scheduled Jobs",
      "PostgreSQL",
    ],
    faqs: [
      {
        question: "What business tasks are best suited for AI and workflow automation?",
        answer:
          "Lead routing, customer inquiry responses, report generation, invoice/data extraction, cross-app data syncing, and recurring operational alerts typically deliver the fastest return.",
      },
      {
        question: "Will our company data remain private when using AI integrations?",
        answer:
          "We implement strict access controls, secure server-side API calls, minimal data exposure, and clear audit logging for every automated pipeline.",
      },
      {
        question: "Can we automate workflows without replacing our existing software?",
        answer:
          "Yes. In most cases we connect your current website, email, CRM, accounting, and spreadsheet tools through APIs and webhooks.",
      },
    ],
    relatedSlugs: [
      { slug: "software-development", label: "Custom Software Development" },
      { slug: "erp-crm-development", label: "ERP & CRM Development" },
      { slug: "cloud-devops", label: "Cloud & DevOps" },
    ],
    contactServiceParam: "AI & Automation",
  },
  "erp-crm-development": {
    slug: "erp-crm-development",
    serviceType: "ERP and CRM Software Development",
    eyebrow: "BUSINESS OPERATING SYSTEMS",
    metaTitle: "ERP & CRM Software Development Company in Ahmedabad",
    metaDescription:
      "Custom ERP and CRM software development in Ahmedabad for manufacturing, trading, retail, and service businesses. Centralize sales, inventory, billing, and operations.",
    h1: "Custom ERP & CRM Systems Built Around Your Business",
    intro:
      "Stop juggling disconnected spreadsheets and rigid SaaS subscriptions. Tech Defenders builds tailored ERP and CRM platforms connecting leads, sales pipelines, inventory, billing, and team operations in one dashboard.",
    overviewHeading: "One Source of Truth for Sales, Operations & Accounts",
    overviewParagraphs: [
      "Growing manufacturers, wholesalers, and service companies need real-time visibility into inquiries, orders, stock levels, pending invoices, and team performance. We design custom ERP and CRM modules that match your exact operational rules.",
      "Role-based permissions keep sensitive pricing and financial records protected while giving every department the tools it needs on desktop and mobile browsers.",
    ],
    deliverablesHeading: "Core ERP & CRM Modules",
    deliverables: [
      {
        title: "CRM & Sales Pipeline",
        description:
          "Lead capture, follow-up tracking, quotation generation, client history, and conversion analytics.",
      },
      {
        title: "Inventory & Supply Chain",
        description:
          "Stock ledger tracking, purchase orders, supplier records, low-stock alerts, and warehouse movements.",
      },
      {
        title: "Billing, Invoicing & Payments",
        description:
          "Structured quotations, invoices, payment tracking, and clean exportable accounting summaries.",
      },
      {
        title: "Role-Based Admin Dashboards",
        description:
          "Granular staff permissions, activity logs, department views, and executive summary reports.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "Role-Based Auth",
      "Automated PDFs",
      "Cloud Hosting",
    ],
    faqs: [
      {
        question: "Why build a custom ERP/CRM instead of buying a generic subscription?",
        answer:
          "Generic tools charge per-seat fees forever and often lack industry-specific workflows. Custom ERP/CRM software adapts to your exact process and eliminates unnecessary per-user licensing overhead.",
      },
      {
        question: "Can we migrate our existing Excel or legacy database records?",
        answer:
          "Yes. We build clean import utilities with validation so your historical customer, product, and order records move into the new platform safely.",
      },
      {
        question: "Can staff access the ERP/CRM from mobile devices?",
        answer:
          "Yes. Every platform we build is responsive for mobile browsers, and we can also pair it with a dedicated React Native app for field teams.",
      },
    ],
    relatedSlugs: [
      { slug: "software-development", label: "Custom Software Development" },
      { slug: "ai-automation", label: "AI & Business Automation" },
      { slug: "mobile-app-development", label: "Mobile App Development" },
    ],
    contactServiceParam: "ERP / CRM Development",
  },
  "cybersecurity-services": {
    slug: "cybersecurity-services",
    serviceType: "Cybersecurity Services",
    eyebrow: "OFFENSIVE TESTING & APPLICATION HARDENING",
    metaTitle: "Cybersecurity Services in Ahmedabad | Penetration Testing",
    metaDescription:
      "Protect your business with penetration testing, vulnerability assessments, OWASP web application security, API security testing, and network hardening from Tech Defenders Ahmedabad.",
    h1: "Cybersecurity Services That Protect Your Digital Infrastructure",
    intro:
      "Every web platform, API, cloud account, and business network faces evolving threats. Tech Defenders performs practical vulnerability assessments, penetration testing, and security hardening to reduce real-world risk.",
    overviewHeading: "Practical Defense Built Into Code and Infrastructure",
    overviewParagraphs: [
      "Security works best when vulnerabilities are discovered and fixed before attackers find them. Our team evaluates web applications, APIs, cloud configurations, and authentication flows with clear, actionable remediation reports.",
      "Because we are also full-stack engineers, we don't just hand over generic scan PDFs — we help your developers close root-cause issues quickly and verify every fix.",
    ],
    deliverablesHeading: "Security Services",
    deliverables: [
      {
        title: "Penetration Testing",
        description:
          "Controlled security testing across web applications, APIs, and networks to uncover exploitable weaknesses.",
      },
      {
        title: "OWASP Top 10 & Web App Security",
        description:
          "Detailed review of authentication, access control, injection risks, XSS, session management, and security headers.",
      },
      {
        title: "API Security Testing",
        description:
          "Validation of REST/GraphQL endpoints for broken authorization, rate-limit gaps, and unintended data exposure.",
      },
      {
        title: "Cloud & Network Hardening",
        description:
          "IAM least-privilege review, firewall hygiene, TLS configuration, and continuous security posture recommendations.",
      },
    ],
    techStack: [
      "OWASP Top 10",
      "Web & API Testing",
      "Network Auditing",
      "IAM Review",
      "TLS / HTTPS",
      "Zero-Trust Patterns",
    ],
    faqs: [
      {
        question: "What is the difference between a vulnerability assessment and penetration testing?",
        answer:
          "A vulnerability assessment identifies and prioritizes potential weaknesses across your systems. Penetration testing goes further by safely attempting to validate whether those weaknesses can actually be exploited.",
      },
      {
        question: "Do we get actionable fix guidance after a security audit?",
        answer:
          "Yes. Every assessment includes severity-ranked findings, reproduction context, practical remediation steps for your engineering team, and re-testing guidance.",
      },
      {
        question: "How often should a business run security testing?",
        answer:
          "At minimum, before major product launches, after significant architecture changes, and on a recurring annual or semi-annual schedule for active customer-facing platforms.",
      },
    ],
    relatedSlugs: [
      { slug: "cloud-devops", label: "Cloud & DevOps" },
      { slug: "website-development", label: "Website Development" },
      { slug: "software-development", label: "Custom Software Development" },
    ],
    contactServiceParam: "Cybersecurity",
  },
  "cloud-devops": {
    slug: "cloud-devops",
    serviceType: "Cloud Infrastructure & DevOps",
    eyebrow: "SCALABLE HOSTING & DEPLOYMENT AUTOMATION",
    metaTitle: "Cloud & DevOps Services in Ahmedabad | AWS, Azure & CI/CD",
    metaDescription:
      "Reliable cloud architecture, AWS/Azure/Vercel deployments, Docker containerization, CI/CD pipelines, and uptime monitoring from Tech Defenders in Ahmedabad, India.",
    h1: "Cloud Infrastructure & DevOps Engineered for Uptime",
    intro:
      "Modern software needs dependable deployment pipelines, automated backups, clean environment isolation, and predictable cloud costs. Tech Defenders helps teams deploy and scale safely on AWS, Azure, and modern cloud platforms.",
    overviewHeading: "From Fragile Manual Deploys to Repeatable Pipelines",
    overviewParagraphs: [
      "Manual server edits and undocumented deployments cause downtime and slow down releases. We standardize environments with containerization, automated CI/CD workflows, SSL/HTTPS enforcement, and clear monitoring.",
      "Every setup prioritizes security, backup recoverability, and lean infrastructure sizing so you only pay for resources your traffic actually needs.",
    ],
    deliverablesHeading: "Cloud & DevOps Capabilities",
    deliverables: [
      {
        title: "Cloud Architecture & Migration",
        description:
          "Structured migrations to AWS, Azure, or Vercel with minimal downtime and clean DNS/SSL cutovers.",
      },
      {
        title: "CI/CD Pipeline Automation",
        description:
          "Automated build, verification, preview deployment, and production release workflows from Git.",
      },
      {
        title: "Docker & Container Deployments",
        description:
          "Consistent runtime environments across local development, staging, and production servers.",
      },
      {
        title: "Monitoring, Backups & Hardening",
        description:
          "Uptime alerts, log visibility, automated database backup routines, and least-privilege access configuration.",
      },
    ],
    techStack: [
      "AWS",
      "Azure",
      "Vercel",
      "Docker",
      "GitHub Actions",
      "Cloudflare",
      "Linux / Nginx",
    ],
    faqs: [
      {
        question: "Can you help move our existing site or app to faster cloud hosting?",
        answer:
          "Yes. We audit your current server, prepare the target environment, test staging thoroughly, and execute the DNS cutover carefully to avoid downtime.",
      },
      {
        question: "Do you configure automated SSL and redirects during deployment?",
        answer:
          "Yes. Every production deployment includes HTTPS/SSL enforcement, canonical domain redirects, and essential HTTP security headers.",
      },
      {
        question: "Can you optimize our existing cloud setup to reduce monthly costs?",
        answer:
          "Yes. We review compute sizing, caching layers, database usage, and unused resources to trim waste while keeping performance strong.",
      },
    ],
    relatedSlugs: [
      { slug: "cybersecurity-services", label: "Cybersecurity Services" },
      { slug: "software-development", label: "Custom Software Development" },
      { slug: "website-development", label: "Website Development" },
    ],
    contactServiceParam: "Cloud & DevOps",
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    serviceType: "UI/UX & Digital Product Design",
    eyebrow: "PRODUCT DESIGN & DESIGN SYSTEMS",
    metaTitle: "UI/UX Design Services in Ahmedabad",
    metaDescription:
      "Intuitive web and mobile UI/UX design, wireframes, interactive prototypes, and scalable design systems crafted by Tech Defenders in Ahmedabad, Gujarat.",
    h1: "UI/UX Design That Makes Complex Software Effortless",
    intro:
      "Great engineering deserves an interface people immediately understand. Tech Defenders designs clear user flows, responsive interfaces, interactive prototypes, and reusable component systems for web and mobile products.",
    overviewHeading: "Designed for Clarity, Conversion, and Engineering Handoff",
    overviewParagraphs: [
      "Confusion kills conversions and slows down internal teams. We map real user tasks first, then craft clean layouts with strong typographic hierarchy, accessible contrast, and responsive breakpoints for mobile and desktop.",
      "Every design system is built to translate cleanly into React, Next.js, and React Native components — keeping visual consistency high as your product grows.",
    ],
    deliverablesHeading: "Design Capabilities",
    deliverables: [
      {
        title: "UX Research & Information Architecture",
        description:
          "Clear navigation trees, user journeys, and task flows tailored to your audience and business goals.",
      },
      {
        title: "Web & Mobile Interface Design",
        description:
          "Responsive UI screens crafted for high readability, brand distinction, and frictionless interaction.",
      },
      {
        title: "Wireframes & Interactive Prototypes",
        description:
          "Clickable prototypes to validate layout decisions and stakeholder feedback before development begins.",
      },
      {
        title: "Reusable Design Systems",
        description:
          "Consistent tokens for colors, typography, spacing, buttons, forms, and cards built for scalable codebases.",
      },
    ],
    techStack: [
      "Design Systems",
      "Wireframing",
      "Prototyping",
      "Responsive Layouts",
      "Accessibility",
      "Tailwind Tokens",
    ],
    faqs: [
      {
        question: "Can you redesign the UI of an existing web or mobile application?",
        answer:
          "Yes. We audit usability friction points in your current product and create a refreshed, modern interface that improves clarity without disrupting existing user habits.",
      },
      {
        question: "Do you handle both UI/UX design and frontend development?",
        answer:
          "Yes. Our designers work directly alongside our Next.js and React Native engineers, ensuring the final shipped product matches the intended visual polish.",
      },
      {
        question: "Are mobile layouts included in UI/UX projects?",
        answer:
          "Yes. We design mobile-first and verify desktop, tablet, and phone breakpoints so every screen remains comfortable to use.",
      },
    ],
    relatedSlugs: [
      { slug: "website-development", label: "Website Development" },
      { slug: "mobile-app-development", label: "Mobile App Development" },
      { slug: "software-development", label: "Custom Software Development" },
    ],
    contactServiceParam: "UI/UX Design",
  },
};

export const ALL_SERVICE_SLUGS = Object.keys(SERVICE_PAGES);
