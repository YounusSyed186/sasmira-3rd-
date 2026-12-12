"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motionTokens } from "@/lib/animation/motionTokens";
import { useMotionContext } from "./MotionProvider";

gsap.registerPlugin(ScrollTrigger);

type ParallaxLayerProps = {
  children: React.ReactNode;
  distance?: number;
  className?: string;
  desktopOnly?: boolean;
};

export function ParallaxLayer({
  children,
  distance = 20,
  className = "",
  desktopOnly = false,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  useGSAP(
    () => {
      if (!layerRef.current || reducedMotion || distance === 0) return;

      const mm = gsap.matchMedia();
      const query = desktopOnly ? "(min-width: 768px)" : "(min-width: 1px)";

      mm.add(query, () => {
        gsap.fromTo(
          layerRef.current,
          { y: -distance / 2 },
          {
            y: distance / 2,
            ease: motionTokens.easeScroll,
            scrollTrigger: {
              trigger: layerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: motionTokens.scrollScrub,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: layerRef, dependencies: [reducedMotion, distance, desktopOnly] }
  );

  return (
    <div ref={layerRef} className={className}>
      {children}
    </div>
  );
}
