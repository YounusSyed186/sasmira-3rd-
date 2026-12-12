import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { PrecisionSection } from "@/components/sections/precision/PrecisionSection";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "Testing, Laboratories & Consultancy — SASMIRA",
  description:
    "NABL-accredited (ISO/IEC 17025-2017) Chemical, Mechanical, Analytical, and Microbiology textile testing, proficiency testing, BIS empanelment, and instrumentation.",
};

export default function TestingPage() {
  const overview = getExtractedPage("testing-services");
  const chemical = getExtractedPage("chemical-testing-services");
  const mechanical = getExtractedPage("mechanical-testing-services");
  const analytical = getExtractedPage("analytical-testing-services");
  const micro = getExtractedPage("mts");
  const proficiency = getExtractedPage("proficiency-testing");
  const bis = getExtractedPage("products-under-bis-empanelment");
  const consultancy = getExtractedPage("technical-consultancy-services");
  const instruments = getExtractedPage("list-of-instruments");

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="NABL Accredited · ISO/IEC 17025–2017"
          titleLines={[
            "Testing &",
            <em key="em" className="italic font-normal">
              Quality Assurance.
            </em>,
          ]}
          subtitle="Comprehensive Mechanical, Chemical, Analytical, and Biological textile evaluation supporting global compliance and industrial quality."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Testing" }]}
          surface="charcoal"
          tornVariant="c"
          asideImage={{
            src: "/assets/sasmira/enhanced/laboratory-main.webp",
            alt: "SASMIRA Laboratory Researchers",
          }}
        />

        {/* Interactive 4-Discipline Precision Section */}
        <PrecisionSection />

        {/* Detailed Testing Scopes & Accreditations */}
        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] space-y-16">
            {/* Overview & Certificates */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-4">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Accreditation &amp; Scope
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  NABL &amp; BIS{" "}
                  <em className="italic font-normal">Certificates</em>
                </h2>
                <div className="space-y-3 editorial-body text-[var(--text-muted)]">
                  {splitIntoParagraphs(overview.text, 3).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <figure className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                  <img
                    src="/assets/sasmira/originals/laboratories/nabl-certificate.jpg"
                    alt="NABL Accreditation Certificate"
                    className="w-full h-56 object-contain bg-white"
                  />
                  <figcaption className="pt-2 text-[11px] text-center text-[var(--text-muted)]">
                    NABL Certificate
                  </figcaption>
                </figure>
                <figure className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                  <img
                    src="/assets/sasmira/originals/laboratories/nabl-certificate-pc.jpg"
                    alt="NABL Scope Certificate"
                    className="w-full h-56 object-contain bg-white"
                  />
                  <figcaption className="pt-2 text-[11px] text-center text-[var(--text-muted)]">
                    NABL Scope (PC)
                  </figcaption>
                </figure>
                <figure className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                  <img
                    src="/assets/sasmira/originals/laboratories/iac-certificate.jpg"
                    alt="IAC Accreditation Certificate"
                    className="w-full h-56 object-contain bg-white"
                  />
                  <figcaption className="pt-2 text-[11px] text-center text-[var(--text-muted)]">
                    IAC Certificate
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* 4 Disciplines Detailed */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-[var(--line-dark)]">
              <div id="chemical" className="space-y-3">
                <span className="editorial-eyebrow text-[var(--color-brass)]">01</span>
                <h3 className="font-serif text-[32px] text-[var(--text-dark)]">
                  Chemical Testing Services
                </h3>
                <div className="space-y-3 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {splitIntoParagraphs(chemical.text, 3)
                    .slice(0, 4)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>

              <div id="mechanical" className="space-y-3">
                <span className="editorial-eyebrow text-[var(--color-brass)]">02</span>
                <h3 className="font-serif text-[32px] text-[var(--text-dark)]">
                  Mechanical Testing Services
                </h3>
                <div className="space-y-3 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {splitIntoParagraphs(mechanical.text, 3)
                    .slice(0, 4)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>

              <div id="analytical" className="space-y-3">
                <span className="editorial-eyebrow text-[var(--color-brass)]">03</span>
                <h3 className="font-serif text-[32px] text-[var(--text-dark)]">
                  Analytical Testing Services
                </h3>
                <div className="space-y-3 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {splitIntoParagraphs(analytical.text, 3)
                    .slice(0, 4)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>

              <div id="microbiology" className="space-y-3">
                <span className="editorial-eyebrow text-[var(--color-brass)]">04</span>
                <h3 className="font-serif text-[32px] text-[var(--text-dark)]">
                  Microbiology Testing Services
                </h3>
                <div className="space-y-3 text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {splitIntoParagraphs(micro.text, 3)
                    .slice(0, 4)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>
            </div>

            {/* Proficiency Testing, BIS Empanelment, Consultancy, Instruments */}
            <div
              id="instruments"
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-[var(--line-dark)]"
            >
              <div id="proficiency-testing" className="space-y-3">
                <h3 className="font-serif text-[28px] text-[var(--text-dark)]">
                  Proficiency Testing Program
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {proficiency.text}
                </p>
              </div>

              <div id="bis-empanelment" className="space-y-3">
                <h3 className="font-serif text-[28px] text-[var(--text-dark)]">
                  Products under BIS Empanelment
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {bis.text}
                </p>
              </div>

              <div id="consultancy" className="space-y-3">
                <h3 className="font-serif text-[28px] text-[var(--text-dark)]">
                  Technical Consultancy Services
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {consultancy.text}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-[28px] text-[var(--text-dark)]">
                  List of Instruments
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)]">
                  {instruments.text}
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-[var(--line-dark)] flex flex-wrap items-center justify-between gap-4">
              <p className="text-[15px] text-[var(--text-muted)]">
                Need sample testing, proficiency registration, or industrial consultancy?
              </p>
              <Link
                href="/contact"
                className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
              >
                <span>Contact Testing Wing</span>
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
