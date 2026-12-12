import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { RevealImage } from "@/components/motion/RevealImage";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "About SASMIRA — 75 Years of Textile Advancement Since 1950",
  description:
    "Founded in 1950 in Worli, Mumbai, SASMIRA is an approved body of the Ministry of Textiles, Government of India, advancing textile R&D, NABL testing, and education.",
};

export default function AboutPage() {
  const about = getExtractedPage("about-us");
  const anniversary = getExtractedPage("anniversary");
  const awards = getExtractedPage("awards");
  const membership = getExtractedPage("membership");

  const aboutParas = splitIntoParagraphs(about.text, 3).slice(0, 6);
  const anniversaryParas = splitIntoParagraphs(anniversary.text, 3).slice(0, 5);
  const awardsParas = splitIntoParagraphs(awards.text, 2).slice(0, 5);
  const membershipParas = splitIntoParagraphs(membership.text, 3).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="About SASMIRA · Est. 1950"
          titleLines={[
            "Pioneering Textile",
            <em key="em" className="italic font-normal">
              Research Since 1950.
            </em>,
          ]}
          subtitle="The Synthetic & Art Silk Mills' Research Association — an approved body of the Ministry of Textiles, Government of India."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
          surface="charcoal"
          tornVariant="a"
          asideImage={{
            src: "/assets/sasmira/enhanced/institution-building-colour.webp",
            alt: "SASMIRA Headquarters at Worli, Mumbai",
          }}
        />

        {/* Section 1: Institutional Overview */}
        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <RevealImage>
                  <figure className="bg-[#F4EFE2] p-2.5 editorial-print-shadow-light">
                    <img
                      src="/assets/sasmira/enhanced/institution-building-monochrome.webp"
                      alt="SASMIRA Worli Campus Building"
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="pt-2.5 px-1 text-[11.5px] text-[var(--text-muted)]">
                      SASMIRA Marg, Worli, Mumbai &middot; Established 1950
                    </figcaption>
                  </figure>
                </RevealImage>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--line-dark)] pt-6">
                  <div>
                    <p className="font-serif text-4xl text-[var(--text-dark)]">1950</p>
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mt-1">
                      Year Established
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl text-[var(--text-dark)]">75+</p>
                    <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mt-1">
                      Years of Service
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Institutional Mandate
                </span>
                <h2 className="editorial-h2 text-[var(--text-dark)]">
                  From Cooperative Vision to{" "}
                  <em className="italic font-normal">National Authority</em>
                </h2>
                <div className="space-y-4 text-[var(--text-muted)] editorial-body">
                  {aboutParas.map((p, i) => (
                    <RevealBlock key={i} delay={i * 0.05}>
                      <p>{p}</p>
                    </RevealBlock>
                  ))}
                </div>
                <div className="pt-4 flex flex-wrap gap-6">
                  <Link
                    href="/management"
                    className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
                  >
                    <span>Explore Leadership &amp; Council</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/research"
                    className="editorial-cta-link text-[var(--text-dark)] hover:text-[var(--color-brass)]"
                  >
                    <span>Research &amp; COE Agrotech</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 75 Years Amrit Mahotsav */}
        <section
          id="anniversary"
          className="relative paper-surface paper-earth text-[var(--color-ivory)] pt-14 lg:pt-20 pb-20 lg:pb-24"
        >
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-[250px] sm:w-[300px] aspect-square rounded-full bg-[var(--color-ivory)] p-3 editorial-print-shadow">
                  <img
                    src="/assets/sasmira/branding/anniversary-circle.png"
                    alt="SASMIRA 75 Years Amrit Mahotsav Emblem"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <span className="editorial-eyebrow text-[var(--color-brass-light)]">
                  Commemorative Milestone
                </span>
                <h2 className="editorial-h2 text-[var(--color-ivory)]">
                  75 Years{" "}
                  <em className="italic font-normal">Amrit Mahotsav</em>
                </h2>
                <div className="space-y-4 text-[var(--text-light-muted)] editorial-body">
                  {anniversaryParas.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {anniversary.pdfs.length > 0 && (
                  <div className="pt-3">
                    <a
                      href={anniversary.pdfs[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-cta-link text-[var(--color-brass-light)] hover:text-[var(--color-ivory)]"
                    >
                      <span>Download 75th Anniversary Document (PDF)</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="-mb-20 lg:-mb-24 mt-12">
            <TornPaperDivider
              variant="e"
              foregroundColor="#F0EBDD"
              textureUrl="/assets/sasmira/textures/paper-ivory.webp"
              height={68}
            />
          </div>
        </section>

        {/* Section 3: Awards & Membership */}
        <section
          id="awards"
          className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-6 space-y-5">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Recognition
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  Awards &amp;{" "}
                  <em className="italic font-normal">Accolades</em>
                </h2>
                <div className="space-y-4 text-[var(--text-muted)] editorial-body border-t border-[var(--line-dark)] pt-5">
                  {awardsParas.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div id="membership" className="lg:col-span-6 space-y-5">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Industry Association
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  SASMIRA{" "}
                  <em className="italic font-normal">Membership</em>
                </h2>
                <div className="space-y-4 text-[var(--text-muted)] editorial-body border-t border-[var(--line-dark)] pt-5">
                  {membershipParas.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {membership.pdfs.length > 0 && (
                  <div className="pt-2">
                    <a
                      href={membership.pdfs[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
                    >
                      <span>Download Membership Form (PDF)</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
