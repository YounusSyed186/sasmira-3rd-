"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { RevealImage } from "@/components/motion/RevealImage";
import { EditorialImageCycle } from "@/components/motion/EditorialImageCycle";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { useMotionContext } from "@/components/motion/MotionProvider";

const LAB_TESTING_IMAGES = [
  {
    src: "/assets/sasmira/enhanced/laboratory-main.webp",
    alt: "SASMIRA laboratory researchers conducting chemical and textile evaluation",
    objectPosition: "50% 22%",
  },
  {
    src: "/assets/sasmira/enhanced/laboratory-secondary.webp",
    alt: "SASMIRA NABL-accredited textile quality testing laboratory",
    objectPosition: "50% 35%",
  },
];

export function TestingSection() {
  const yarnRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      if (!yarnRef.current || reducedMotion) return;
      gsap.to(yarnRef.current, {
        rotation: 1.8,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: yarnRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="testing"
      className="relative paper-surface paper-ivory text-[var(--text-dark)] pt-12 lg:pt-16 lg:min-h-[95svh] flex flex-col justify-between overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full pr-[var(--layout-gutter)] pl-0 flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left: Authentic SASMIRA Laboratory Researchers with Organic Curved Boundary (~48%) */}
          <div className="lg:col-span-6 relative">
            <ParallaxLayer distance={24} desktopOnly>
              <div className="relative w-full h-[360px] sm:h-[460px] lg:h-[min(64vh,600px)] overflow-hidden">
                <svg className="absolute w-0 h-0" aria-hidden="true">
                  <defs>
                    <clipPath
                      id="organic-lab-clip"
                      clipPathUnits="objectBoundingBox"
                    >
                      <path d="M 0,0 L 0.78,0 C 0.92,0.16 0.99,0.34 0.96,0.54 C 0.93,0.74 0.80,0.90 0.64,1 L 0,1 Z" />
                    </clipPath>
                  </defs>
                </svg>

                <RevealImage
                  direction="left"
                  className="w-full h-full"
                >
                  <div
                    className="w-full h-full overflow-hidden editorial-print-shadow-light"
                    style={{ clipPath: "url(#organic-lab-clip)" }}
                  >
                    <EditorialImageCycle
                      images={LAB_TESTING_IMAGES}
                      intervalMs={6200}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover"
                    />
                  </div>
                </RevealImage>
              </div>
            </ParallaxLayer>
          </div>

          {/* Middle: Testing & Quality Assurance Typography (~34%) */}
          <div className="lg:col-span-4 px-[var(--layout-gutter)] lg:px-2">
            <RevealBlock yOffset={10}>
              <div className="flex items-center gap-4 mb-5">
                <span className="editorial-eyebrow text-[var(--text-muted)]">
                  Testing &amp; Quality Assurance
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-10 bg-[var(--line-dark)]"
                />
              </div>
            </RevealBlock>

            <RevealText
              as="h2"
              className="editorial-h2 text-[var(--text-dark)]"
              lines={[
                "Testing and",
                "quality",
                <em key="em" className="italic font-normal">
                  assurance.
                </em>,
              ]}
            />

            <RevealBlock delay={0.14}>
              <p className="editorial-body text-[var(--text-muted)] mt-6 max-w-[40ch]">
                NABL-accredited testing and evaluation services in accordance with
                ISO/IEC 17025&ndash;2017 across Mechanical, Chemical and Biological
                evaluation of fibres, yarns, fabrics and finished textiles.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.24}>
              <div className="mt-7">
                <Link
                  href="/testing"
                  className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
                >
                  <span>Explore Testing</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </Link>
              </div>
            </RevealBlock>
          </div>

          {/* Right: Circular Yarn Specimen + Fibre Bundle Illustration + Forest Swatch (~18%) */}
          <div className="lg:col-span-2 relative min-h-[240px] lg:min-h-[420px] hidden sm:flex items-center justify-center px-[var(--layout-gutter)] lg:px-0">
            {/* Delicate Fibre-Bundle Linework Behind */}
            <ParallaxLayer
              distance={10}
              desktopOnly
              className="absolute -top-6 right-0 w-[230px] lg:w-[270px] z-0 opacity-75 pointer-events-none"
            >
              <img
                src="/assets/sasmira/illustrations/fibre-bundle.png"
                alt=""
                aria-hidden="true"
                className="w-full h-auto object-contain mix-blend-multiply"
                loading="lazy"
              />
            </ParallaxLayer>

            {/* Dark Forest-Green Swatch at Lower Edge */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 right-0 w-[170px] lg:w-[210px] h-[110px] z-0 overflow-hidden editorial-print-shadow-light"
            >
              <img
                src="/assets/sasmira/textures/fabric-forest-flat.webp"
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Circular Yarn Specimen */}
            <ParallaxLayer distance={16} desktopOnly className="relative z-10">
              <div
                ref={yarnRef}
                className="w-[175px] lg:w-[205px] aspect-square rounded-full p-2 bg-[var(--color-ivory-light)] editorial-print-shadow-light"
              >
                <img
                  src="/assets/sasmira/cutouts/yarn-specimen-circle.png"
                  alt="Macro circular yarn specimen"
                  className="w-full h-full object-cover rounded-full"
                  loading="lazy"
                />
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </div>
    </section>
  );
}
