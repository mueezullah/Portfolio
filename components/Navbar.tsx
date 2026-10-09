"use client";

import { useEffect, useState } from "react";
import {
  FiSun,
  FiMoon,
  FiHome,
  FiUser,
  FiCode,
  FiBriefcase,
  FiMail,
  FiBook,
  FiTrendingUp,
  FiActivity,
} from "react-icons/fi";

const navItems = [
  { label: "Home", href: "#home", icon: FiHome },
  { label: "About", href: "#about", icon: FiUser },
  { label: "Skills", href: "#skills", icon: FiCode },
  { label: "Work", href: "#work", icon: FiBriefcase },
  { label: "Experience", href: "#experience", icon: FiTrendingUp },
  { label: "Activity", href: "#activity", icon: FiActivity },
  { label: "Education", href: "#education", icon: FiBook },
  { label: "Contact", href: "#contact", icon: FiMail },
];

export function Navbar() {
  const [isDark, setIsDark] = useState(true);

  const applyTheme = (dark: boolean) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", dark ? "dark" : "light");

    document.body.style.backgroundColor = dark ? "#09090b" : "#f8f7f3";
    document.body.style.color = dark ? "#ffffff" : "#171818";
    document.body.style.transition =
      "background-color 0.3s ease, color 0.3s ease";

    // Update all sections with data attributes for styling
    document.querySelectorAll("section").forEach((section) => {
      const sectionId = section.id;

      if (dark) {
        // Dark mode colors
        if (sectionId === "about" || sectionId === "skills") {
          section.style.backgroundColor = "#121315";
        } else if (sectionId === "activity") {
          section.style.backgroundColor = "#09090b";
        } else if (sectionId === "contact") {
          section.style.backgroundColor = "#0a0a0a";
        } else {
          section.style.backgroundColor = "#0a0a0a";
        }
        section.style.color = "#ffffff";
      } else {
        // Light mode colors
        if (sectionId === "about") {
          section.style.backgroundColor = "#f3f1eb";
        } else if (sectionId === "activity") {
          section.style.backgroundColor = "#f4f3ed";
        } else {
          section.style.backgroundColor = "#f8f7f3";
        }
        section.style.color = "#171818";
      }

      section.style.transition = "background-color 0.3s ease, color 0.3s ease";
    });

    // Update text colors in all elements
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
  };

  useEffect(() => {
    // Check localStorage or system preference
    const savedTheme = localStorage.getItem("theme");
    const isDarkTheme = savedTheme ? savedTheme === "dark" : true;
    applyTheme(isDarkTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    applyTheme(newTheme);
  };

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 md:px-10 md:py-5">
          <a
            href="#home"
            className="text-sm font-bold tracking-[0.16em] uppercase transition-colors duration-300 sm:text-base md:text-lg md:tracking-[0.2em]"
            style={{ color: isDark ? "#ffffff" : "#171818" }}
          >
            MUEEZ <span style={{ color: "#f4d1a0" }}>.</span>
          </a>

          <div
            className="hidden items-center gap-8 rounded-full border px-5 py-2 backdrop-blur-md md:flex transition-all duration-300"
            style={{
              borderColor: isDark
                ? "rgba(255,255,255,0.1)"
                : "rgba(23,24,24,0.1)",
              backgroundColor: isDark
                ? "rgba(255,255,255,0.05)"
                : "rgba(23,24,24,0.05)",
            }}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 hover:text-white"
                style={{ color: isDark ? "#a1a1a1" : "#6b6b6b" }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <button
              onClick={toggleTheme}
              className="inline-flex items-center justify-center rounded-full border p-2 transition-all duration-300 sm:p-2.5 md:p-2"
              style={{
                borderColor: isDark
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(23,24,24,0.15)",
                color: isDark ? "#ffffff" : "#171818",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(23,24,24,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
              aria-label="Toggle theme"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-0.5 sm:px-3.5 sm:py-2.5 sm:text-[9px] md:px-4 md:py-2 md:text-[10px] md:tracking-[0.2em]"
              style={{
                backgroundColor: isDark ? "#ffffff" : "#171818",
                color: isDark ? "#0a0a0a" : "#ffffff",
                borderColor: isDark
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(23,24,24,0.15)",
              }}
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </header>

      <div className="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:hidden">
        <div
          className="flex items-center gap-1.5 rounded-full border px-1.5 py-1.5 shadow-lg backdrop-blur-md sm:gap-2"
          style={{
            borderColor: isDark
              ? "rgba(255,255,255,0.12)"
              : "rgba(23,24,24,0.12)",
            backgroundColor: isDark
              ? "rgba(15,15,15,0.82)"
              : "rgba(255,255,255,0.8)",
          }}
        >
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 sm:h-10 sm:w-10"
                style={{
                  color: isDark ? "#f4f4f5" : "#171818",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = isDark
                    ? "rgba(255,255,255,0.08)"
                    : "rgba(23,24,24,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                <Icon size={16} className="sm:h-[18px] sm:w-[18px]" />
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
