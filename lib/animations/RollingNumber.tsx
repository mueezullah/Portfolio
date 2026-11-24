"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

interface RollingNumberProps {
  value: string | number;
  className?: string;
  digitClassName?: string;
}

export function RollingNumber({
  value,
  className = "",
  digitClassName = "",
}: RollingNumberProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const chars = String(value).split("");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        el.querySelectorAll<HTMLElement>(".rolling-digit-track").forEach((track) => {
          const target = Number(track.dataset.digit);
          if (!isNaN(target)) {
            gsap.set(track, { y: `${-target * 10}%` });
          }
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tracks = el.querySelectorAll<HTMLElement>(".rolling-digit-track");
        if (!tracks.length) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            tracks.forEach((track, i) => {
              const target = Number(track.dataset.digit);
              if (isNaN(target)) return;

              gsap.fromTo(
                track,
                { y: "0%" },
                {
                  y: `${-target * 10}%`,
                  duration: MOTION.duration.counter,
                  delay: i * MOTION.counter.staggerDelay,
                  ease: MOTION.ease.out,
                }
              );
            });
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, [value]);

  return (
    <span
      ref={containerRef}
      className={`inline-flex items-baseline overflow-hidden leading-none select-none ${className}`}
      aria-label={String(value)}
    >
      {chars.map((char, idx) => {
        const num = Number(char);
        const isDigit = !isNaN(num) && char !== " ";

        if (!isDigit) {
          return (
            <span key={idx} className={digitClassName}>
              {char}
            </span>
          );
        }

        return (
          <span
            key={idx}
            className="inline-block overflow-hidden h-[1.15em] relative"
            aria-hidden="true"
          >
            <span
              className="rolling-digit-track flex flex-col will-change-transform"
              data-digit={num}
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className={`h-[1.15em] flex items-center justify-center ${digitClassName}`}
                >
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
