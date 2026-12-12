"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEADERSHIP_PROFILES } from "@/lib/content/institution";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24 lg:min-h-[100svh] flex flex-col justify-center overflow-hidden"
    >
      {/* Decorative Forest-Green Paper Patch (Top-Right Edge) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute right-0 top-0 w-[26%] h-[68%] pointer-events-none z-0 overflow-hidden"
      >
        <img
          src="/assets/sasmira/textures/paper-forest.webp"
          alt=""
          className="w-full h-full object-cover opacity-95"
          loading="lazy"
        />
      </div>

      <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] relative z-10">
        {/* Upper-Left Editorial Heading */}
        <div className="max-w-[600px]">
          <div className="flex items-center gap-4 mb-5">
            <span className="editorial-eyebrow text-[var(--text-muted)]">
              Our Leadership
            </span>
            <span
              aria-hidden="true"
              className="h-px w-12 bg-[var(--line-dark)]"
            />
          </div>

          <RevealText
            as="h2"
            className="editorial-h2 text-[var(--text-dark)]"
            lines={[
              "The minds behind",
              <em key="em" className="italic font-normal">
                the transformation.
              </em>,
            ]}
          />

          <p className="editorial-body text-[var(--text-muted)] mt-5">
            Guided by experience. Driven by scientific progress.
          </p>
        </div>

        {/* Asymmetrical Editorial Portrait Collage */}
        <div className="relative mt-12 lg:mt-14">
          {/* Muted Sage Circle Behind Central Portraits */}
          <ParallaxLayer
            distance={14}
            desktopOnly
            className="hidden md:block absolute left-[42%] -top-24 w-[280px] lg:w-[340px] aspect-square z-0 pointer-events-none"
          >
            <img
              src="/assets/sasmira/paper/sage-circle.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain opacity-90"
              loading="lazy"
            />
          </ParallaxLayer>

          {/* Subtle Golden Jute Swatch Behind Portraits */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[35%] top-6 w-[180px] h-[140px] z-0 opacity-90 overflow-hidden editorial-print-shadow-light"
          >
            <img
              src="/assets/sasmira/textures/jute-macro.webp"
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-start">
            {LEADERSHIP_PROFILES.map((leader, idx) => (
              <ParallaxLayer
                key={leader.id}
                distance={10 + (idx % 2) * 8}
                desktopOnly
                className={leader.staggerClass}
              >
                <RevealBlock delay={idx * 0.1} yOffset={22}>
                  <article
                    className="group bg-[#F4EFE2] p-3 pb-5 editorial-print-shadow-light transition-transform duration-300 ease-out hover:-translate-y-1"
                    style={{
                      transform: `rotate(${leader.rotationDeg}deg)`,
                    }}
                  >
                    <div className="relative aspect-[4/4.3] overflow-hidden bg-[#DDD5C1]">
                      <img
                        src={leader.image}
                        alt={`${leader.name}, ${leader.designation}`}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-4 px-1">
                      <h3 className="font-serif text-[23px] leading-tight text-[var(--text-dark)]">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-[var(--text-muted)] font-medium">
                        {leader.designation}
                      </p>
                    </div>
                  </article>
                </RevealBlock>
              </ParallaxLayer>
            ))}
          </div>
        </div>

        <div className="mt-14 lg:mt-16">
          <Link
            href="/management"
            className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
          >
            <span>Meet Our Leadership</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </section>
  );
}
