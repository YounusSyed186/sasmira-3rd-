"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motionTokens } from "@/lib/animation/motionTokens";
import { useMotionContext } from "./MotionProvider";

gsap.registerPlugin(ScrollTrigger);

type RevealBlockProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  triggerOnScroll?: boolean;
};

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  yOffset = 16,
  triggerOnScroll = true,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      gsap.fromTo(
        ref.current,
        { y: yOffset, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: motionTokens.reveal,
          delay,
          ease: motionTokens.easeEditorial,
          clearProps: "transform",
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: ref.current,
                  start: "top 88%",
                  once: true,
                },
              }
            : {}),
        }
      );
    },
    { scope: ref, dependencies: [reducedMotion, delay, yOffset, triggerOnScroll] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
