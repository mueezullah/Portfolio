"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Linked Word Highlight Hook.
 * Scans `.scroll-word` spans inside the ref and scrub-animates their opacity from 0.2 to 1
 * as the user scrolls through the section.
 */
export function useScrollWords<T extends HTMLElement = HTMLElement>() {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Respect reduced motion
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el.querySelectorAll(".scroll-word"), { opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = el.querySelectorAll(".scroll-word");
        if (!words.length) return;

        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: MOTION.ease.linear,
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return containerRef;
}
