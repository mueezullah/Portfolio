"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SECTION_ACCENTS: Record<string, string> = {
  skills: "rgba(168, 85, 247, 0.12)",      // Purple
  work: "rgba(244, 209, 160, 0.14)",        // Amber/Gold
  marquee: "rgba(244, 209, 160, 0.08)",
  experience: "rgba(56, 189, 248, 0.12)",   // Sky blue
  certificates: "rgba(245, 158, 11, 0.12)", // Amber
  activity: "rgba(16, 185, 129, 0.12)",     // Emerald
  education: "rgba(139, 92, 246, 0.12)",    // Violet
  contact: "rgba(244, 209, 160, 0.15)",     // Gold
};

/**
 * Section Color Atmosphere Hook.
 * Smoothly morphs the root CSS variable `--atmosphere-accent` based on the section in view.
 */
export function useAtmosphere() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const root = document.documentElement;

      Object.entries(SECTION_ACCENTS).forEach(([id, color]) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => root.style.setProperty("--atmosphere-accent", color),
          onEnterBack: () => root.style.setProperty("--atmosphere-accent", color),
        });
      });
    });

    return () => ctx.revert();
  }, []);
}
