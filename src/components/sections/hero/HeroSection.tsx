"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { useMotionContext } from "@/components/motion/MotionProvider";
import { motionTokens } from "@/lib/animation/motionTokens";
import { TornPaperDivider } from "@/components/visual/TornPaperDivider";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const machineRef = useRef<HTMLDivElement>(null);
  const juteTopRef = useRef<HTMLDivElement>(null);
  const cottonWrapperRef = useRef<HTMLDivElement>(null);
  const cottonAmbientRef = useRef<HTMLDivElement>(null);
  const greenSwatchRef = useRef<HTMLDivElement>(null);
  const techDrawingRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionContext();

  // Coordinated 1.6s editorial opening timeline + ambient & scroll parallax
  useGSAP(
    () => {
      if (!sectionRef.current || reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: motionTokens.easeEditorial } });

      if (juteTopRef.current) {
        tl.fromTo(
          juteTopRef.current,
          { clipPath: "inset(0 0 100% 0)", opacity: 0.7 },
          { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.5 },
          0.1
        );
      }

      if (machineRef.current) {
        tl.fromTo(
          machineRef.current,
          { scale: 1.025, opacity: 0.88 },
          { scale: 1, opacity: 1, duration: 0.75, ease: "power2.out" },
          0.12
        );
      }

      if (cottonWrapperRef.current) {
        tl.fromTo(
          cottonWrapperRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.55
        );
      }

      if (greenSwatchRef.current) {
        tl.fromTo(
          greenSwatchRef.current,
          { clipPath: "inset(100% 0 0 0)", opacity: 0.8 },
          { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 0.7 },
          0.7
        );
      }

      if (techDrawingRef.current) {
        tl.fromTo(
          techDrawingRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.85
        );
      }

      // Gentle ambient botanical rotation on cotton branch (-0.6 to +0.6 deg)
      if (cottonAmbientRef.current) {
        gsap.to(cottonAmbientRef.current, {
          rotation: 0.6,
          transformOrigin: "45% 92%",
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Subtle living breath on jute swatch & forest-green fabric sample
      if (juteTopRef.current) {
        gsap.to(juteTopRef.current, {
          y: -3,
          rotation: -0.45,
          duration: 8.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (greenSwatchRef.current) {
        gsap.to(greenSwatchRef.current, {
          y: 3,
          rotation: 0.4,
          duration: 9.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      const machineImg = machineRef.current?.querySelector("img");
      if (machineImg) {
        gsap.to(machineImg, {
          scale: 1.022,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Scroll parallax on desktop
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const layers: Array<[HTMLElement | null, number]> = [
          [machineRef.current, 32],
          [juteTopRef.current, 16],
          [cottonWrapperRef.current, 28],
          [greenSwatchRef.current, 20],
          [techDrawingRef.current, 14],
        ];
        layers.forEach(([el, dist]) => {
          if (!el) return;
          gsap.to(el, {
            y: dist,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: motionTokens.scrollScrub,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Subtle damped cursor parallax on desktop fine-pointer devices only
  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    if (!isFine) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;

      if (machineRef.current) {
        machineRef.current.style.transform = `translate3d(${currentX * 5}px, ${currentY * 4}px, 0)`;
      }
      if (juteTopRef.current) {
        juteTopRef.current.style.transform = `translate3d(${currentX * 11}px, ${currentY * 9}px, 0)`;
      }
      if (cottonWrapperRef.current) {
        cottonWrapperRef.current.style.transform = `translate3d(${currentX * 14}px, ${currentY * 11}px, 0)`;
      }
      if (greenSwatchRef.current) {
        greenSwatchRef.current.style.transform = `translate3d(${currentX * 12}px, ${currentY * 9}px, 0)`;
      }
      if (techDrawingRef.current) {
        techDrawingRef.current.style.transform = `translate3d(${currentX * 7}px, ${currentY * 6}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative paper-surface paper-charcoal text-[var(--color-ivory)] pt-[88px] lg:pt-[96px] lg:min-h-[100svh] flex flex-col justify-between overflow-hidden"
    >
      <div className="mx-auto max-w-[1800px] w-full px-[var(--layout-gutter)] flex-1 flex items-center py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6 w-full">
          {/* Left Content Area (~43%) */}
          <div className="lg:col-span-5 relative z-20 pt-4 lg:pt-0 lg:pb-12">
            <RevealBlock triggerOnScroll={false} delay={0.12} yOffset={10}>
              <div className="flex items-center gap-4 mb-5">
                <span className="editorial-eyebrow text-[var(--text-light-muted)]">
                  Research &middot; Testing &middot; Education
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
              delay={0.2}
              className="editorial-h1 text-[var(--color-ivory)]"
              lines={[
                "Spearheading",
                <em key="em" className="italic font-normal">
                  Transformation.
                </em>,
              ]}
            />

            <RevealBlock triggerOnScroll={false} delay={0.42} yOffset={14}>
              <p className="editorial-body text-[var(--text-light-muted)] mt-6 max-w-[44ch]">
                Advancing textile science, industry and education through
                scientific research and innovation since 1950.
              </p>
            </RevealBlock>

            <RevealBlock triggerOnScroll={false} delay={0.56} yOffset={12}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#research"
                  className="inline-flex items-center gap-2.5 h-[50px] px-7 bg-[var(--color-brass)] hover:bg-[var(--color-brass-light)] text-[var(--color-ivory-light)] hover:text-[var(--color-charcoal-deep)] text-[14px] font-semibold tracking-[0.02em] transition-colors duration-200"
                >
                  <span>Explore our work</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
                </a>

                <a
                  href="#institution"
                  className="inline-flex items-center justify-center h-[50px] px-7 border border-[rgba(240,235,221,0.45)] hover:border-[var(--color-ivory)] hover:bg-[rgba(240,235,221,0.06)] text-[var(--color-ivory)] text-[14px] font-medium tracking-[0.02em] transition-colors duration-200"
                >
                  About SASMIRA
                </a>
              </div>
            </RevealBlock>
          </div>

          {/* Right Layered Collage Area (~57%) */}
          <div className="lg:col-span-7 relative h-[420px] sm:h-[520px] lg:h-[min(74vh,720px)] w-full">
            {/* Main Official SASMIRA Circular Knitting Machine Photograph */}
            <div
              ref={machineRef}
              className="absolute left-[10%] sm:left-[12%] top-0 w-[76%] sm:w-[72%] h-[92%] z-10 editorial-print-shadow overflow-hidden bg-[#1D1E1A]"
            >
              <img
                src="/assets/sasmira/enhanced/hero-machine.webp"
                alt="Circular knitting machine at SASMIRA's textile research laboratory"
                className="w-full h-full object-cover object-center"
                fetchPriority="high"
              />
              {/* Subtle warm vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#20211D]/40 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Golden Jute Sample (Top-Left of Collage) */}
            <div
              ref={juteTopRef}
              aria-hidden="true"
              className="hidden sm:block absolute left-0 top-[6%] w-[21%] aspect-[236/190] z-20 editorial-print-shadow overflow-hidden"
            >
              <img
                src="/assets/sasmira/textures/jute-macro.webp"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* Technical Machine Drawing on Ivory Paper (Top-Right) */}
            <div
              ref={techDrawingRef}
              aria-hidden="true"
              className="hidden md:flex absolute right-0 top-[2%] w-[24%] aspect-[3/4] z-20 bg-[#E9E0CD] p-3 items-center justify-center editorial-print-shadow"
            >
              <img
                src="/assets/sasmira/illustrations/knitting-machine-technical.png"
                alt=""
                className="w-full h-full object-contain invert opacity-80 mix-blend-multiply"
              />
            </div>

            {/* Ivory Paper Backing + Cotton Branch Cutout (Bottom-Left of Collage) */}
            <div
              ref={cottonWrapperRef}
              aria-hidden="true"
              className="absolute left-[-2%] sm:left-[1%] bottom-[2%] w-[38%] sm:w-[30%] aspect-[4/5] z-30 pointer-events-none"
            >
              <div
                className="absolute left-[10%] bottom-[4%] w-[78%] h-[82%] bg-cover bg-center editorial-print-shadow"
                style={{
                  backgroundImage:
                    'url("/assets/sasmira/paper/ivory-rect-patch.webp")',
                }}
              />
              <div ref={cottonAmbientRef} className="relative w-full h-full">
                <img
                  src="/assets/sasmira/cutouts/cotton-branch.png"
                  alt=""
                  className="w-full h-full object-contain drop-shadow-[0_12px_18px_rgba(15,15,12,0.45)]"
                />
              </div>
            </div>

            {/* Forest-Green Woven Fabric Sample (Bottom-Right) */}
            <div
              ref={greenSwatchRef}
              aria-hidden="true"
              className="absolute right-[2%] sm:right-[5%] bottom-[8%] w-[32%] sm:w-[27%] aspect-[260/190] z-20 editorial-print-shadow overflow-hidden"
            >
              <img
                src="/assets/sasmira/textures/fabric-forest.webp"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* Secondary Golden Jute Corner Accent (Far Bottom-Right) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute right-0 bottom-0 w-[16%] aspect-[4/3] z-10 opacity-90 overflow-hidden"
            >
              <img
                src="/assets/sasmira/textures/jute-flat.webp"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Signature Torn-Paper Transition: Charcoal Hero -> Ivory Institution */}
      <div className="relative z-30 mt-2">
        <TornPaperDivider
          variant="a"
          foregroundColor="#F0EBDD"
          textureUrl="/assets/sasmira/textures/paper-ivory.webp"
          height={76}
        />
      </div>
    </section>
  );
}
