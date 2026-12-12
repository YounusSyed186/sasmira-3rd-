import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — SASMIRA",
  description:
    "Answers to common questions about SASMIRA's NABL-accredited testing services, research collaborations, membership, and educational programmes.",
};

export default function FaqPage() {
  const faq = getExtractedPage("faq");
  const blocks = splitIntoParagraphs(faq.text, 2);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Information & Guidance"
          titleLines={[
            "Frequently Asked",
            <em key="em" className="italic font-normal">
              Questions.
            </em>,
          ]}
          subtitle="Verified institutional guidance on testing, research, membership, and academic enquiries."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
          surface="charcoal"
          tornVariant="a"
        />

        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1100px] px-[var(--layout-gutter)] space-y-6">
            <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
              {blocks.map((block, idx) => (
                <div key={idx} className="py-6">
                  <p className="editorial-body text-[var(--text-muted)]">
                    {block}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Link
                href="/contact"
                className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
              >
                <span>Still have a question? Contact SASMIRA</span>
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
