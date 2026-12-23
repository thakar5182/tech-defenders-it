import type { Metadata } from "next";
import { INSIGHTS } from "@/data";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { getArticleSchema, getBreadcrumbSchema } from "@/lib/schema";

interface ArticleBody {
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
  relatedService: { slug: string; label: string };
}

const ARTICLE_CONTENT: Record<string, ArticleBody> = {
  "modern-enterprise-software-architecture": {
    sections: [
      {
        heading: "1. Decoupling Monoliths Into Clear Service Boundaries",
        paragraphs: [
          "Growing businesses often start with a single tightly coupled application. Over time, small changes in billing or reporting begin breaking unrelated modules. Modularizing domains around clean APIs lets engineering teams ship faster with lower regression risk.",
          "Pairing server-rendered Next.js frontends with typed Node.js or Python backend services keeps page loads fast while supporting horizontal scaling as concurrent users grow.",
        ],
      },
      {
        heading: "2. Reliability, Observability & Security by Default",
        paragraphs: [
          "Production systems need structured logging, health checks, automated database backups, and role-based access control from day one — not patched in after an outage or incident.",
          "Input validation, parameterized queries, and least-privilege credentials protect core business data without slowing down developer velocity.",
        ],
      },
      {
        heading: "3. Planning a Practical Modernization Roadmap",
        paragraphs: [
          "You do not need a risky full rewrite to modernize legacy software. Start by isolating the highest-friction workflow — such as reporting, quoting, or customer self-service — and migrating incrementally with verified data integrity at every milestone.",
        ],
      },
    ],
    takeaway:
      "Clear module boundaries, typed APIs, automated backups, and built-in security turn custom software into a durable business asset.",
    relatedService: {
      slug: "software-development",
      label: "Custom Software Development",
    },
  },
  "intelligent-business-automation": {
    sections: [
      {
        heading: "1. Finding High-ROI Automation Opportunities",
        paragraphs: [
          "The best automation projects target repetitive, rules-based work that teams perform every single day: lead assignment, WhatsApp or email follow-ups, quotation drafting, invoice extraction, and syncing data between CRM and accounting tools.",
          "Start by timing how many hours per week staff spend copying information across tabs. Those bottlenecks almost always deliver the fastest return.",
        ],
      },
      {
        heading: "2. Combining Deterministic Workflows With AI APIs",
        paragraphs: [
          "Reliable business automation uses deterministic webhooks and database triggers for critical state changes, reserving AI models for unstructured tasks like summarizing inquiries, classifying support tickets, or extracting fields from PDFs.",
          "Adding human review checkpoints for customer-facing or financial actions keeps accuracy high and prevents costly mistakes.",
        ],
      },
      {
        heading: "3. Securing Keys, Logs & Client Data",
        paragraphs: [
          "All AI and third-party API calls should run server-side with scoped credentials, retry logic, and audit logs so your operations team can inspect failures and monitor usage cleanly.",
        ],
      },
    ],
    takeaway:
      "Pair dependable webhook pipelines with targeted AI steps and clear human review to remove operational bottlenecks safely.",
    relatedService: {
      slug: "ai-automation",
      label: "AI & Business Automation",
    },
  },
  "zero-trust-cloud-infrastructure": {
    sections: [
      {
        heading: "1. Moving Beyond Implicit Network Trust",
        paragraphs: [
          "Traditional perimeter security assumed everything inside the office network or VPC could be trusted. Modern cloud environments span SaaS tools, remote employees, APIs, and mobile apps — making strict identity verification essential on every request.",
          "Enforcing multi-factor authentication, short-lived tokens, and least-privilege IAM roles drastically shrinks the blast radius if a single credential is compromised.",
        ],
      },
      {
        heading: "2. Hardening AWS, Azure & Production Web Apps",
        paragraphs: [
          "Strong cloud hygiene combines TLS/HTTPS enforcement, strict security headers, isolated production secrets, automated dependency updates, and periodic vulnerability testing against OWASP Top 10 risks.",
          "Continuous monitoring of access logs and unexpected traffic spikes helps teams respond quickly before minor misconfigurations turn into incidents.",
        ],
      },
      {
        heading: "3. Verifying Resilience Through Regular Audits",
        paragraphs: [
          "Architecture diagrams rarely match live cloud settings after months of rapid shipping. Scheduled IAM reviews, backup restore drills, and penetration tests keep your security posture aligned with production reality.",
        ],
      },
    ],
    takeaway:
      "Least-privilege identity, encrypted traffic, isolated secrets, and regular security testing form the backbone of resilient cloud infrastructure.",
    relatedService: {
      slug: "cybersecurity-services",
      label: "Cybersecurity Services",
    },
  },
};

