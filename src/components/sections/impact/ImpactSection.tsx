"use client";

import React from "react";
import {
  IMPACT_STATS,
  PARTNER_LOGOS,
} from "@/lib/content/institution";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="relative paper-surface paper-ivory text-[var(--text-dark)] pt-14 lg:pt-20 lg:min-h-[85svh] flex flex-col justify-between border-t border-[var(--line-dark)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full px-[var(--layout-gutter)] flex-1 flex flex-col justify-center py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Natural Ivory Woven Fibre Entering from Lower-Left (~22%) */}
          <div className="lg:col-span-3 relative hidden lg:block">
            <ParallaxLayer distance={16} desktopOnly>
              <div className="-ml-12 overflow-hidden editorial-print-shadow-light">
                <img
                  src="/assets/sasmira/research/fibre-macro.webp"
                  alt="Natural ivory textile fibres macro texture"
                  className="w-full h-[230px] object-cover"
                  loading="lazy"
                />
              </div>
            </ParallaxLayer>
          </div>

          {/* Middle-Left: Impact Heading (~28%) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-4">
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Our Impact
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-[var(--line-dark)]"
              />
            </div>

            <RevealText
              as="h2"
              className="editorial-h3 text-[var(--text-dark)]"
              lines={[
                "A Measurable Contribution to the",
                <em key="em" className="italic font-normal">
                  Textile Ecosystem
                </em>,
              ]}
            />
          </div>

          {/* Right: Four Typographic Statistic Groups (~50%) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--line-dark)] border-y sm:border-y-0 border-[var(--line-dark)]">
              {IMPACT_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="py-5 sm:py-2 sm:px-5 first:pl-0 last:pr-0"
                >
                  <RevealBlock delay={idx * 0.1} yOffset={16}>
                    <p className="font-serif text-[42px] lg:text-[48px] leading-none text-[var(--text-dark)]">
                      {stat.value}
                    </p>
                    <p className="mt-2.5 text-[13px] font-semibold text-[var(--text-dark)]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-snug text-[var(--text-muted)]">
                      {stat.detail}
                    </p>
                  </RevealBlock>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Restrained Editorial Industry Partners Strip */}
        <div className="mt-16 pt-10 border-t border-[var(--line-dark)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <span className="editorial-eyebrow text-[var(--text-muted)]">
              Industry Partners &amp; Collaborators
            </span>
            <span className="text-[12.5px] text-[var(--text-muted)]">
              Trusted by leading Indian textile, polymer &amp; industrial organisations
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-x-8 gap-y-8 items-center">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center justify-center p-2 opacity-85 hover:opacity-100 transition-opacity"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="max-h-14 sm:max-h-16 w-auto object-contain grayscale contrast-125"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Torn-Paper Transition: Ivory Impact -> Forest-Green Collaboration */}
      <div className="relative z-20 mt-6">
        <TornPaperDivider
          variant="g"
          foregroundColor="#193B35"
          textureUrl="/assets/sasmira/textures/paper-forest.webp"
          height={70}
        />
      </div>
    </section>
  );
}
