"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useDirectionFill } from "@/lib/animations";
import { ResumeModal } from "@/components/ResumeModal";
import {
  FiHome,
  FiCode,
  FiBriefcase,
  FiMail,
  FiBook,
  FiTrendingUp,
  FiActivity,
  FiFileText,
} from "react-icons/fi";

const navItems = [
  { label: "Home",       href: "#home",         icon: FiHome },
  { label: "Skills",     href: "#skills",       icon: FiCode },
  { label: "Work",       href: "#work",         icon: FiBriefcase },
  { label: "Experience", href: "#experience",   icon: FiTrendingUp },
  // { label: "Certs",      href: "#certificates", icon: FiAward },
  { label: "Education",  href: "#education",    icon: FiBook },
  { label: "Activity",   href: "#activity",     icon: FiActivity },
  { label: "Contact",    href: "#contact",      icon: FiMail },
];

export function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [isOverLight, setIsOverLight] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const lastScrollY = useRef(0);
  const ctaRef = useDirectionFill<HTMLAnchorElement>();

  /* ── theme ── */
  const applyTheme = useCallback((dark: boolean) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", dark ? "dark" : "light");
    document.body.style.backgroundColor = dark ? "#09090b" : "#f8f7f3";
    document.body.style.color = dark ? "#ffffff" : "#1D1D1D";
    document.body.style.transition = "background-color 0.3s ease, color 0.3s ease";

    document.querySelectorAll("section").forEach((section) => {
      section.style.backgroundColor = "transparent";
      section.style.color = dark ? "#ffffff" : "#1D1D1D";
      section.style.transition = "color 0.3s ease";
    });

    document
      .querySelectorAll("h1, h2, h3, h4, h5, h6, p, a, span")
      .forEach((el) => {
        if (
          el.getAttribute("data-no-theme") !== "true" &&
          !el.closest("[data-site-navbar]")
        ) {
          const computed = window.getComputedStyle(el);
          const isWhiteText =
            computed.color === "rgb(255, 255, 255)" ||
            el.classList.contains("text-white");
          const isLightText =
            computed.color.includes("rgb") &&
            el.classList.contains("text-zinc");
          if (isWhiteText || isLightText) {
            (el as HTMLElement).style.color = dark ? "#ffffff" : "#1D1D1D";
          }
        }
      });
  }, []);

  /* ── initial theme ── */
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved ? saved === "dark" : true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDark(dark);
    applyTheme(dark);
  }, [applyTheme]);

  /* ── active section via deterministic scroll-line tracking ── */
  useEffect(() => {
    const sectionIds = navItems.map((n) => n.href.replace("#", ""));
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const triggerY = window.innerHeight * 0.35;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);

      const navMidY = 28;
      const workEl = document.getElementById("work");
      const contactEl = document.getElementById("contact");
      const overWork = workEl
        ? (() => {
            const r = workEl.getBoundingClientRect();
            return r.top <= navMidY && r.bottom >= navMidY;
          })()
        : false;
      const overFooter = contactEl
        ? contactEl.getBoundingClientRect().bottom <= navMidY
        : false;

      setIsOverLight(overWork || overFooter);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  /* ── hide/show on scroll ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setIsVisible(true);
      } else if (y > lastScrollY.current + 12) {
        setIsVisible(false);
      } else if (y < lastScrollY.current - 8) {
        setIsVisible(true);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useDarkInk = isOverLight || !isDark;

  return (
    <>
      {/* ── Fixed MUEEZ logo with mix-blend-difference (auto-inverts per pixel over dark/white) ── */}
      <div
        data-site-navbar
        className="pointer-events-none fixed left-0 top-0 z-[51] w-full mix-blend-difference transition-transform duration-300 ease-out"
        style={{ transform: isVisible ? "translateY(0)" : "translateY(-110%)" }}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center px-4 py-3.5 sm:px-6 md:px-10 md:py-4">
          <div className="flex h-[38px] items-center md:h-[46px]">
            <a
              href="#home"
              aria-label="Mueez — Back to top"
              className="pointer-events-auto inline-flex items-center text-white transition-colors duration-300 hover:text-[#f4d1a0]"
            >
              <svg
                viewBox="0 0 160 26"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-auto sm:h-[18px] md:h-5"
                aria-hidden="true"
              >
                {/* M */}
                <path d="M0 25V1H5.2L14 13L22.8 1H28V25H24.2V7.5L15.6 19H12.4L3.8 7.5V25H0Z" />
                {/* U */}
                <path d="M36 1H39.8V19L42.5 21.4H55.5L58.2 19V1H62V20.5L57.5 25H40.5L36 20.5V1Z" />
                {/* E */}
                <path d="M74.5 1H94V4.6H71.2L74.5 1Z" />
                <path d="M70 7H73.8V21.4H94V25H73.5L70 21.5V7Z" />
                <path d="M77 11.2H91V14.8H79.5L77 11.2Z" />
                {/* E */}
                <path d="M106.5 1H126V4.6H103.2L106.5 1Z" />
                <path d="M102 7H105.8V21.4H126V25H105.5L102 21.5V7Z" />
                <path d="M109 11.2H123V14.8H111.5L109 11.2Z" />
                {/* Z */}
                <path d="M134 1H158L154.5 4.6H134V1Z" />
                <path d="M153 6.8H157.8L138.8 21.4H134L153 6.8Z" />
                <path d="M137.5 21.4H158V25H134L137.5 21.4Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── Desktop top navbar ── */}
      <header
        data-site-navbar
        className="fixed left-0 top-0 z-50 w-full transition-all duration-300 ease-out"
        style={{ transform: isVisible ? "translateY(0)" : "translateY(-110%)" }}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 md:px-10 md:py-4">
          {/* 1. Left spacer matching the fixed blend-mode MUEEZ logo */}
          <div className="flex h-[38px] flex-1 items-center md:h-[46px]" aria-hidden="true" />

          {/* 2. Center: nav links */}
          <div className="hidden shrink-0 justify-center md:flex">
            <div
              className="flex items-center gap-1 rounded-xl border px-2 py-1.5 backdrop-blur-md transition-all duration-300"
              style={{
                borderColor: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(23,24,24,0.1)",
                backgroundColor: isDark
                  ? "rgba(15,15,15,0.75)"
                  : "rgba(255,255,255,0.75)",
              }}
            >
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveSection(id)}
                    className={`rounded-full px-3.5 py-1.5 text-[14px] font-bold tracking-[-0.01em] transition-all duration-300 ${
                      isActive
                        ? "bg-[#f4d1a0] text-[#1D1D1D]"
                        : isDark
                          ? "text-zinc-300 hover:bg-white/8 hover:text-white"
                          : "text-zinc-600 hover:bg-black/5 hover:text-[#1D1D1D]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* 3. Right: Resume and Contact buttons only */}
          <div className="flex flex-1 items-center justify-end gap-2.5">
            {/* Resume Showcase Button */}
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className={`group inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[14px] font-bold tracking-[-0.01em] transition-all duration-300 cursor-pointer ${
                useDarkInk
                  ? "hover:border-[#1D1D1D] hover:bg-[#1D1D1D] hover:text-[#f4d1a0]"
                  : "hover:border-[#f4d1a0] hover:bg-[#f4d1a0]/15 hover:text-[#f4d1a0]"
              }`}
              style={{
                borderColor: useDarkInk
                  ? "rgba(29,29,29,0.25)"
                  : "rgba(244, 209, 160,0.35)",
                backgroundColor: useDarkInk
                  ? "rgba(29,29,29,0.06)"
                  : "rgba(244, 209, 160,0.08)",
                color: useDarkInk ? "#1D1D1D" : "#f4d1a0",
              }}
              aria-label="Open interactive resume"
            >
              <FiFileText size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>Resume</span>
            </button>

            {/* Contact CTA with Direction-Aware Fill */}
            <a
              ref={ctaRef}
              href="#contact"
              className="relative overflow-hidden group inline-flex items-center rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] transition-all duration-300 sm:px-4 sm:py-2.5 sm:text-[10px] md:px-5 md:py-2.5 md:text-[11px] md:tracking-[0.2em]"
              style={{
                backgroundColor: useDarkInk ? "#1D1D1D" : "#ffffff",
                color: useDarkInk ? "#ffffff" : "#1D1D1D",
                borderColor: useDarkInk
                  ? "rgba(113,113,122,0.45)"
                  : "rgba(161,161,170,0.5)",
              }}
            >
              <span
                className="direction-fill-layer pointer-events-none absolute inset-0 rounded-full bg-[#f4d1a0]"
                aria-hidden="true"
              />
              <span className="relative z-10 transition-colors duration-200 group-hover:text-[#1D1D1D]">
                Contact
              </span>
            </a>
          </div>
        </nav>
      </header>

      {/* ── Mobile bottom nav ── */}
      <div
        data-site-navbar
        className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:hidden transition-all duration-300"
        style={{ transform: isVisible ? "translateY(0)" : "translateY(120%)" }}
      >
        <div
          className="flex items-center gap-1 rounded-full border px-1.5 py-1.5 shadow-xl backdrop-blur-md"
          style={{
            borderColor: isDark
              ? "rgba(255,255,255,0.12)"
              : "rgba(23,24,24,0.12)",
            backgroundColor: isDark
              ? "rgba(15,15,15,0.88)"
              : "rgba(255,255,255,0.88)",
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveSection(id)}
                aria-label={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300"
                style={{
                  color: isActive ? "#1D1D1D" : isDark ? "#f4f4f5" : "#1D1D1D",
                  backgroundColor: isActive ? "#f4d1a0" : "transparent",
                }}
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>

      {/* ── Interactive Resume Showcase Modal ── */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
}
