"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

const GLYPHS = "01_/-<>{}=+*#";

/**
 * Scramble-Decode Heading Hook.
 * Resolves element text from digital glyphs to target string once on scroll enter.
 */
export function useScramble<T extends HTMLElement = HTMLHeadingElement>(
  targetText?: string
) {
  const elementRef = useRef<T | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const originalText = targetText ?? el.innerText;
    if (!originalText) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.innerText = originalText;
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const length = originalText.length;
        const progressObj = { progress: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(progressObj, {
              progress: 1,
              duration: MOTION.duration.normal,
              ease: MOTION.ease.inOut,
              onUpdate: () => {
                const currentIdx = Math.floor(progressObj.progress * length);
                let output = "";

                for (let i = 0; i < length; i++) {
                  const char = originalText[i];
                  if (char === " ") {
                    output += " ";
                  } else if (i < currentIdx) {
                    output += char;
                  } else {
                    output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                  }
                }
                el.innerText = output;
              },
              onComplete: () => {
                el.innerText = originalText;
              },
            });
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, [targetText]);

  return elementRef;
}
