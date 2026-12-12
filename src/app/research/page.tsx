import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { RevealImage } from "@/components/motion/RevealImage";
import { getExtractedPage, splitIntoParagraphs } from "@/content/sasmira/getPageContent";

export const metadata: Metadata = {
  title: "Research & Development — SASMIRA",
  description:
    "Centre of Excellence in Agrotech, functional and technical textiles, agrotextile demonstration centre, ongoing & completed R&D projects, QCO standards, and patents.",
};

export default function ResearchPage() {
  const coe = getExtractedPage("coe");
  const textilesDev = getExtractedPage("textiles-product-development");
  const agroDev = getExtractedPage("agrotextiles-product-development");
  const demoCentre = getExtractedPage("agrotextile-demonstration-centre");
  const qco = getExtractedPage("list-of-qco-for-agrotextile-products");
  const ongoing = getExtractedPage("ongoing-projects");
  const completed = getExtractedPage("completed-projects");
  const patents = getExtractedPage("patents");

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Scientific Research & Development"
          titleLines={[
            "From Fibre Science to",
            <em key="em" className="italic font-normal">
              Future Fabrics.
            </em>,
          ]}
          subtitle="Applied research in fibres, technical textiles, agrotextiles, sustainable processing, and national QCO standard development."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Research" }]}
          surface="forest"
          tornVariant="c"
          asideImage={{
            src: "/assets/sasmira/research/forest-fabric-landscape.webp",
            alt: "Engineered woven textile specimen",
          }}
        />

        {/* COE Agrotech */}
        <section
          id="coe"
          className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Ministry of Textiles &middot; IIT-Delhi Knowledge Partner
                </span>
                <h2 className="editorial-h2 text-[var(--text-dark)]">
                  Centre of Excellence &mdash;{" "}
                  <em className="italic font-normal">Agrotech</em>
                </h2>
                <div className="space-y-4 editorial-body text-[var(--text-muted)]">
                  {splitIntoParagraphs(coe.text, 3).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <RevealImage>
                  <div className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                    <img
                      src="/assets/sasmira/originals/research/demo3.png"
                      alt="SASMIRA Climate Smart Agrotextile Demonstration Centre"
                      className="w-full h-[190px] object-cover"
                    />
                  </div>
                </RevealImage>
                <RevealImage delay={0.1}>
                  <div className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                    <img
                      src="/assets/sasmira/originals/research/demo4.png"
                      alt="Agrotextile shade-net field installation"
                      className="w-full h-[190px] object-cover"
                    />
                  </div>
                </RevealImage>
                <RevealImage delay={0.16}>
                  <div className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                    <img
                      src="/assets/sasmira/originals/research/demo5.png"
                      alt="Protected cultivation agrotextiles"
                      className="w-full h-[190px] object-cover"
                    />
                  </div>
                </RevealImage>
                <RevealImage delay={0.22}>
                  <div className="bg-[#F4EFE2] p-2 editorial-print-shadow-light">
                    <img
                      src="/assets/sasmira/originals/research/demo6.png"
                      alt="Agricultural textile field performance"
                      className="w-full h-[190px] object-cover"
                    />
                  </div>
                </RevealImage>
              </div>
            </div>
          </div>
        </section>

        {/* Product Development & Demonstration Centre */}
        <section
          id="textiles-development"
          className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-20 border-t border-[var(--line-dark)]"
        >
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Technical Textiles
              </span>
              <h2 className="editorial-h3 text-[var(--text-dark)]">
                Textiles Product{" "}
                <em className="italic font-normal">Development</em>
              </h2>
              <div className="space-y-3 editorial-body text-[var(--text-muted)]">
                {splitIntoParagraphs(textilesDev.text, 3)
                  .slice(0, 5)
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
              </div>
            </div>

            <div id="agrotextiles-development" className="lg:col-span-6 space-y-4">
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Protected Cultivation &amp; Crop Care
              </span>
              <h2 className="editorial-h3 text-[var(--text-dark)]">
                Agrotextiles &amp;{" "}
                <em className="italic font-normal">Demonstration Centre</em>
              </h2>
              <div className="space-y-3 editorial-body text-[var(--text-muted)]">
                {splitIntoParagraphs(agroDev.text, 3)
                  .slice(0, 3)
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                {splitIntoParagraphs(demoCentre.text, 3)
                  .slice(0, 2)
                  .map((p, i) => (
                    <p key={`demo-${i}`}>{p}</p>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ongoing, Completed Projects, Patents & QCO */}
        <section
          id="projects"
          className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24 border-t border-[var(--line-dark)]"
        >
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-6 space-y-4">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Active R&amp;D
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  Ongoing <em className="italic font-normal">Projects</em>
                </h2>
                <div className="space-y-3 editorial-body text-[var(--text-muted)] border-t border-[var(--line-dark)] pt-4">
                  {splitIntoParagraphs(ongoing.text, 3)
                    .slice(0, 5)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Archive
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  Completed <em className="italic font-normal">Projects</em>
                </h2>
                <div className="space-y-3 editorial-body text-[var(--text-muted)] border-t border-[var(--line-dark)] pt-4">
                  {splitIntoParagraphs(completed.text, 3)
                    .slice(0, 5)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
              </div>
            </div>

            <div
              id="patents"
              className="pt-12 border-t border-[var(--line-dark)] grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              <div className="lg:col-span-6 space-y-4">
                <span className="editorial-eyebrow text-[var(--color-brass)]">
                  Intellectual Property
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  Patents &amp;{" "}
                  <em className="italic font-normal">Innovations</em>
                </h2>
                <div className="space-y-3 editorial-body text-[var(--text-muted)]">
                  {splitIntoParagraphs(patents.text, 3).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div id="qco-agrotextiles" className="lg:col-span-6 space-y-4">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Regulatory Standards
                </span>
                <h2 className="editorial-h3 text-[var(--text-dark)]">
                  QCO for{" "}
                  <em className="italic font-normal">Agrotextile Products</em>
                </h2>
                <div className="space-y-3 editorial-body text-[var(--text-muted)]">
                  {splitIntoParagraphs(qco.text, 3)
                    .slice(0, 4)
                    .map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/publications#booklets"
                    className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
                  >
                    <span>View Agrotextile Technical Booklets</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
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