export function generateStaticParams() {
  return INSIGHTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = INSIGHTS.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.desc,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.desc,
      url: `https://www.techdefenderss.com/blog/${post.slug}`,
      publishedTime: new Date(post.date).toISOString(),
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.desc,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = INSIGHTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const body = ARTICLE_CONTENT[post.slug];

  const articleSchema = getArticleSchema({
    headline: post.title,
    description: post.desc,
    slug: post.slug,
    datePublished: post.date,
    authorName: post.author,
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <div className="pt-28 pb-24 min-h-screen relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-hero-grid bg-[48px_48px] opacity-15 mask-hero" />
        <div className="absolute inset-0 bg-scanlines opacity-10" />
      </div>

      <div className="container w-[min(880px,92%)] mx-auto relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted mb-6"
        >
          <Link href="/" className="hover:text-cyan transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-cyan transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-cyan truncate max-w-[260px]">{post.tag}</span>
        </nav>

        <Reveal delay={0.05}>
          <article className="p-8 md:p-12 border border-white/10 bg-black/70 backdrop-blur-xl cyber-corner mb-12 rounded-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <span className="font-mono text-xs text-cyan tracking-[0.2em] uppercase font-bold">
                // {post.tag}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {post.read} READ
              </span>
            </div>

            <h1 className="text-[clamp(26px,4vw,44px)] font-bold tracking-tight text-ink leading-[1.12] mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 pb-6 border-b border-white/10 mb-8 font-mono text-xs text-ink-dim">
              <div className="w-10 h-10 border border-cyan/40 bg-cyan/10 flex items-center justify-center text-cyan font-bold">
                TD
              </div>
              <div>
                <div className="font-bold text-ink">{post.author}</div>
                <div className="text-[11px] text-ink-muted">
                  {post.date} • Published by Tech Defenders
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 text-sm md:text-base text-ink-dim leading-relaxed">
              <p className="text-base md:text-lg text-ink font-medium leading-relaxed">
                {post.desc}
              </p>

              {body.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-ink mt-4">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </section>
              ))}

              <div className="p-4 border-l-2 border-cyan bg-cyan/5 font-mono text-xs text-ink-dim my-2">
                <span className="text-cyan font-bold mr-2">CORE TAKEAWAY:</span>
                {body.takeaway}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-ink-muted">RELATED SERVICE:</span>
                <Link
                  href={`/${body.relatedService.slug}`}
                  className="text-cyan hover:underline"
                >
                  {body.relatedService.label} →
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="p-8 border border-cyan/40 bg-black/60 backdrop-blur-xl cyber-corner text-center rounded-sm">
            <h2 className="text-xl md:text-2xl font-bold text-ink mb-2">
              Need help implementing this in your business?
            </h2>
            <p className="text-xs md:text-sm text-ink-dim max-w-lg mx-auto mb-6">
              Connect with Tech Defenders in Ahmedabad to discuss your software
              architecture, automation pipeline, or security posture.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-6 py-2.5 bg-cyan hover:bg-cyan/90 text-[#030508] font-mono text-xs font-bold tracking-wider transition-all inline-block rounded-sm"
              >
                [ START A PROJECT ]
              </Link>
              <Link
                href="/blog"
                className="px-6 py-2.5 border border-white/20 hover:border-cyan text-ink hover:text-cyan font-mono text-xs tracking-wider transition-colors inline-block rounded-sm"
              >
                ALL ARTICLES
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
