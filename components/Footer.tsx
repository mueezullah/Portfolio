"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAtmosphere } from "@/lib/animations";
import { FiArrowUpRight } from "react-icons/fi";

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
          // just before the bottom of the spacer reaches the viewport bottom.
          triggerTarget = spacer;
          triggerStart = "top bottom";
          triggerEnd = "95% bottom";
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
            scrub: 0.8,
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
            ease: "power2.out",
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
            ease: "power2.out",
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

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10">
        {/* ══════════════════════════════════════
            PART 1 — Invitation headline block
        ══════════════════════════════════════ */}
        <div className="border-b border-black/10 py-8 sm:py-10 md:py-12">
          {/* overline */}
          <p className="mb-4 sm:mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-500">
            Available for new projects
          </p>

          {/* Big editorial headline */}
          <h2 className="font-outfit text-[11vw] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#1D1D1D] sm:text-[9vw] md:text-[8vw] lg:text-[7vw]">
            Skip the
            <br />
            <span className="text-[#c47e2a]">Hesitation.</span>
            <br />
            Come{" "}
            <span className="font-serif-italic font-normal italic normal-case tracking-normal">
              Say hi.
            </span>
          </h2>

          {/* Sub-copy */}
          <p className="mt-6 sm:mt-8 max-w-md text-base font-light leading-7 text-zinc-500 sm:text-lg">
            Building thoughtful digital products and meaningful collaborations.
            If you have an idea — let&apos;s make it real.
          </p>

          {/* Primary email CTA */}
          <a
            href="mailto:mueezullahip8@gmail.com"
            className="group mt-8 sm:mt-10 inline-flex items-center gap-3 border-b border-black/25 pb-1 font-mono text-sm uppercase tracking-[0.2em] text-zinc-700 transition-colors duration-300 hover:border-[#f4d1a0] hover:text-[#f4d1a0] sm:text-base"
          >
            mueezullahip8@gmail.com
            <FiArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

      </div>

      {/* ══════════════════════════════════════
          Bottom Big Name Animation
      ══════════════════════════════════════ */}
      <div
        ref={containerRef}
        aria-label="Mueez Ullah"
        className="relative w-full overflow-hidden flex items-end justify-center select-none mt-auto pt-2"
      >
        <div className="flex items-center justify-center gap-[0.18em] whitespace-nowrap leading-[0.82] font-outfit font-black uppercase tracking-[-0.04em] text-[clamp(2.5rem,12.2vw,12.5rem)] text-[#1D1D1D] px-2">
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
