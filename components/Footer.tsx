"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAtmosphere } from "@/lib/animations";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Footer() {
  useAtmosphere();

  const footerRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLSpanElement | null>(null);
  const rightRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const footerEl = footerRef.current;
    const containerEl = containerRef.current;
    const leftEl = leftRef.current;
    const rightEl = rightRef.current;

    if (!footerEl || !containerEl || !leftEl || !rightEl) return;

    // Push each half so its inner edge sits at the screen edge.
    // "Mueez" (left half): its right edge should start at x=0 (left screen edge),
    //   so translate it by -(its own width) from center.
    // "Ullah" (right half): its left edge should start at x=viewport (right screen edge),
    //   so translate it by +(its own width) from center.
    // We use the container width to ensure it works at any size.
    const getLeftOffset = () => {
      const containerW = containerEl.offsetWidth || window.innerWidth;
      // Half the container minus half of leftEl's natural left position from center
      // Simply push left half entirely off the left edge
      const leftW = leftEl.offsetWidth;
      const rightW = rightEl.offsetWidth;
      const totalW = leftW + rightW;
      const centerStart = (containerW - totalW) / 2; // left edge of "Mueez" when centered
      // Push it so its RIGHT edge is at x=0
      return centerStart + leftW;
    };

    const getRightOffset = () => {
      const containerW = containerEl.offsetWidth || window.innerWidth;
      const leftW = leftEl.offsetWidth;
      const rightW = rightEl.offsetWidth;
      const totalW = leftW + rightW;
      const centerEnd = (containerW - totalW) / 2 + totalW; // right edge of "Ullah" when centered
      // Push it so its LEFT edge is at containerW
      return containerW - centerEnd + rightW;
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const footerWrapper = footerEl.closest("[data-fixed-footer]") as HTMLElement | null;
      const contactEl = document.getElementById("contact");

      const syncFooterVisibility = (visible: boolean) => {
        if (!footerWrapper) return;
        footerWrapper.style.visibility = visible ? "visible" : "hidden";
        footerWrapper.style.pointerEvents = visible ? "auto" : "none";
      };

      if (footerWrapper && contactEl) {
        ScrollTrigger.create({
          trigger: contactEl,
          start: "top bottom",
          onEnter: () => syncFooterVisibility(true),
          onLeaveBack: () => syncFooterVisibility(false),
          onRefresh: () => {
            const rect = contactEl.getBoundingClientRect();
            syncFooterVisibility(rect.top <= window.innerHeight);
          },
        });
      } else if (footerWrapper) {
        syncFooterVisibility(true);
      }

      // Respect prefers-reduced-motion
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([leftEl, rightEl], { x: 0, opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The spacer div after the main content is what creates the scroll
        // runway to reveal this fixed footer. We use it as the trigger.
        // It's the last element: div.relative.z-0.h-screen (the runway spacer)
        const spacer = document.querySelector('[aria-hidden="true"].pointer-events-none.h-screen');

        // Also find contact as fallback
        const contactEl = document.getElementById("contact");

        // Detect if footer is inside a fixed container (peel-reveal layout)
        let isFixed = false;
        let parent: HTMLElement | null = footerEl;
        while (parent && parent !== document.body) {
          if (window.getComputedStyle(parent).position === "fixed") {
            isFixed = true;
            break;
          }
          parent = parent.parentElement;
        }

        let triggerTarget: Element;
        let triggerStart: string;
        let triggerEnd: string;

        if (isFixed && spacer) {
          // The spacer is the scroll runway that reveals the footer
          // Animation starts when the spacer enters the viewport (= contact
          // section's bottom edge reaches the viewport bottom) and finishes
          // right at the bottom of the page so scrolling back reacts immediately.
          triggerTarget = spacer;
          triggerStart = "top bottom";
          triggerEnd = "bottom bottom";
        } else if (contactEl) {
          triggerTarget = contactEl;
          triggerStart = "bottom bottom";
          triggerEnd = "bottom -80%";
        } else {
          triggerTarget = footerEl;
          triggerStart = "top bottom";
          triggerEnd = "top 20%";
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerTarget,
            start: triggerStart,
            end: triggerEnd,
            scrub: 0.15,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          leftEl,
          {
            x: () => -getLeftOffset(),
            opacity: 0.4,
          },
          {
            x: 0,
            opacity: 1,
            ease: "none",
          },
          0
        );

        tl.fromTo(
          rightEl,
          {
            x: () => getRightOffset(),
            opacity: 0.4,
          },
          {
            x: 0,
            opacity: 1,
            ease: "none",
          },
          0
        );
      });
    }, footerRef);

    // Refresh when web fonts finish loading
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    // Refresh if async sections above (e.g. contribution graphs) change page height
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });
      resizeObserver.observe(document.body);
    }

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#F4F4F4] text-[#1D1D1D] flex flex-col justify-between"
    >
      {/* ── thin top rule ── */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      {/* ══════════════════════════════════════
          PART 1 — Split Body: Left Image / Right Content
      ══════════════════════════════════════ */}
      <div className="relative flex-1 grid grid-cols-1 md:grid-cols-2 border-b border-black/10 min-h-0">
        {/* Left: Clean full-bleed image */}
        <div className="relative min-h-[260px] sm:min-h-[340px] md:min-h-0 w-full overflow-hidden bg-[#EAEAEA]">
          <Image
            src="/Mueez.jpeg"
            alt="Mueez Ullah"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Right: Editorial invitation headline */}
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 md:px-12 lg:px-16">
          <h2 className="font-outfit text-[11.5vw] font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#1D1D1D] sm:text-[8.5vw] md:text-[5.4vw] lg:text-[5.2vw]">
            Skip the
            <br />
            Hesitation.
            <br />
            Come{" "}
            <span className="font-serif-italic font-normal italic normal-case tracking-normal">
              Say hi.
            </span>
          </h2>
        </div>
      </div>

      {/* Copyright row below the divider line, above Mueez Ullah */}
      <div className="flex w-full justify-end px-6 pt-3 pb-1 sm:px-10 md:px-12 lg:px-16">
        <p className="font-outfit text-sm sm:text-base font-light leading-relaxed text-zinc-500">
          &copy; {new Date().getFullYear()} Mueez Ullah. All rights reserved.
        </p>
      </div>

      {/* ══════════════════════════════════════
          Bottom Big Name Animation
      ══════════════════════════════════════ */}
      <div
        ref={containerRef}
        aria-label="Mueez Ullah"
        className="relative w-full overflow-hidden flex items-end justify-center select-none mt-auto pt-2"
      >
        <div className="flex items-center justify-center gap-[0.18em] whitespace-nowrap leading-[0.82] font-outfit font-black uppercase tracking-[-0.04em] text-[clamp(2.25rem,11vw,11rem)] text-[#1D1D1D] px-2">
          <span
            ref={leftRef}
            aria-hidden="true"
            className="inline-block will-change-transform"
          >
            Mueez
          </span>
          <span
            ref={rightRef}
            aria-hidden="true"
            className="inline-block will-change-transform"
          >
            Ullah
          </span>
        </div>
      </div>
    </footer>
  );
}
