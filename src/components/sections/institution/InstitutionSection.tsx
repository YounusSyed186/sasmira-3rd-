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

const INSTITUTION_IMAGES = [
  {
    src: "/assets/sasmira/enhanced/institution-building-monochrome.webp",
    alt: "SASMIRA institutional campus building at Worli, Mumbai — monochrome editorial print",
  },
  {
    src: "/assets/sasmira/enhanced/institution-building-colour.webp",
    alt: "SASMIRA institutional campus building at Worli, Mumbai — colour view",
  },
  {
    src: "/assets/sasmira/originals/architecture/sasmira-campus-2.jpg",
    alt: "SASMIRA Worli campus architectural perspective",
  },
];

export function InstitutionSection() {
  return (
    <section
      id="institution"
      className="relative paper-surface paper-ivory text-[var(--text-dark)] pt-12 lg:pt-16 lg:min-h-[92svh] flex flex-col justify-between overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full px-[var(--layout-gutter)] flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 w-full">
          {/* Left: Architectural Collage with Muted Sage Circle (~50%) */}
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] flex items-end">
            {/* Muted Sage Paper Circle */}
            <ParallaxLayer
              distance={14}
              desktopOnly
              className="absolute left-[2%] sm:left-[4%] top-[4%] w-[210px] sm:w-[270px] lg:w-[310px] aspect-square z-0 pointer-events-none"
            >
              <img
                src="/assets/sasmira/paper/sage-circle.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain opacity-90"
              />
            </ParallaxLayer>

            {/* Official SASMIRA Campus Building in Warm Monochrome */}
            <ParallaxLayer
              distance={22}
              desktopOnly
              className="relative z-10 w-full"
            >
              <RevealImage>
                <figure className="relative overflow-hidden editorial-print-shadow-light bg-[#E6DEC9]">
                  <EditorialImageCycle
                    images={INSTITUTION_IMAGES}
                    intervalMs={6000}
                    showProgressDots
                    className="w-full aspect-[3/2]"
                    imgClassName="w-full h-full object-cover"
                  />
                </figure>
              </RevealImage>
            </ParallaxLayer>
          </div>

          {/* Right: Editorial Institutional Statement (~50%) */}
          <div className="lg:col-span-6 lg:pl-8">
            <RevealBlock yOffset={10}>
              <div className="flex items-center gap-4 mb-5">
                <span
                  aria-hidden="true"
                  className="h-[1.5px] w-10 bg-[var(--text-dark)]"
                />
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  The Institution
                </span>
              </div>
            </RevealBlock>

            <RevealText
              as="h2"
              className="editorial-h2 text-[var(--text-dark)]"
              lines={[
                "The",
                <em key="em" className="italic font-normal">
                  institution.
                </em>,
              ]}
            />

            <RevealBlock delay={0.14}>
              <p className="editorial-body text-[var(--text-muted)] mt-6 max-w-[46ch]">
                SASMIRA (The Synthetic &amp; Art Silk Mills&rsquo; Research
                Association) is a national institution dedicated to advancing
                India&rsquo;s textile industry through applied scientific research,
                NABL-accredited testing and industry-focused education.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.24}>
              <div className="mt-7">
                <Link
                  href="/about"
                  className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </Link>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>

      {/* Torn-Paper Transition: Ivory Institution -> Forest Research Spotlight */}
      <div className="relative z-20 mt-6">
        <TornPaperDivider
          variant="b"
          foregroundColor="#193B35"
          textureUrl="/assets/sasmira/textures/paper-forest.webp"
          height={74}
        />
      </div>
    </section>
  );
}
