import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "Careers at SASMIRA — Opportunities in Textile R&D & Education",
  description:
    "Explore career opportunities and official recruitment notifications at SASMIRA, Worli, Mumbai.",
};

function labelFromPdf(url: string) {
  const filename = url.split("/").pop() ?? url;
  return filename.replace(/\.pdf$/i, "").replace(/-/g, " ");
}

export default function CareersPage() {
  const careers = getExtractedPage("careers");

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Join SASMIRA"
          titleLines={[
            "Careers in",
            <em key="em" className="italic font-normal">
              Textile Science.
            </em>,
          ]}
          subtitle="Contribute to applied textile research, accredited testing, and technical education in Mumbai."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
          surface="charcoal"
          tornVariant="a"
        />

        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-4 editorial-body text-[var(--text-muted)]">
              <span className="editorial-eyebrow text-[var(--color-brass)]">
                Opportunities
              </span>
              <h2 className="editorial-h2 text-[var(--text-dark)]">
                Be Part of Something{" "}
                <em className="italic font-normal">Meaningful</em>
              </h2>
              {splitIntoParagraphs(careers.text, 3)
                .slice(0, 6)
                .map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 bg-[#F4EFE2] border border-[var(--line-dark)] space-y-4">
                <h3 className="font-serif text-[26px] text-[var(--text-dark)]">
                  Official Recruitment Notifications (PDF)
                </h3>
                <ul className="divide-y divide-[var(--line-dark)]">
                  {careers.pdfs.map((pdf) => (
                    <li key={pdf} className="py-3.5">
                      <a
                        href={pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 text-[14px] font-medium text-[var(--text-dark)] hover:text-[var(--color-brass)] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <FileText className="w-4 h-4 text-[var(--color-brass)]" />
                          <span>{labelFromPdf(pdf)}</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
              >
                <span>Contact Administration</span>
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
