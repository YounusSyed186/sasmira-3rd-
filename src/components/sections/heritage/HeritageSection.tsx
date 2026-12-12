"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { RevealImage } from "@/components/motion/RevealImage";
import { EditorialImageCycle } from "@/components/motion/EditorialImageCycle";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";

const HERITAGE_LEFT_PRINTS = [
  {
    src: "/assets/sasmira/originals/machinery/spinning-line.png",
    alt: "SASMIRA spinning line research equipment",
  },
  {
    src: "/assets/sasmira/originals/machinery/raschel.png",
    alt: "SASMIRA Raschel warp knitting equipment",
  },
];

const HERITAGE_RIGHT_PRINTS = [
  {
    src: "/assets/sasmira/originals/machinery/airjet.png",
    alt: "Airjet weaving machine at SASMIRA research pilot facility",
    caption: "Airjet Weaving Pilot Facility · SASMIRA",
  },
  {
    src: "/assets/sasmira/originals/machinery/interlock.png",
    alt: "Interlock circular knitting machine at SASMIRA",
    caption: "Interlock Circular Knitting · SASMIRA",
  },
  {
    src: "/assets/sasmira/enhanced/direct-warping.webp",
    alt: "Direct warping system at SASMIRA textile facility",
    caption: "Direct Warping Pilot Line · SASMIRA",
  },
];

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="relative paper-surface paper-earth text-[var(--color-ivory)] pt-14 lg:pt-20 lg:min-h-[90svh] flex flex-col justify-between overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full px-[var(--layout-gutter)] flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left: Official 75-Year Anniversary Emblem + Framed Documentary Print (~42%) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-start min-h-[340px] sm:min-h-[400px]">
            {/* Supporting Documentary Machinery Print Behind Emblem */}
            <ParallaxLayer
              distance={14}
              desktopOnly
              className="hidden sm:block absolute left-0 top-4 w-[250px] lg:w-[280px] bg-[var(--color-ivory)] p-2.5 -rotate-2 editorial-print-shadow z-0"
            >
              <EditorialImageCycle
                images={HERITAGE_LEFT_PRINTS}
                intervalMs={5400}
                className="w-full h-[165px] lg:h-[185px]"
                imgClassName="w-full h-full object-cover grayscale contrast-110"
              />
            </ParallaxLayer>

            {/* Official 75th Anniversary Emblem (Unchanged) */}
            <ParallaxLayer
              distance={16}
              desktopOnly
              className="relative z-10 sm:ml-24 lg:ml-28"
            >
              <RevealBlock yOffset={16}>
                <div className="w-[270px] sm:w-[320px] lg:w-[360px] aspect-square rounded-full bg-[var(--color-ivory)] p-3.5 editorial-print-shadow">
                  <img
                    src="/assets/sasmira/branding/anniversary-circle.png"
                    alt="SASMIRA 75 Years Amrit Mahotsav commemorative emblem"
                    className="w-full h-full object-contain rounded-full"
                    loading="lazy"
                  />
                </div>
              </RevealBlock>
            </ParallaxLayer>
          </div>

          {/* Centre: Heritage Statement (~30%) */}
          <div className="lg:col-span-3 relative z-10">
            <RevealBlock yOffset={10}>
              <div className="flex items-center gap-4 mb-5">
                <span className="editorial-eyebrow text-[var(--text-light-muted)]">
                  Our Heritage
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-12 bg-[var(--line-light)]"
                />
              </div>
            </RevealBlock>

            <RevealText
              as="h2"
              className="editorial-h2 text-[var(--color-ivory)]"
              lines={[
                "75 Years of",
                <em key="em" className="italic font-normal">
                  Textile Advancement
                </em>,
              ]}
            />

            <RevealBlock delay={0.14}>
              <p className="editorial-body text-[var(--text-light-muted)] mt-6 max-w-[40ch]">
                A legacy of industry service, scientific innovation and capacity
                building, advancing India&rsquo;s textile sector since 1950.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.24}>
              <div className="mt-7">
                <Link
                  href="/about#anniversary"
                  className="editorial-cta-link text-[var(--color-brass-light)] hover:text-[var(--color-ivory)]"
                >
                  <span>Explore Our Journey</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </Link>
              </div>
            </RevealBlock>
          </div>

          {/* Right: Framed Authentic SASMIRA Facility Print (~33%) */}
          <div className="lg:col-span-4 relative">
            <ParallaxLayer distance={22} desktopOnly>
              <RevealImage delay={0.15}>
                <figure className="bg-[var(--color-ivory)] p-3 rotate-[1.4deg] editorial-print-shadow">
                  <EditorialImageCycle
                    images={HERITAGE_RIGHT_PRINTS}
                    intervalMs={6400}
                    className="w-full h-[240px] sm:h-[280px] lg:h-[300px]"
                    imgClassName="w-full h-full object-cover grayscale contrast-110"
                  />
                  <figcaption className="pt-2 px-1 text-[11px] tracking-[0.04em] text-[var(--text-muted)]">
                    Textile Pilot Facilities &middot; SASMIRA
                  </figcaption>
                </figure>
              </RevealImage>
            </ParallaxLayer>
          </div>
        </div>
      </div>

      {/* Torn-Paper Transition: Earth-Brown Heritage -> Ivory Leadership */}
      <div className="relative z-20 mt-6">
        <TornPaperDivider
          variant="e"
          foregroundColor="#F0EBDD"
          textureUrl="/assets/sasmira/textures/paper-ivory.webp"
          height={74}
        />
      </div>
    </section>
  );
}
