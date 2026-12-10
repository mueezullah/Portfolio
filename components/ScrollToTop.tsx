"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    let rafId: number | null = null;

    const updateState = () => {
      rafId = null;
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setIsVisible(window.scrollY > 300);

      const btnMidY = window.innerHeight - (mobile ? 100 : 56);
      const workEl = document.getElementById("work");
      const contactEl = document.getElementById("contact");

      const overWork = workEl
        ? (() => {
            const r = workEl.getBoundingClientRect();
            return r.top <= btnMidY && r.bottom >= btnMidY;
          })()
        : false;
      const overFooter = contactEl
        ? contactEl.getBoundingClientRect().bottom <= btnMidY
        : false;

      setIsOverLight(overWork || overFooter);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateState);
    };

    updateState();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className={`fixed z-40 inline-flex items-center justify-center rounded-full border transition-all duration-300 hover:scale-110 hover:border-[#f4d1a0] hover:bg-[#f4d1a0] hover:text-[#1D1D1D] active:scale-95 cursor-pointer ${
            isMobile ? "bottom-20 right-4 h-10 w-10 p-0 shadow-lg" : "bottom-8 right-8 h-12 w-12 p-3 shadow-lg"
          } ${
            isOverLight
              ? "border-[#1D1D1D]/20 bg-[#1D1D1D] text-white"
              : "border-white/20 bg-white text-[#1D1D1D]"
          }`}
          aria-label="Scroll to top"
        >
          <FiArrowUp size={isMobile ? 14 : 24} />
        </button>
      )}
    </>
  );
}
