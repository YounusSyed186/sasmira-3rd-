import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { EditorialPageHero } from "@/components/institutional/EditorialPageHero";
import { RevealImage } from "@/components/motion/RevealImage";

export const metadata: Metadata = {
  title: "Events & Institutional Gallery — SASMIRA",
  description:
    "Documentary photographs from SASMIRA conferences, technical workshops, industry exhibitions, and institutional celebrations.",
};

const EVENT_GALLERY = [
  {
    src: "/assets/sasmira/originals/events/event-1.webp",
    alt: "SASMIRA institutional conference and symposium",
  },
  {
    src: "/assets/sasmira/originals/events/event-2.jpg",
    alt: "SASMIRA technical seminar and industry delegation",
  },
  {
    src: "/assets/sasmira/originals/events/event-3.webp",
    alt: "SASMIRA textile research exhibition and showcase",
  },
  {
    src: "/assets/sasmira/originals/events/event-4.jpg",
    alt: "SASMIRA academic and scientific gathering",
  },
  {
    src: "/assets/sasmira/originals/events/event-5.webp",
    alt: "SASMIRA workshop and stakeholder dialogue",
  },
  {
    src: "/assets/sasmira/originals/events/event-6.webp",
    alt: "SASMIRA institutional outreach and commemoration",
  },
];

export default function EventsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <EditorialPageHero
          eyebrow="Institutional Archive"
          titleLines={[
            "Events &",
            <em key="em" className="italic font-normal">
              Exhibitions.
            </em>,
          ]}
          subtitle="Conferences, technical workshops, agrotextile field demonstrations, and 75th-anniversary milestones."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
          surface="charcoal"
          tornVariant="a"
        />

        <section className="paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24">
          <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {EVENT_GALLERY.map((ev, idx) => (
                <RevealImage key={ev.src} delay={(idx % 3) * 0.08}>
                  <figure className="bg-[#F4EFE2] p-2.5 editorial-print-shadow-light">
                    <img
                      src={ev.src}
                      alt={ev.alt}
                      className="w-full h-[240px] object-cover"
                    />
                    <figcaption className="pt-2.5 px-1 text-[12.5px] text-[var(--text-muted)]">
                      {ev.alt}
                    </figcaption>
                  </figure>
                </RevealImage>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
