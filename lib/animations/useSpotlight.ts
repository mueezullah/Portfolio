"use client";

import { useEffect, useRef } from "react";

/**
 * High-performance cursor spotlight hook.
 * Sets CSS custom properties `--mx` and `--my` (in percentage: 0-100%) on the container
 * or child cards. Uses zero React state, runs on RAF, and is inert on touch devices.
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>(
  cardSelector = ".spotlight-card"
) {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Guard: disable on devices without fine pointer (touch)
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let rafId: number | null = null;
    let targetCard: HTMLElement | null = null;
    let relX = 50;
    let relY = 50;

    const updateCSS = () => {
      if (targetCard) {
        targetCard.style.setProperty("--mx", `${relX.toFixed(2)}%`);
        targetCard.style.setProperty("--my", `${relY.toFixed(2)}%`);
      }
      rafId = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const card = (e.target as HTMLElement)?.closest(cardSelector) as HTMLElement | null;
      if (!card) {
        targetCard = null;
        return;
      }

      targetCard = card;
      const rect = card.getBoundingClientRect();
      relX = ((e.clientX - rect.left) / rect.width) * 100;
      relY = ((e.clientY - rect.top) / rect.height) * 100;

      if (!rafId) {
        rafId = requestAnimationFrame(updateCSS);
      }
    };

    const handleMouseLeave = () => {
      if (targetCard) {
        targetCard.style.setProperty("--mx", "-100%");
        targetCard.style.setProperty("--my", "-100%");
      }
      targetCard = null;
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cardSelector]);

  return containerRef;
}
