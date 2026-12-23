import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ServicePageData } from "@/data/service-pages";
import { COMPANY_CONTACT } from "@/data";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
} from "@/lib/schema";

interface Props {
  data: ServicePageData;
}

export default function ServiceLandingPage({ data }: Props) {
  const path = `/${data.slug}`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: data.serviceType, path },
  ]);

  const serviceSchema = getServiceSchema({
    name: data.serviceType,
    serviceType: data.serviceType,
    description: data.metaDescription,
    path,
  });

  const faqSchema = getFaqSchema(data.faqs);

  return (
    <div className="pt-28 pb-24 min-h-screen relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-hero-grid bg-[48px_48px] opacity-15 mask-hero" />
        <div className="absolute inset-0 bg-scanlines opacity-10" />
      </div>

      <div className="container w-[min(1240px,92%)] mx-auto relative z-10">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted mb-8"
        >
          <Link href="/" className="hover:text-cyan transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-cyan transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-cyan">{data.serviceType}</span>
        </nav>

        {/* Hero Header */}
        <header className="max-w-4xl mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-cyan/30 bg-black/60 backdrop-blur-md mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-cyan uppercase">
                {data.eyebrow}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-[clamp(30px,4.6vw,58px)] font-bold tracking-tight text-ink leading-[1.06] mb-5">
              {data.h1}
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-base md:text-lg text-ink-dim leading-relaxed max-w-3xl mb-8">
              {data.intro}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={`/contact?service=${encodeURIComponent(data.contactServiceParam)}`}
                className="px-6 py-3 bg-cyan hover:bg-cyan/90 text-[#030508] font-mono text-xs font-bold tracking-wider transition-all inline-flex items-center gap-2 rounded-sm"
              >
                <span>[ REQUEST A QUOTE ]</span>
                <span>→</span>
              </Link>
              <a
                href={COMPANY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-emerald-500/50 hover:border-emerald-400 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-semibold tracking-wider transition-colors inline-flex items-center gap-2 rounded-sm"
              >
                <span>WHATSAPP CONSULTATION</span>
                <span>↗</span>
              </a>
            </div>
          </Reveal>
        </header>

        {/* Overview Section */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 mb-14">
          <div className="p-7 md:p-9 border border-white/10 bg-black/60 backdrop-blur-xl cyber-corner rounded-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-ink mb-4">
              {data.overviewHeading}
            </h2>
            <div className="space-y-4 text-sm md:text-base text-ink-dim leading-relaxed">
              {data.overviewParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="p-7 md:p-9 border border-cyan/30 bg-black/60 backdrop-blur-xl cyber-corner rounded-sm flex flex-col justify-between">
            <div>
              <h2 className="font-mono text-xs tracking-[0.2em] text-cyan uppercase mb-4">
                // Core Stack & Tools
              </h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {data.techStack.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs text-ink bg-white/5 border border-white/10 px-3 py-1.5 rounded-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 text-xs font-mono text-ink-dim space-y-2">
              <div className="text-cyan font-semibold">
                SERVING AHMEDABAD, GUJARAT &amp; INDIA
              </div>
              <p>
                Office: 1/9 Bhaktinagar Society, Bapunagar, Ahmedabad 380024
              </p>
              <a
                href={`tel:+917600426578`}
                className="text-ink hover:text-cyan block transition-colors"
              >
                Phone: {COMPANY_CONTACT.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Deliverables Grid */}
        <section className="mb-16">
          <div className="mb-8">
            <span className="font-mono text-xs text-cyan tracking-[0.2em] uppercase block mb-2">
              // CAPABILITIES
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-ink">
              {data.deliverablesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 md:p-7 border border-white/10 hover:border-cyan/40 bg-black/60 backdrop-blur-xl cyber-corner rounded-sm transition-colors"
              >
                <span className="font-mono text-xs text-cyan block mb-2">
                  [{String(idx + 1).padStart(2, "0")}]
                </span>
                <h3 className="text-lg md:text-xl font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <div className="mb-8">
            <span className="font-mono text-xs text-cyan tracking-[0.2em] uppercase block mb-2">
              // COMMON QUESTIONS
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-ink">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {data.faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 border border-white/10 bg-black/60 backdrop-blur-xl rounded-sm"
              >
                <h3 className="text-base md:text-lg font-bold text-ink mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-ink-dim leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Services Internal Linking */}
        <section className="mb-16">
          <div className="p-6 md:p-8 border border-white/10 bg-black/50 backdrop-blur-xl rounded-sm">
            <h2 className="font-mono text-xs tracking-[0.2em] text-cyan uppercase mb-4">
              // Related Tech Defenders Services
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.relatedSlugs.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="px-4 py-2 border border-white/15 hover:border-cyan/60 text-xs font-mono text-ink hover:text-cyan transition-colors rounded-sm"
                >
                  {rel.label} →
                </Link>
              ))}
              <Link
                href="/projects"
                className="px-4 py-2 border border-white/15 hover:border-cyan/60 text-xs font-mono text-ink hover:text-cyan transition-colors rounded-sm"
              >
                Client Projects →
              </Link>
              <Link
                href="/services"
                className="px-4 py-2 border border-cyan/30 hover:border-cyan text-xs font-mono text-cyan transition-colors rounded-sm"
              >
                All Services →
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="p-8 md:p-12 border border-cyan/40 bg-black/70 backdrop-blur-xl cyber-corner text-center rounded-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3">
            Ready to start your {data.serviceType.toLowerCase()} project?
          </h2>
          <p className="text-sm text-ink-dim max-w-2xl mx-auto mb-6">
            Share your requirements with Tech Defenders in Ahmedabad for a clear
            scope, timeline, and engineering estimate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/contact?service=${encodeURIComponent(data.contactServiceParam)}`}
              className="px-7 py-3 bg-cyan hover:bg-cyan/90 text-[#030508] font-mono text-xs font-bold tracking-wider transition-all inline-block rounded-sm"
            >
              [ GET A PROJECT ESTIMATE ]
            </Link>
            <Link
              href="/about"
              className="px-7 py-3 border border-white/20 hover:border-cyan text-ink hover:text-cyan font-mono text-xs tracking-wider transition-colors inline-block rounded-sm"
            >
              ABOUT TECH DEFENDERS
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
