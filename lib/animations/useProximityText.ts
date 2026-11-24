"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MOTION } from "./tokens";

/**
 * Cursor-Proximity Letter Distortion Hook.
 * Calculates distance from cursor to each letter span and applies subtle scale/lift/opacity
 * with quickTo interpolators.
 */
export function useProximityText<T extends HTMLElement = HTMLHeadingElement>() {
  const headingRef = useRef<T | null>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const letters = heading.querySelectorAll<HTMLElement>(".proximity-char");
    if (!letters.length) return;

    // Create quickTo instances for each letter
    const setters = Array.from(letters).map((letter) => ({
      el: letter,
      setScale: gsap.quickTo(letter, "scale", { duration: 0.35, ease: MOTION.ease.out }),
      setY: gsap.quickTo(letter, "y", { duration: 0.35, ease: MOTION.ease.out }),
      setColor: gsap.quickTo(letter, "opacity", { duration: 0.35, ease: MOTION.ease.out }),
    }));

    const maxDist = MOTION.proximity.maxDistance;

    const handleMouseMove = (e: MouseEvent) => {
      setters.forEach(({ el, setScale, setY, setColor }) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

        if (dist < maxDist) {
          const power = Math.pow(1 - dist / maxDist, 2);
          setScale(1 + power * 0.22);
          setY(-power * 10);
          setColor(1);
        } else {
          setScale(1);
          setY(0);
          setColor(0.85);
        }
      });
    };

    const handleMouseLeave = () => {
      setters.forEach(({ setScale, setY, setColor }) => {
        setScale(1);
        setY(0);
        setColor(1);
      });
    };

    const parent = heading.closest("footer") || heading;
    parent.addEventListener("mousemove", handleMouseMove as EventListener, { passive: true });
    parent.addEventListener("mouseleave", handleMouseLeave as EventListener, { passive: true });

    return () => {
      parent.removeEventListener("mousemove", handleMouseMove as EventListener);
      parent.removeEventListener("mouseleave", handleMouseLeave as EventListener);
    };
  }, []);

  return headingRef;
}
