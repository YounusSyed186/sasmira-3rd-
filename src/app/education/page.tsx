import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { EditorialImageCycle } from "@/components/motion/EditorialImageCycle";
import { EDUCATION_CAPABILITIES } from "@/lib/content/institution";

export const metadata: Metadata = {
  title: "Education & Academic Programmes — SASMIRA",
  description:
    "Industry-connected textile technology programmes, skill development, workshops, and affiliated educational institutes of SASMIRA.",
};

const AFFILIATED_INSTITUTES = [
  {
    name: "SASMIRA's Institute of Man-Made Textiles (SIMMT)",
    focus: "Textile technology, weaving, knitting & processing education",
    url: "https://www.simmt.sasmira.org/",
  },
  {
    name: "SASMIRA's Institute of Management Studies & Research (SIMSR)",
    focus: "Management studies & industry leadership",
    url: "https://simsr.edu.in/",
  },
  {
    name: "SASMIRA's Institute of Commerce & Science (SICS)",
    focus: "Undergraduate commerce & applied science programmes",
    url: "https://sics.edu.in/",
  },
  {
    name: "SASMIRA Business School (SBS)",
    focus: "Postgraduate management & executive programmes",
    url: "https://sbs.sasmira.org/",
  },
];

const WORKSHOP_GALLERY = [
  {
    src: "/assets/sasmira/originals/education/edu-avinya.png",
    alt: "Students participating in academic showcase at SASMIRA",
  },
  {
    src: "/assets/sasmira/originals/education/HRD_5457.jpg",
    alt: "SASMIRA practical textile training workshop",
  },
  {
    src: "/assets/sasmira/originals/education/HRD_5578.jpg",
    alt: "Hands-on textile testing and machine training",
  },
  {
    src: "/assets/sasmira/originals/education/HRD_5660.jpg",
    alt: "Faculty-led laboratory instruction at SASMIRA",
  },
];

export default function EducationPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Education & Capacity Building"
          titleLines={[
            "Building Textile",
            <em key="em" className="italic font-normal">
              Talent for Tomorrow.
            </em>,
          ]}
          subtitle="Industry-connected programmes combining scientific understanding, practical pilot-plant training, and real-world exposure."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Education" }]}
          surface="charcoal"
          tornVariant="a"
        />

        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="bg-[#F4EFE2] p-2.5 editorial-print-shadow-light">
                  <EditorialImageCycle
                    images={WORKSHOP_GALLERY}
                    intervalMs={4800}
                    showProgressDots
                    className="w-full h-[320px] sm:h-[400px]"
                    imgClassName="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Academic &amp; Skill Pillars
                </span>
                <h2 className="editorial-h2 text-[var(--text-dark)]">
                  Programmes &amp;{" "}
                  <em className="italic font-normal">Training</em>
                </h2>
                <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
                  {EDUCATION_CAPABILITIES.map((cap) => (
                    <li key={cap.title} className="py-4">
                      <h3 className="font-serif text-[22px] text-[var(--text-dark)]">
                        {cap.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[var(--text-muted)]">
                        {cap.subtitle}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Affiliated Educational Portals (Legitimate External Institute Portals) */}
            <div className="pt-12 border-t border-[var(--line-dark)]">
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Affiliated Educational Institutes
              </span>
              <h2 className="editorial-h3 text-[var(--text-dark)] mt-2 mb-8">
                Dedicated <em className="italic font-normal">Campuses &amp; Portals</em>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {AFFILIATED_INSTITUTES.map((inst) => (
                  <a
                    key={inst.name}
                    href={inst.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 bg-[#F4EFE2] border border-[var(--line-dark)] hover:border-[var(--color-brass)] transition-colors flex items-start justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-serif text-[23px] text-[var(--text-dark)] group-hover:text-[var(--color-brass)] transition-colors">
                        {inst.name}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[var(--text-muted)]">
                        {inst.focus}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 shrink-0 mt-1 text-[var(--color-brass)]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/contact"
                className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
              >
                <span>Enquire About Admissions &amp; Training</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
