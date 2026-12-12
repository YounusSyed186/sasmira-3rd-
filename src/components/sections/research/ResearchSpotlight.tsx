"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, FlaskConical, Layers, Leaf, Microscope } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { RevealImage } from "@/components/motion/RevealImage";
import { EditorialImageCycle } from "@/components/motion/EditorialImageCycle";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";
import { useMotionContext } from "@/components/motion/MotionProvider";

const RESEARCH_FOCUS = [
  { icon: Layers, label: "Fibre Engineering" },
  { icon: Microscope, label: "Functional Textiles" },
  { icon: FlaskConical, label: "Material Characterisation" },
  { icon: Leaf, label: "Sustainable Textiles" },
];

const LAB_RESEARCH_IMAGES = [
  {
    src: "/assets/sasmira/enhanced/laboratory-secondary.webp",
    alt: "SASMIRA laboratory textile evaluation facility",
  },
  {
    src: "/assets/sasmira/originals/research/textile-1.webp",
    alt: "Applied textile material development at SASMIRA",
  },
  {
    src: "/assets/sasmira/originals/research/textile-2.webp",
    alt: "Functional textile specimen characterisation",
  },
];

const AGRO_DEMO_IMAGES = [
  {
    src: "/assets/sasmira/originals/research/demo3.png",
    alt: "SASMIRA Climate Smart Agrotextile Demonstration Centre",
  },
  {
    src: "/assets/sasmira/originals/research/demo4.png",
    alt: "Agrotextile shade-net field installation at SASMIRA demonstration site",
  },
  {
    src: "/assets/sasmira/originals/research/demo5.png",
    alt: "Protected cultivation agrotextile structures",
  },
  {
    src: "/assets/sasmira/originals/research/demo6.png",
    alt: "Agricultural textile testing and crop protection trials",
  },
];

