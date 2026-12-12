import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { INSTITUTION_CONTACT } from "@/lib/content/institution";

export const metadata: Metadata = {
  title: "Contact SASMIRA — Worli, Mumbai",
  description:
    "Official contact details for SASMIRA (The Synthetic & Art Silk Mills' Research Association), Worli, Mumbai: Director General, R&D Wing, and general enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Get in Touch"
          titleLines={[
            "Contact",
            <em key="em" className="italic font-normal">
              SASMIRA.
            </em>,
          ]}
          subtitle="Sasmira Marg, Worli, Mumbai, Maharashtra 400030 — An Approved Body of the Ministry of Textiles, Government of India."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          surface="forest"
          tornVariant="g"
        />

        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Official Contacts */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Institutional Contacts
                </span>
                <h2 className="editorial-h2 text-[var(--text-dark)] mt-2">
                  Direct <em className="italic font-normal">Leadership &amp; Office</em>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-[#F4EFE2] border border-[var(--line-dark)] space-y-2">
                  <p className="editorial-eyebrow text-[var(--color-brass)]">
                    Director General
                  </p>
                  <h3 className="font-serif text-[24px] text-[var(--text-dark)]">
                    Dr. Ashok Kumar Tiwari
                  </h3>
                  <p className="text-[13.5px] text-[var(--text-muted)]">
                    Director General, SASMIRA
                  </p>
                  <a
                    href="mailto:ed@sasmira.org"
                    className="inline-flex items-center gap-2 pt-2 text-[14px] font-medium text-[var(--text-dark)] hover:text-[var(--color-brass)]"
                  >
                    <Mail className="w-4 h-4 text-[var(--color-brass)]" />
                    ed@sasmira.org
                  </a>
                </div>

                <div className="p-6 bg-[#F4EFE2] border border-[var(--line-dark)] space-y-2">
                  <p className="editorial-eyebrow text-[var(--color-brass)]">
                    Research &amp; Technical Wing
                  </p>
                  <h3 className="font-serif text-[24px] text-[var(--text-dark)]">
                    Shri Ravi Prakash Singh
                  </h3>
                  <p className="text-[13.5px] text-[var(--text-muted)]">
                    Deputy Director, SASMIRA
                  </p>
                  <div className="pt-2 space-y-1.5 text-[14px]">
                    <a
                      href="mailto:Head-RnD@sasmira.org"
                      className="flex items-center gap-2 font-medium text-[var(--text-dark)] hover:text-[var(--color-brass)]"
                    >
                      <Mail className="w-4 h-4 text-[var(--color-brass)]" />
                      Head-RnD@sasmira.org
                    </a>
                    <a
                      href="tel:02269776018"
                      className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--color-brass)]"
                    >
                      <Phone className="w-4 h-4 text-[var(--color-brass)]" />
                      022-69776018
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Headquarters Address Card */}
            <div className="lg:col-span-5">
              <div className="paper-surface paper-charcoal text-[var(--color-ivory)] p-8 lg:p-10 editorial-print-shadow space-y-6">
                <span className="editorial-eyebrow text-[var(--color-brass-light)]">
                  Headquarters
                </span>
                <h3 className="font-serif text-[30px] leading-tight">
                  {INSTITUTION_CONTACT.fullName}
                </h3>
                <p className="text-[13px] text-[var(--text-light-muted)]">
                  {INSTITUTION_CONTACT.tagline}
                </p>

                <div className="pt-4 border-t border-[rgba(240,235,221,0.16)] space-y-4 text-[14.5px]">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 shrink-0 mt-1 text-[var(--color-brass-light)]" />
                    <span>{INSTITUTION_CONTACT.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 shrink-0 text-[var(--color-brass-light)]" />
                    <a
                      href="tel:+912269776000"
                      className="hover:text-[var(--color-brass-light)]"
                    >
                      {INSTITUTION_CONTACT.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-4 h-4 shrink-0 text-[var(--color-brass-light)]" />
                    <a
                      href={`mailto:${INSTITUTION_CONTACT.email}`}
                      className="hover:text-[var(--color-brass-light)]"
                    >
                      {INSTITUTION_CONTACT.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
