"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION } from "./tokens";

/**
 * Calculates entry/exit direction (0: Top, 1: Right, 2: Bottom, 3: Left)
 */
function getDirection(e: MouseEvent, element: HTMLElement): number {
  const rect = element.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  const x = (e.clientX - rect.left - w / 2) * (w > h ? h / w : 1);
  const y = (e.clientY - rect.top - h / 2) * (h > w ? w / h : 1);
  return Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;
}

const offsets = [
  { x: "0%", y: "-100%" }, // 0: Top
  { x: "100%", y: "0%" },  // 1: Right
  { x: "0%", y: "100%" },  // 2: Bottom
  { x: "-100%", y: "0%" }, // 3: Left
];

/**
 * Direction-Aware Fill Hook.
 * Attaches to an interactive element with a child `.direction-fill-layer`.
 * On enter, layer sweeps in from the exact entry edge; on exit, sweeps out through the exit edge.
 */
export function useDirectionFill<T extends HTMLElement = HTMLButtonElement>() {
  const elementRef = useRef<T | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }

    const fill = el.querySelector<HTMLElement>(".direction-fill-layer");
    if (!fill) return;

    // Initial state: hidden offscreen
    gsap.set(fill, { x: "0%", y: "-100%", opacity: 0 });

    const handleMouseEnter = (e: MouseEvent) => {
      const dir = getDirection(e, el);
      const start = offsets[dir];

      gsap.killTweensOf(fill);
      gsap.fromTo(
        fill,
        {
          x: start.x,
          y: start.y,
          opacity: 1,
        },
        {
          x: "0%",
          y: "0%",
          duration: MOTION.duration.hover,
          ease: MOTION.ease.out,
          overwrite: "auto",
        }
      );
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const dir = getDirection(e, el);
      const end = offsets[dir];

      gsap.killTweensOf(fill);
      gsap.to(fill, {
        x: end.x,
        y: end.y,
        duration: MOTION.duration.hover,
        ease: MOTION.ease.out,
        overwrite: "auto",
        onComplete: () => {
          gsap.set(fill, { opacity: 0 });
        },
      });
    };

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
      gsap.killTweensOf(fill);
    };
  }, []);

  return elementRef;
}