export function ResearchSpotlight() {
  const fabricRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      if (!fabricRef.current || reducedMotion) return;
      const img = fabricRef.current.querySelector("img");
      if (!img) return;
      gsap.to(img, {
        scale: 1.032,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: fabricRef, dependencies: [reducedMotion] }
  );
  return (
    <section
      id="research"
      className="relative paper-surface paper-forest text-[var(--color-ivory)] pt-14 lg:pt-20 lg:min-h-[100svh] flex flex-col justify-between overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full px-[var(--layout-gutter)] flex-1 flex items-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left Typography Region (~36%) */}
          <div className="lg:col-span-4 relative z-20 pt-2 lg:pt-6">
            <RevealBlock yOffset={10}>
              <div className="flex items-center gap-4 mb-5">
                <span className="editorial-eyebrow text-[var(--text-light-muted)]">
                  Research Spotlight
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
                "From Fibre",
                "Science to",
                <em key="em" className="italic font-normal">
                  Future Fabrics
                </em>,
              ]}
            />

            <RevealBlock delay={0.14}>
              <p className="editorial-body text-[var(--text-light-muted)] mt-6 max-w-[40ch]">
                Pioneering research in fibres, yarns, fabrics, processing and
                functional textiles for a more sustainable, high-performance and
                competitive industry.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.24}>
              <div className="mt-7">
                <Link
                  href="/research"
                  className="editorial-cta-link text-[var(--color-brass-light)] hover:text-[var(--color-ivory)]"
                >
                  <span>Explore Research</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </Link>
              </div>
            </RevealBlock>
          </div>

          {/* Right Layered Scientific Collage (~64%) */}
          <div className="lg:col-span-8 relative">
            <div className="relative grid grid-cols-12 gap-4 items-start">
              {/* Main Woven Forest-Green Fabric Landscape */}
              <div className="col-span-12 md:col-span-9 relative">
                {/* Golden Jute Patch overlapping upper boundary */}
                <ParallaxLayer
                  distance={18}
                  desktopOnly
                  className="hidden sm:block absolute -top-8 left-[6%] w-[140px] lg:w-[170px] aspect-[236/190] z-20 editorial-print-shadow overflow-hidden"
                >
                  <img
                    src="/assets/sasmira/textures/jute-macro.webp"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                  />
                </ParallaxLayer>

                <ParallaxLayer
                  distance={28}
                  desktopOnly
                  className="relative z-10 overflow-hidden editorial-print-shadow"
                >
                  <div ref={fabricRef}>
                    <RevealImage>
                      <img
                        src="/assets/sasmira/research/forest-fabric-landscape.webp"
                        alt="Macro view of engineered deep forest-green woven textile structure"
                        className="w-full h-[280px] sm:h-[360px] lg:h-[440px] object-cover"
                        loading="lazy"
                      />
                    </RevealImage>
                  </div>
                </ParallaxLayer>

                {/* Conceptual Fibre Microstructure Inset */}
                <ParallaxLayer
                  distance={34}
                  desktopOnly
                  className="hidden sm:block absolute -left-8 lg:-left-12 bottom-6 w-[180px] lg:w-[220px] z-30 bg-[var(--color-ivory)] p-2 editorial-print-shadow"
                >
                  <img
                    src="/assets/sasmira/research/fibre-conceptual-microstructure.webp"
                    alt="Conceptual microstructure illustration of textile fibres"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <div className="bg-[#E5DAC2] px-2.5 py-1.5 text-[11px] leading-tight text-[var(--text-dark)] font-medium">
                    Fibre Microstructure (Conceptual)
                  </div>
                </ParallaxLayer>
              </div>

              {/* Vertical Ivory Research Note Paper (Right Edge) */}
              <div className="col-span-12 md:col-span-3 relative z-20">
                <ParallaxLayer distance={16} desktopOnly>
                  <div
                    className="relative bg-[#EDE3CE] text-[var(--text-dark)] px-5 py-6 editorial-print-shadow"
                    style={{
                      backgroundImage:
                        'url("/assets/sasmira/textures/paper-ivory.webp")',
                      backgroundSize: "cover",
                    }}
                  >
                    <p className="editorial-note-hand text-[22px] leading-none text-[var(--text-dark)] pb-3 border-b border-[var(--line-dark)]">
                      Research Focus
                    </p>
                    <ul className="mt-4 space-y-4">
                      {RESEARCH_FOCUS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.label} className="flex items-center gap-3">
                            <Icon
                              className="w-5 h-5 shrink-0 text-[var(--color-forest)]"
                              strokeWidth={1.5}
                            />
                            <span className="text-[12.5px] font-medium leading-snug text-[var(--text-dark)]">
                              {item.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </ParallaxLayer>
              </div>
            </div>

            {/* Lower Documentary Row: Authentic Laboratory & Agrotextile Demo + Scientific Fibre Illustration */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-4 bg-[var(--color-ivory)] p-2 editorial-print-shadow -rotate-1">
                <EditorialImageCycle
                  images={LAB_RESEARCH_IMAGES}
                  intervalMs={5000}
                  className="w-full h-[175px] sm:h-[195px] lg:h-[215px]"
                  imgClassName="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-4 bg-[var(--color-ivory)] p-2 editorial-print-shadow rotate-[0.8deg]">
                <EditorialImageCycle
                  images={AGRO_DEMO_IMAGES}
                  intervalMs={5800}
                  className="w-full h-[175px] sm:h-[195px] lg:h-[215px]"
                  imgClassName="w-full h-full object-cover"
                />
              </div>

              <div className="sm:col-span-4 flex items-center justify-center px-2">
                <img
                  src="/assets/sasmira/illustrations/fibre-network.png"
                  alt=""
                  aria-hidden="true"
                  className="w-[175px] lg:w-[195px] h-[175px] lg:h-[195px] object-contain invert opacity-65"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Torn-Paper Transition: Forest Research -> Ivory Testing & QA */}
      <div className="relative z-20 mt-6">
        <TornPaperDivider
          variant="c"
          foregroundColor="#F0EBDD"
          textureUrl="/assets/sasmira/textures/paper-ivory.webp"
          height={76}
        />
      </div>
    </section>
  );
}
