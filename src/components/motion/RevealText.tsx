"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motionTokens } from "@/lib/animation/motionTokens";
import { useMotionContext } from "./MotionProvider";

gsap.registerPlugin(ScrollTrigger);

type RevealTextProps = {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
  triggerOnScroll?: boolean;
  delay?: number;
};

export function RevealText({
  lines,
  as: Tag = "h2",
  className = "",
  triggerOnScroll = true,
  delay = 0,
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;
      const inners = containerRef.current.querySelectorAll(".reveal-line-inner");
      if (!inners.length) return;

      gsap.fromTo(
        inners,
        { yPercent: 105, opacity: 0.45 },
        {
          yPercent: 0,
          opacity: 1,
          duration: motionTokens.editorial,
          stagger: motionTokens.textStagger,
          ease: motionTokens.easeEditorial,
          delay,
          clearProps: "transform",
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top 86%",
                  once: true,
                },
              }
            : {}),
        }
      );
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="reveal-line">
            <span className="reveal-line-inner">{line}</span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
