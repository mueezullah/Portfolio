"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useDirectionFill } from "@/lib/animations";
import {
  FiSun,
  FiMoon,
  FiHome,
  FiCode,
  FiBriefcase,
  FiMail,
  FiBook,
  FiTrendingUp,
  FiActivity,
  FiAward,
} from "react-icons/fi";

const navItems = [
  { label: "Home",       href: "#home",         icon: FiHome },
  { label: "Skills",     href: "#skills",       icon: FiCode },
  { label: "Work",       href: "#work",         icon: FiBriefcase },
  { label: "Experience", href: "#experience",   icon: FiTrendingUp },
  { label: "Certs",      href: "#certificates", icon: FiAward },
  { label: "Education",  href: "#education",    icon: FiBook },
  { label: "Activity",   href: "#activity",     icon: FiActivity },
  { label: "Contact",    href: "#contact",      icon: FiMail },
];

export function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const ctaRef = useDirectionFill<HTMLAnchorElement>();

  /* ── theme ── */
  const applyTheme = useCallback((dark: boolean) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", dark ? "dark" : "light");
    document.body.style.backgroundColor = dark ? "#09090b" : "#f8f7f3";
    document.body.style.color = dark ? "#ffffff" : "#171818";
    document.body.style.transition = "background-color 0.3s ease, color 0.3s ease";

    document.querySelectorAll("section").forEach((section) => {
      const id = section.id;
      if (dark) {
        if (id === "skills") {
          section.style.backgroundColor = "#121315";
        } else {
          section.style.backgroundColor = "#0a0a0a";
        }
        section.style.color = "#ffffff";
      } else {
        if (id === "activity") {
          section.style.backgroundColor = "#f4f3ed";
        } else {
          section.style.backgroundColor = "#f8f7f3";
        }
        section.style.color = "#171818";
      }
      section.style.transition = "background-color 0.3s ease, color 0.3s ease";
    });

    document
      .querySelectorAll("h1, h2, h3, h4, h5, h6, p, a, span")
      .forEach((el) => {
        if (el.getAttribute("data-no-theme") !== "true") {
          const computed = window.getComputedStyle(el);
          const isWhiteText =
            computed.color === "rgb(255, 255, 255)" ||
            el.classList.contains("text-white");
          const isLightText =
            computed.color.includes("rgb") &&
            el.classList.contains("text-zinc");
          if (isWhiteText || isLightText) {
            (el as HTMLElement).style.color = dark ? "#ffffff" : "#171818";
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

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    applyTheme(next);
  };

  /* ── active section via IntersectionObserver ── */
  useEffect(() => {
    const sectionIds = navItems.map((n) => n.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.15, rootMargin: "-64px 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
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

  return (
    <>
      {/* ── Desktop top navbar ── */}
      <header
        className="fixed left-0 top-0 z-50 w-full transition-transform duration-300 ease-out"
        style={{ transform: isVisible ? "translateY(0)" : "translateY(-110%)" }}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-10 md:py-5">
          {/* Logo */}
          <a
            href="#home"
            className="text-sm font-bold tracking-[0.16em] uppercase transition-colors duration-300 sm:text-base md:text-lg md:tracking-[0.2em] hover:text-[#f4d1a0]"
            style={{ color: isDark ? "#ffffff" : "#171818" }}
          >
            MUEEZ <span style={{ color: "#f4d1a0" }}>.</span>
          </a>

          {/* Centre nav pills */}
          <div
            className="hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md md:flex transition-all duration-300"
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
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "bg-[#f4d1a0] text-[#0a0a0a]"
                      : "hover:bg-white/8 hover:text-white"
                  }`}
                  style={{
                    color: isActive
                      ? "#0a0a0a"
                      : isDark
                      ? "#a1a1a1"
                      : "#6b6b6b",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="inline-flex items-center justify-center rounded-full border p-2 transition-all duration-300 sm:p-2.5 hover:bg-white/8"
              style={{
                borderColor: isDark
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(23,24,24,0.15)",
                color: isDark ? "#ffffff" : "#171818",
              }}
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {/* CTA with Direction-Aware Fill */}
            <a
              ref={ctaRef}
              href="#contact"
              className="relative overflow-hidden group inline-flex items-center rounded-full border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 sm:px-3.5 sm:py-2.5 sm:text-[9px] md:px-4 md:py-2 md:text-[10px] md:tracking-[0.2em]"
              style={{
                backgroundColor: isDark ? "#ffffff" : "#171818",
                color: isDark ? "#0a0a0a" : "#ffffff",
                borderColor: isDark
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(23,24,24,0.15)",
              }}
            >
              <span
                className="direction-fill-layer pointer-events-none absolute inset-0 rounded-full bg-[#f4d1a0]"
                aria-hidden="true"
              />
              <span className="relative z-10 transition-colors duration-200 group-hover:text-[#0a0a0a]">
                Let&apos;s talk
              </span>
            </a>
          </div>
        </nav>
      </header>

      {/* ── Mobile bottom nav ── */}
      <div
        className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:hidden transition-transform duration-300"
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
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300"
                style={{
                  color: isActive ? "#0a0a0a" : isDark ? "#f4f4f5" : "#171818",
                  backgroundColor: isActive ? "#f4d1a0" : "transparent",
                }}
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
