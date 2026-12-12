"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { EDUCATION_CAPABILITIES } from "@/lib/content/institution";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { RevealImage } from "@/components/motion/RevealImage";
import { EditorialImageCycle } from "@/components/motion/EditorialImageCycle";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

const CAPABILITY_ICONS = [GraduationCap, BookOpen, Briefcase, Award];

const CAMPUS_IMAGES = [
  {
    src: "/assets/sasmira/originals/architecture/sasmira-campus-2.jpg",
    alt: "SASMIRA educational campus facility in Mumbai",
  },
  {
    src: "/assets/sasmira/originals/architecture/sasmira-campus-3.jpg",
    alt: "SASMIRA institutional academic wing, Worli",
  },
];

const STUDENT_WORKSHOP_IMAGES = [
  {
    src: "/assets/sasmira/originals/education/edu-avinya.png",
    alt: "Students participating in academic and textile innovation showcase at SASMIRA",
  },
  {
    src: "/assets/sasmira/originals/education/HRD_5457.jpg",
    alt: "SASMIRA students in practical textile technology workshop",
  },
  {
    src: "/assets/sasmira/originals/education/HRD_5578.jpg",
    alt: "Industry skill development and hands-on training at SASMIRA",
  },
  {
    src: "/assets/sasmira/originals/education/HRD_5660.jpg",
    alt: "Faculty-guided textile laboratory training session",
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative paper-surface paper-ivory text-[var(--text-dark)] py-16 lg:py-24 lg:min-h-[95svh] flex flex-col justify-center border-t border-[var(--line-dark)] overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Typography & CTA (~28%) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-5">
              <span className="editorial-eyebrow text-[var(--text-muted)]">
                Education
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-[var(--line-dark)]"
              />
            </div>

            <RevealText
              as="h2"
              className="editorial-h2 text-[var(--text-dark)]"
              lines={[
                "Building Textile",
                "Talent for",
                <em key="em" className="italic font-normal">
                  Tomorrow
                </em>,
              ]}
            />

            <p className="editorial-body text-[var(--text-muted)] mt-6 max-w-[38ch]">
              Industry-connected programmes that combine scientific
              understanding, practical laboratory skills and real-world exposure.
            </p>

            <div className="mt-7">
              <Link
                href="/education"
                className="editorial-cta-link text-[var(--color-brass)] hover:text-[var(--text-dark)]"
              >
                <span>Explore Programmes</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          {/* Centre: Authentic Education & Campus Collage (~44%) */}
          <div className="lg:col-span-5 relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] flex items-center justify-center">
            {/* Muted Sage Circle Behind Collage */}
            <ParallaxLayer
              distance={12}
              desktopOnly
              className="absolute left-[4%] top-[2%] w-[280px] sm:w-[330px] lg:w-[370px] aspect-square z-0 pointer-events-none"
            >
              <img
                src="/assets/sasmira/paper/sage-circle.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain opacity-85"
                loading="lazy"
              />
            </ParallaxLayer>

            {/* Golden Jute Accent Top-Right */}
            <ParallaxLayer
              distance={16}
              desktopOnly
              className="hidden sm:block absolute right-0 top-2 w-[155px] lg:w-[175px] h-[125px] lg:h-[140px] z-0 editorial-print-shadow-light overflow-hidden"
            >
              <img
                src="/assets/sasmira/textures/jute-macro.webp"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </ParallaxLayer>

            {/* Secondary SASMIRA Campus Facility Photograph (Aligned Slightly Right) */}
            <ParallaxLayer
              distance={18}
              desktopOnly
              className="relative z-10 ml-auto w-[84%] sm:w-[80%] -mt-16 bg-[var(--color-ivory-light)] p-2.5 editorial-print-shadow-light"
            >
              <RevealImage>
                <EditorialImageCycle
                  images={CAMPUS_IMAGES}
                  intervalMs={6200}
                  className="w-full h-[240px] sm:h-[280px] lg:h-[310px]"
                  imgClassName="w-full h-full object-cover"
                />
              </RevealImage>
            </ParallaxLayer>

            {/* Primary Authentic Student / Academic Event Photograph (Lower-Left Overlap) */}
            <ParallaxLayer
              distance={26}
              desktopOnly
              className="absolute left-0 bottom-2 w-[74%] sm:w-[70%] z-20 bg-[var(--color-ivory-light)] p-2.5 editorial-print-shadow-light"
            >
              <RevealImage delay={0.14}>
                <EditorialImageCycle
                  images={STUDENT_WORKSHOP_IMAGES}
                  intervalMs={4800}
                  showProgressDots
                  className="w-full h-[215px] sm:h-[250px] lg:h-[275px]"
                  imgClassName="w-full h-full object-cover"
                />
              </RevealImage>
            </ParallaxLayer>

            {/* Small Forest-Green Fabric Patch Beneath */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute right-6 bottom-0 w-[165px] lg:w-[190px] h-[95px] lg:h-[110px] z-10 overflow-hidden editorial-print-shadow-light"
            >
              <img
                src="/assets/sasmira/textures/fabric-forest-flat.webp"
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Editorial Capabilities Directory (~28%) */}
          <div className="lg:col-span-3">
            <ul className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
              {EDUCATION_CAPABILITIES.map((item, idx) => {
                const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                return (
                  <li key={item.title}>
                    <RevealBlock delay={idx * 0.09} yOffset={12}>
                      <Link
                        href={item.href}
                        className="group flex items-start gap-4 py-5 transition-colors hover:text-[var(--color-brass)]"
                      >
                        <Icon
                          className="w-6 h-6 shrink-0 mt-0.5 text-[var(--color-forest)] group-hover:text-[var(--color-brass)] transition-colors"
                          strokeWidth={1.4}
                        />
                        <div>
                          <h3 className="font-serif text-[20px] leading-snug text-[var(--text-dark)] group-hover:text-[var(--color-brass)] transition-colors">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    </RevealBlock>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
