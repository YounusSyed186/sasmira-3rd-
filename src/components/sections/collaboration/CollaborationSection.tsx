"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";

export function CollaborationSection() {
  return (
    <section
      id="collaboration"
      className="relative paper-surface paper-forest text-[var(--color-ivory)] py-20 lg:py-28 lg:min-h-[42svh] flex items-center overflow-hidden"
    >
      {/* Panoramic Woven Fabric Folds Framing Left & Right Edges */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-0 top-0 bottom-0 w-[22%] opacity-55 pointer-events-none"
      >
        <img
          src="/assets/sasmira/research/forest-fabric-landscape.webp"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#193B35]" />
      </div>

      <div
        aria-hidden="true"
        className="hidden md:block absolute right-0 top-0 bottom-0 w-[22%] opacity-55 pointer-events-none"
      >
        <img
          src="/assets/sasmira/research/forest-fabric-landscape.webp"
          alt=""
          className="w-full h-full object-cover scale-x-[-1]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#193B35]" />
      </div>

      <div className="mx-auto max-w-[1800px] px-[var(--layout-gutter)] relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 max-w-5xl mx-auto">
          <div>
            <RevealText
              as="h2"
              className="editorial-h2 text-[var(--color-ivory)]"
              lines={[
                <>
                  Partner with{" "}
                  <em className="italic font-normal">SASMIRA</em>
                </>,
              ]}
            />
            <RevealBlock delay={0.14}>
              <p className="editorial-body text-[var(--text-light-muted)] mt-4 max-w-[52ch]">
                Collaborate, test, research and learn &mdash; shaping the next
                chapter of India&rsquo;s textile journey.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.22} className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 h-[54px] px-8 bg-[var(--color-brass)] hover:bg-[var(--color-brass-light)] text-[var(--color-ivory-light)] hover:text-[var(--color-charcoal-deep)] text-[14px] font-semibold tracking-[0.02em] transition-colors duration-200"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </Link>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
