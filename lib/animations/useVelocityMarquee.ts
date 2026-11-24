"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

/**
 * Velocity-Reactive Marquee Hook.
 * Dynamically skews and modulates marquee speed based on scroll velocity.
 * Springs back to 0° skew when scrolling rests.
 */
export function useVelocityMarquee<T extends HTMLElement = HTMLDivElement>() {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // No skew or velocity deformation
        gsap.set(el, { skewX: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const setSkew = gsap.quickTo(el, "skewX", {
          duration: 0.5,
          ease: MOTION.ease.smooth,
        });

        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = self.getVelocity();
            // Clamp skew to max defined in tokens
            const skew = Math.max(
              -MOTION.marquee.maxSkew,
              Math.min(MOTION.marquee.maxSkew, v * MOTION.marquee.velocityMultiplier)
            );
            setSkew(skew);
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return containerRef;
}
