"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-Drawn SVG Timeline Hook with Node Ignition.
 * Draws an SVG stroke via stroke-dashoffset and triggers an ignition burst
 * as the stroke reaches each milestone node.
 */
export function useTimelineLaser<T extends HTMLElement = HTMLElement>() {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const path = container.querySelector<SVGPathElement>(".timeline-svg-path");
        if (path) {
          gsap.set(path, { strokeDashoffset: 0 });
        }
        container.querySelectorAll(".timeline-ignite-node").forEach((node) => {
          gsap.set(node, { opacity: 1, scale: 1 });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const path = container.querySelector<SVGPathElement>(".timeline-svg-path");
        const nodes = container.querySelectorAll<HTMLElement>(".timeline-ignite-node");

        if (path) {
          const spineTrigger = path.parentElement || container;
          const getLength = () => path.getTotalLength() || 1000;

          gsap.set(path, {
            strokeDasharray: () => getLength(),
            strokeDashoffset: () => getLength(),
          });

          gsap.to(path, {
            strokeDashoffset: 0,
            ease: MOTION.ease.linear,
            scrollTrigger: {
              trigger: spineTrigger,
              start: "top 60%",
              end: "bottom 55%",
              scrub: 0.6,
              invalidateOnRefresh: true,
              onRefresh: () => {
                gsap.set(path, { strokeDasharray: getLength() });
              },
            },
          });
        }

        // Ignite each node when the timeline reaches its vertical position
        nodes.forEach((node) => {
          ScrollTrigger.create({
            trigger: node,
            start: "top 65%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                node,
                { scale: 0.6, opacity: 0.3 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: MOTION.duration.fast,
                  ease: MOTION.ease.spring,
                }
              );

              // Flash glow effect on node indicator
              const glow = node.querySelector<HTMLElement>(".node-glow");
              if (glow) {
                gsap.fromTo(
                  glow,
                  { scale: 0.5, opacity: 0 },
                  {
                    scale: 1.8,
                    opacity: 0.8,
                    duration: 0.4,
                    yoyo: true,
                    repeat: 1,
                    ease: MOTION.ease.out,
                  }
                );
              }
            },
          });
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return containerRef;
}
