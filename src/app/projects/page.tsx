import type { Metadata } from "next";
import Link from "next/link";
import { CLIENT_REFERENCES, TECH_STACK, COMPANY_CONTACT } from "@/data";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Projects & Technology Stack",
  description:
    "Explore verified client engagements and the modern technology stack used by Tech Defenders across software, web, mobile, AI automation, cloud DevOps, and cybersecurity.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Technology Stack | Tech Defenders",
    description:
      "Verified client engagements and battle-tested engineering frameworks delivered by Tech Defenders in Ahmedabad.",
    url: "https://www.techdefenderss.com/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <div className="pt-28 pb-24 min-h-screen relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-hero-grid bg-[48px_48px] opacity-15 mask-hero" />
        <div className="absolute inset-0 bg-scanlines opacity-10" />
      </div>

      <div className="container w-[min(1240px,92%)] mx-auto relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono text-[11px] text-ink-muted mb-8"
        >
          <Link href="/" className="hover:text-cyan transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-cyan">Projects</span>
        </nav>

        <header className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-cyan/30 bg-black/60 backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-cyan uppercase">
              VERIFIED ENGAGEMENTS &amp; STACK
            </span>
          </div>
          <h1 className="text-[clamp(30px,4.5vw,56px)] font-bold tracking-tight text-ink leading-[1.06] mb-4">
            Client Projects &amp; Engineering Stack
          </h1>
          <p className="text-base text-ink-dim leading-relaxed">
            A concise look at organizations Tech Defenders has supported with
            architecture, digital modernization, web engineering, and security
            assessments — along with the modern technologies we build on.
          </p>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            Client Engagements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_REFERENCES.map((client) => (
              <article
                key={client.name}
                className="p-7 border border-white/10 hover:border-cyan/50 bg-black/60 backdrop-blur-xl cyber-corner rounded-sm transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] tracking-widest text-cyan uppercase">
                    VERIFIED
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ink mb-2">
                  {client.name}
                </h3>
                <p className="text-sm text-ink-dim mb-4">{client.tagline}</p>
                <div className="pt-4 border-t border-white/10 font-mono text-xs text-ink-muted">
                  Scope: <span className="text-ink">{client.scope}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-6">
            Technology Stack
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="p-6 border border-white/10 bg-black/60 backdrop-blur-xl rounded-sm"
              >
                <h3 className="font-mono text-xs tracking-[0.18em] text-cyan uppercase mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs text-ink bg-white/5 border border-white/10 px-2.5 py-1 rounded-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="p-8 md:p-12 border border-cyan/40 bg-black/70 backdrop-blur-xl cyber-corner text-center rounded-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3">
            Have a project you want to build with Tech Defenders?
          </h2>
          <p className="text-sm text-ink-dim max-w-xl mx-auto mb-6">
            Tell us about your goals and our Ahmedabad engineering team will
            prepare a practical technical roadmap and estimate.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-7 py-3 bg-cyan hover:bg-cyan/90 text-[#030508] font-mono text-xs font-bold tracking-wider transition-all inline-block rounded-sm"
            >
              [ START A PROJECT ]
            </Link>
            <a
              href={COMPANY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-semibold tracking-wider transition-colors inline-block rounded-sm"
            >
              WHATSAPP DISPATCH ↗
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
