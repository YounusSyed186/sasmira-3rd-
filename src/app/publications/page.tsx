import type { Metadata } from "next";
import { ExternalLink, FileText } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "Publications, MMTI Journal & Annual Reports — SASMIRA",
  description:
    "Man-Made Textiles in India (MMTI — 69th year of publication), SASMIRA Annual Reports, and Agrotextile technical booklets.",
};

const ANNUAL_REPORT_LABELS: Record<string, string> = {
  "2024-25": "SASMIRA Annual Report 2024–25",
  "2023-24": "SASMIRA Annual Report 2023–24",
  "2022-23": "SASMIRA Annual Report 2022–23",
  "2021-22": "SASMIRA Annual Report 2021–22",
};

function labelFromPdf(url: string) {
  const filename = url.split("/").pop() ?? url;
  return filename.replace(/\.pdf$/i, "").replace(/-/g, " ");
}

export default function PublicationsPage() {
  const mmti = getExtractedPage("mmti");
  const annual = getExtractedPage("annual-report");
  const booklets = getExtractedPage("agrotextile-booklets");

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Publications & Official Library"
          titleLines={[
            "Scientific Journals,",
            <em key="em" className="italic font-normal">
              Reports &amp; Booklets.
            </em>,
          ]}
          subtitle="Sixty-nine years of scientific publishing alongside official institutional annual reports and agrotextile technical guides."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Publications" }]}
          surface="charcoal"
          tornVariant="a"
        />

        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] space-y-16">
            {/* MMTI Journal */}
            <div id="mmti" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-4">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  69th Year of Publication
                </span>
                <h2 className="editorial-h2 text-[var(--text-dark)]">
                  Man-Made Textiles in{" "}
                  <em className="italic font-normal">India (MMTI)</em>
                </h2>
                <div className="space-y-3 editorial-body text-[var(--text-muted)]">
                  {splitIntoParagraphs(mmti.text, 3)
                    .slice(0, 5)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="p-6 bg-[#F4EFE2] border border-[var(--line-dark)] space-y-4">
                  <h3 className="font-serif text-[24px] text-[var(--text-dark)]">
                    MMTI Author &amp; Subscription Forms (Official PDFs)
                  </h3>
                  <ul className="divide-y divide-[var(--line-dark)]">
                    {mmti.pdfs.map((pdf) => (
                      <li key={pdf} className="py-3">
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
              </div>
            </div>

            {/* Annual Reports */}
            <div
              id="annual-reports"
              className="pt-12 border-t border-[var(--line-dark)]"
            >
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Institutional Transparency
              </span>
              <h2 className="editorial-h3 text-[var(--text-dark)] mt-2 mb-6">
                Annual <em className="italic font-normal">Reports</em>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {annual.pdfs
                  .slice()
                  .reverse()
                  .map((pdf) => {
                    const yr =
                      Object.keys(ANNUAL_REPORT_LABELS).find((k) =>
                        pdf.includes(k)
                      ) ?? "";
                    const label = yr
                      ? ANNUAL_REPORT_LABELS[yr]
                      : labelFromPdf(pdf);
                    return (
                      <a
                        key={pdf}
                        href={pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group p-5 bg-[#F4EFE2] border border-[var(--line-dark)] hover:border-[var(--color-brass)] transition-colors flex flex-col justify-between gap-4"
                      >
                        <FileText className="w-5 h-5 text-[var(--color-brass)]" />
                        <div>
                          <p className="font-serif text-[21px] text-[var(--text-dark)] group-hover:text-[var(--color-brass)] transition-colors">
                            {label}
                          </p>
                          <span className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                            Official PDF <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                      </a>
                    );
                  })}
              </div>
            </div>

            {/* Agrotextile Booklets */}
            <div
              id="booklets"
              className="pt-12 border-t border-[var(--line-dark)]"
            >
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Technical Guides
              </span>
              <h2 className="editorial-h3 text-[var(--text-dark)] mt-2 mb-6">
                Agrotextile <em className="italic font-normal">Booklets</em>
              </h2>
              <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
                {booklets.pdfs.map((pdf) => (
                  <li key={pdf} className="py-4">
                    <a
                      href={pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 group"
                    >
                      <span className="font-serif text-[22px] text-[var(--text-dark)] group-hover:text-[var(--color-brass)] transition-colors">
                        {labelFromPdf(pdf)}
                      </span>
                      <span className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[var(--color-brass)] shrink-0">
                        Download PDF <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
