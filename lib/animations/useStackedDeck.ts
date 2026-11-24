"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

/**
 * Stacked Project Cards Hook.
 * On desktop (>= 1024px), monitors subsequent cards scrolling into the viewport
 * and smoothly counter-scales (scale 0.95) and dims (opacity overlay) preceding cards.
 */
export function useStackedDeck<T extends HTMLElement = HTMLDivElement>() {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Only on desktop screens with adequate viewport height and no reduced motion
      mm.add("(min-width: 1024px) and (min-height: 621px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".project-stacked-card", container);
        if (cards.length < 2) return;

        cards.forEach((card, index) => {
          if (index === cards.length - 1) return; // Last card doesn't get covered

          const nextCard = cards[index + 1];
          const overlay = card.querySelector<HTMLElement>(".card-dim-overlay");
          const innerShell = card.querySelector<HTMLElement>(".card-inner-shell");

          if (!nextCard || !innerShell) return;

          gsap.to(innerShell, {
            scale: 0.94,
            ease: MOTION.ease.linear,
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 25%",
              scrub: true,
            },
          });

          if (overlay) {
            gsap.to(overlay, {
              opacity: 0.45,
              ease: MOTION.ease.linear,
              scrollTrigger: {
                trigger: nextCard,
                start: "top 85%",
                end: "top 25%",
                scrub: true,
              },
            });
          }
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return containerRef;
}
