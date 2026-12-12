"use client";

import React, { createContext, useContext, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const MotionContext = createContext<{ reducedMotion: boolean }>({
  reducedMotion: false,
});

export function useMotionContext() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("orientationchange", handleResize);
    };
  }, []);

  return (
    <MotionContext.Provider value={{ reducedMotion }}>
      {children}
    </MotionContext.Provider>
  );
}
