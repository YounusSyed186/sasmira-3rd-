"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motionTokens } from "@/lib/animation/motionTokens";
import { useMotionContext } from "./MotionProvider";

gsap.registerPlugin(ScrollTrigger);

type RevealImageProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
};

export function RevealImage({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      if (!containerRef.current || reducedMotion) return;

      const clipFrom =
        direction === "left"
          ? "inset(0 100% 0 0)"
          : direction === "right"
          ? "inset(0 0 0 100%)"
          : "inset(10% 0 0 0)";

      gsap.fromTo(
        containerRef.current,
        { clipPath: clipFrom, opacity: 0.65 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: motionTokens.editorial,
          delay,
          ease: motionTokens.easeEditorial,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );

      const img = containerRef.current.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.05 },
          {
            scale: 1,
            duration: motionTokens.cinematic,
            delay,
            ease: motionTokens.easeStandard,
            clearProps: "transform",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [reducedMotion, delay, direction] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
