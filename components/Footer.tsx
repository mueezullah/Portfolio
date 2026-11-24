"use client";

import { useAtmosphere } from "@/lib/animations";
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight } from "react-icons/fi";

const navLinks: [string, string][] = [
  ["Home",        "#home"],
  ["Skills",      "#skills"],
  ["Work",        "#work"],
  ["Experience",  "#experience"],
  ["Certs",       "#certificates"],
  ["Education",   "#education"],
  ["Activity",    "#activity"],
  ["Contact",     "#contact"],
];

const socialLinks = [
  {
    href: "https://github.com/mueezullah",
    label: "GitHub",
    Icon: FiGithub,
  },
  {
    href: "https://linkedin.com/in/mueezullah",
    label: "LinkedIn",
    Icon: FiLinkedin,
  },
  {
    href: "mailto:mueezullahip8@gmail.com",
    label: "Email",
    Icon: FiMail,
  },
];

export function Footer() {
  useAtmosphere();

  return (
    <footer className="relative w-full min-h-screen overflow-hidden bg-white text-black flex flex-col justify-between">
      {/* ── thin top rule ── */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-10 flex-1 flex flex-col justify-between">

        {/* ══════════════════════════════════════
            PART 1 — Invitation headline block
        ══════════════════════════════════════ */}
        <div className="border-b border-black/10 py-10 sm:py-12 md:py-14">
          {/* overline */}
          <p className="mb-4 sm:mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-500">
            Available for new projects
          </p>

          {/* Big editorial headline */}
          <h2 className="font-outfit text-[11vw] font-black uppercase leading-[0.9] tracking-[-0.04em] text-black sm:text-[9vw] md:text-[8vw] lg:text-[7vw]">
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
          <p className="mt-8 max-w-md text-base font-light leading-7 text-zinc-500 sm:text-lg">
            Building thoughtful digital products and meaningful collaborations.
            If you have an idea — let&apos;s make it real.
          </p>

          {/* Primary email CTA */}
          <a
            href="mailto:mueezullahip8@gmail.com"
            className="group mt-10 inline-flex items-center gap-3 border-b border-black/25 pb-1 font-mono text-sm uppercase tracking-[0.2em] text-zinc-700 transition-colors duration-300 hover:border-[#c47e2a] hover:text-[#c47e2a] sm:text-base"
          >
            mueezullahip8@gmail.com
            <FiArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* ══════════════════════════════════════
            PART 2 — Bottom bar
        ══════════════════════════════════════ */}
        <div className="flex flex-col gap-10 py-10 sm:flex-row sm:items-center sm:justify-between sm:gap-6">

          {/* Left — name + copyright */}
          <div className="flex flex-col gap-1.5">
            <span className="font-outfit text-sm font-bold uppercase tracking-[0.18em] text-black">
              MUEEZ<span className="text-[#c47e2a]"> .</span>
            </span>
            <span className="font-mono text-[11px] text-zinc-500">
              © {new Date().getFullYear()} Mueez Ullah. All rights reserved.
            </span>
          </div>

          {/* Centre — bracketed nav */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-1 gap-y-2"
          >
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 transition-colors duration-200 hover:text-[#c47e2a]"
              >
                [{" "}{label}{" "}]
              </a>
            ))}
          </nav>

          {/* Right — social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? "_self" : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-black/[0.03] text-zinc-500 transition-all duration-300 hover:border-[#c47e2a]/50 hover:bg-[#c47e2a]/8 hover:text-[#c47e2a] hover:scale-110"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
