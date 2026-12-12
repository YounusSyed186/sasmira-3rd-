"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionContext } from "./MotionProvider";

export type CycleImageItem = {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
};

type EditorialImageCycleProps = {
  images: CycleImageItem[];
  intervalMs?: number;
  className?: string;
  imgClassName?: string;
  showProgressDots?: boolean;
  activeIndexOverride?: number;
  onIndexChange?: (index: number) => void;
};

export function EditorialImageCycle({
  images,
  intervalMs = 5200,
  className = "",
  imgClassName = "w-full h-full object-cover",
  showProgressDots = false,
  activeIndexOverride,
  onIndexChange,
}: EditorialImageCycleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [internalIndex, setInternalIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const { reducedMotion } = useMotionContext();

  const activeIndex =
    typeof activeIndexOverride === "number" ? activeIndexOverride : internalIndex;

  // Pause offscreen timers via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance when visible, not paused, not overridden, and reducedMotion is off
  useEffect(() => {
    if (
      reducedMotion ||
      !inView ||
      paused ||
      images.length <= 1 ||
      typeof activeIndexOverride === "number"
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setInternalIndex((prev) => {
        const next = (prev + 1) % images.length;
        onIndexChange?.(next);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [
    reducedMotion,
    inView,
    paused,
    images.length,
    intervalMs,
    activeIndexOverride,
    onIndexChange,
  ]);

  // Smooth editorial crossfade + subtle scale settle on active slide
  useEffect(() => {
    slideRefs.current.forEach((imgEl, idx) => {
      if (!imgEl) return;
      if (reducedMotion) {
        imgEl.style.opacity = idx === activeIndex ? "1" : "0";
        imgEl.style.transform = "none";
        return;
      }

      if (idx === activeIndex) {
        gsap.killTweensOf(imgEl);
        gsap.fromTo(
          imgEl,
          { opacity: 0, scale: 1.035 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.killTweensOf(imgEl);
        gsap.to(imgEl, {
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
        });
      }
    });
  }, [activeIndex, reducedMotion]);

  if (!images.length) return null;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((item, idx) => (
        <img
          key={item.src}
          ref={(el) => {
            slideRefs.current[idx] = el;
          }}
          src={item.src}
          alt={item.alt}
          className={`${imgClassName} ${
            idx === 0 ? "relative" : "absolute inset-0"
          }`}
          style={{
            opacity: idx === activeIndex ? 1 : 0,
            objectPosition: item.objectPosition,
            zIndex: idx === activeIndex ? 2 : 1,
            pointerEvents: idx === activeIndex ? "auto" : "none",
          }}
          loading={idx === 0 ? "eager" : "lazy"}
        />
      ))}

      {showProgressDots && images.length > 1 && (
        <div
          aria-hidden="true"
          className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 bg-[#20211D]/55 px-2.5 py-1.5 backdrop-blur-[2px]"
        >
          {images.map((item, idx) => (
            <span
              key={item.src}
              className={`block h-[3px] transition-all duration-300 ${
                idx === activeIndex
                  ? "w-4 bg-[var(--color-brass-light)]"
                  : "w-1.5 bg-[var(--color-ivory)]/45"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
