"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";

type EditorialPageHeroProps = {
  eyebrow: string;
  titleLines: React.ReactNode[];
  subtitle: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  surface?: "charcoal" | "forest" | "earth";
  tornVariant?: "a" | "b" | "c" | "d" | "e" | "f" | "g";
  asideImage?: {
    src: string;
    alt: string;
  };
};

export function EditorialPageHero({
  eyebrow,
  titleLines,
  subtitle,
  breadcrumbs,
  surface = "charcoal",
  tornVariant = "a",
  asideImage,
}: EditorialPageHeroProps) {
  const surfaceClass =
    surface === "forest"
      ? "paper-forest"
      : surface === "earth"
      ? "paper-earth"
      : "paper-charcoal";

  return (
    <section
      className={`relative paper-surface ${surfaceClass} text-[var(--color-ivory)] pt-[108px] lg:pt-[124px] overflow-hidden`}
    >
      <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] pb-12 lg:pb-16">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[11.5px] tracking-[0.12em] uppercase text-[var(--text-light-muted)]">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[var(--color-brass-light)] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[var(--color-brass-light)]" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className={asideImage ? "lg:col-span-8" : "lg:col-span-10"}>
            <RevealBlock triggerOnScroll={false} yOffset={10}>
              <div className="flex items-center gap-4 mb-4">
                <span className="editorial-eyebrow text-[var(--text-light-muted)]">
                  {eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-12 bg-[var(--line-light)]"
                />
              </div>
            </RevealBlock>

            <RevealText
              as="h1"
              triggerOnScroll={false}
              delay={0.12}
              className="editorial-h1 text-[var(--color-ivory)]"
              lines={titleLines}
            />

            <RevealBlock triggerOnScroll={false} delay={0.28} yOffset={12}>
              <p className="editorial-body text-[var(--text-light-muted)] mt-5 max-w-[58ch]">
                {subtitle}
              </p>
            </RevealBlock>
          </div>

          {asideImage && (
            <div className="lg:col-span-4 hidden sm:block">
              <div className="bg-[var(--color-ivory)] p-2 editorial-print-shadow rotate-[0.8deg]">
                <img
                  src={asideImage.src}
                  alt={asideImage.alt}
                  className="w-full h-[190px] lg:h-[220px] object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <TornPaperDivider
        variant={tornVariant}
        foregroundColor="#F0EBDD"
        textureUrl="/assets/sasmira/textures/paper-ivory.webp"
        height={68}
      />
    </section>
  );
}
