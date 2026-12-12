"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { RevealImage } from "@/components/motion/RevealImage";
import { EditorialImageCycle } from "@/components/motion/EditorialImageCycle";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";
import { useMotionContext } from "@/components/motion/MotionProvider";

type PrecisionDiscipline = {
  id: string;
  number: string;
  tags: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

const DISCIPLINES: PrecisionDiscipline[] = [
  {
    id: "chemical",
    number: "01",
    tags: "COMPOSITION · SAFETY · COMPLIANCE",
    title: "Chemical Testing",
    description:
      "Fibre composition analysis, dye fastness, restricted substances, and chemical compliance evaluation for domestic and export textiles.",
    image: "/assets/sasmira/enhanced/laboratory-main.webp",
    imageAlt: "SASMIRA researchers performing chemical textile compliance testing",
  },
  {
    id: "mechanical",
    number: "02",
    tags: "STRENGTH · DURABILITY · PERFORMANCE",
    title: "Mechanical Testing",
    description:
      "Tensile strength, tear resistance, abrasion, bursting strength, and dimensional stability across yarns, woven, knitted, and technical fabrics.",
    image: "/assets/sasmira/enhanced/direct-warping.webp",
    imageAlt: "SASMIRA mechanical yarn and fabric performance instrumentation",
  },
  {
    id: "analytical",
    number: "03",
    tags: "STRUCTURE · CHARACTERIZATION · MATERIALS",
    title: "Analytical & Instrumentation",
    description:
      "Thermal analysis, spectroscopy, microscopy, and polymer characterization supporting R&D and failure investigation.",
    image: "/assets/sasmira/enhanced/laboratory-secondary.webp",
    imageAlt: "SASMIRA analytical instrumentation and material characterization laboratory",
  },
  {
    id: "microbiology",
    number: "04",
    tags: "ANTIMICROBIAL · HYGIENE · BIO-SAFETY",
    title: "Microbiology & Bio-Safety",
    description:
      "Standardized antimicrobial efficacy, fungal resistance, and hygienic textile evaluation for medical and protective applications.",
    image: "/assets/sasmira/enhanced/precision-lab-creel.png",
    imageAlt: "SASMIRA technician operating circular knitting instrumentation with yarn creel",
  },
];

export function PrecisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(3);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const { reducedMotion } = useMotionContext();
  const active = DISCIPLINES[activeIndex];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DISCIPLINES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reducedMotion, inView, paused]);

  return (
    <section
      id="precision"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative paper-surface paper-ivory text-[var(--text-dark)] pt-12 lg:pt-16 lg:min-h-[96svh] flex flex-col justify-between border-t border-[var(--line-dark)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full px-[var(--layout-gutter)] flex-1 flex flex-col justify-center py-6 lg:py-10">
        {/* Top Row: Editorial Heading + Verified Accreditation Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-8 lg:mb-10">
          <div className="lg:col-span-7">
            <RevealText
              as="h2"
              className="editorial-h2 text-[var(--text-dark)]"
              lines={[
                <>
                  The science of{" "}
                  <em className="italic font-normal">precision.</em>
                </>,
              ]}
            />
          </div>
          <div className="lg:col-span-5">
            <RevealBlock delay={0.12}>
              <p className="editorial-body text-[var(--text-muted)] max-w-[48ch] lg:ml-auto">
                NABL-accredited laboratories (ISO/IEC 17025&ndash;2017) equipped with
                standardized instrumentation for reliable testing, characterization,
                and industrial compliance.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Main 2-Column Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left (~58%): Nano-Banana Enhanced Documentary Photo + Active Discipline Caption */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <ParallaxLayer distance={16} desktopOnly>
              <RevealImage>
                <figure className="bg-[#F4EFE2] p-2 editorial-print-shadow-light overflow-hidden">
                  <EditorialImageCycle
                    images={DISCIPLINES.map((d) => ({
                      src: d.image,
                      alt: d.imageAlt,
                    }))}
                    activeIndexOverride={activeIndex}
                    showProgressDots
                    className="w-full h-[260px] sm:h-[360px] lg:h-[430px]"
                    imgClassName="w-full h-full object-cover object-center"
                  />
                </figure>
              </RevealImage>
            </ParallaxLayer>

            <div className="mt-6 pt-5 border-t border-[var(--line-dark)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="editorial-eyebrow text-[var(--color-brass)]">
                  {active.number} &middot; {active.tags}
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--text-muted)] max-w-[52ch]">
                  {active.description}
                </p>
              </div>

              <Link
                href="/testing"
                className="shrink-0 inline-flex items-center gap-2 h-[44px] px-5 border border-[var(--text-dark)] text-[var(--text-dark)] hover:bg-[var(--text-dark)] hover:text-[var(--color-ivory)] text-[13px] font-semibold tracking-[0.02em] transition-colors duration-200"
              >
                <span>Testing Services</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* Right (~42%): Interactive Charcoal Testing Index Panel */}
          <div className="lg:col-span-5 paper-surface paper-charcoal text-[var(--color-ivory)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between editorial-print-shadow">
            <div role="tablist" aria-label="Testing disciplines" className="divide-y divide-[rgba(240,235,221,0.14)]">
              {DISCIPLINES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-5 px-4 transition-colors duration-200 flex items-center justify-between gap-4 border ${
                      isActive
                        ? "bg-[rgba(240,235,221,0.06)] border-[var(--color-brass)]/70"
                        : "border-transparent hover:bg-[rgba(240,235,221,0.03)]"
                    }`}
                  >
                    <div>
                      <span
                        className={`block text-[10px] tracking-[0.2em] uppercase font-semibold ${
                          isActive
                            ? "text-[var(--color-brass-light)]"
                            : "text-[var(--text-light-muted)]/75"
                        }`}
                      >
                        {item.number} &middot; {item.tags}
                      </span>
                      <span className="mt-1.5 block font-serif text-[26px] sm:text-[28px] leading-tight text-[var(--color-ivory)]">
                        {item.title}
                      </span>
                    </div>
                    {isActive && (
                      <ArrowRight
                        className="w-4 h-4 shrink-0 text-[var(--color-brass-light)]"
                        strokeWidth={1.8}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-8 pt-5 border-t border-[rgba(240,235,221,0.14)] text-[10.5px] leading-relaxed tracking-[0.16em] uppercase text-[var(--text-light-muted)]/80">
              NABL Accredited Testing Laboratory (ISO/IEC 17025&ndash;2017) &middot;
              Approved Body of the Ministry of Textiles, Govt. of India
            </p>
          </div>
        </div>
      </div>

      {/* Torn-Paper Transition: Ivory Precision -> Earth-Brown Heritage */}
      <div className="relative z-20 mt-6">
        <TornPaperDivider
          variant="d"
          foregroundColor="#52463A"
          textureUrl="/assets/sasmira/textures/paper-earth.webp"
          height={74}
        />
      </div>
    </section>
  );
}
