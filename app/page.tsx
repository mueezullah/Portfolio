import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ActivitySection } from "@/components/sections/ActivitySection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <main className="bg-[#09090b] text-white">
        <Navbar />

        {/* ─── Hero ─── */}
        <div id="home">
          <HeroSection />
        </div>

        {/* ─── Skills ─── */}
        <div id="skills">
          <SkillsSection />
        </div>

        {/* ─── Projects ─── */}
        <ProjectsSection />

        {/* ─── Marquee ─── */}
        <MarqueeSection />

        {/* ─── Experience ─── */}
        <ExperienceSection />

        {/* ─── Certificates (NEW) ─── */}
        <CertificatesSection />

        {/* ─── Activity ─── */}
        <ActivitySection />

        {/* ─── Education ─── */}
        <EducationSection />

        {/* ─── Contact ─── */}
        <ContactSection />

        {/* ─── Footer ─── */}
        <footer className="relative overflow-hidden bg-[#09090b] px-4 pb-10 pt-20 text-white sm:px-6 md:px-8">
          {/* Top gradient line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f4d1a0]/30 to-transparent" />

          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute bottom-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-[#f4d1a0]/3 blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-7xl">
            {/* Main footer row */}
            <div className="flex min-h-[22vh] w-full flex-col items-start justify-end gap-8 border-t border-white/[0.07] pt-8 md:flex-row md:items-end md:justify-between md:gap-16">
              {/* Big name */}
              <div>
                <h2 className="whitespace-nowrap text-left font-outfit text-[7vw] font-black uppercase leading-none tracking-[-0.05em] text-white sm:text-[8vw] md:text-[8vw]">
                  Mueez Ullah
                </h2>
                <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-500">
                  Available for thoughtful digital products and meaningful
                  collaborations.
                </p>
              </div>

              {/* Nav + copyright */}
              <div className="flex w-full max-w-sm flex-col gap-6 pb-2 md:w-auto md:items-end md:text-right">
                <nav
                  aria-label="Footer navigation"
                  className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400"
                >
                  {[
                    ["Home", "#home"],
                    ["Work", "#work"],
                    ["Experience", "#experience"],
                    ["Certificates", "#certificates"],
                    ["Activity", "#activity"],
                    ["Education", "#education"],
                    ["Contact", "#contact"],
                  ].map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      className="transition-colors hover:text-[#f4d1a0]"
                    >
                      {label}
                    </a>
                  ))}
                </nav>

                {/* Social icons */}
                <div className="flex items-center gap-3 md:justify-end">
                  {[
                    {
                      href: "https://github.com/mueezullah",
                      label: "GitHub",
                      icon: "GH",
                    },
                    {
                      href: "https://linkedin.com/in/mueezullah",
                      label: "LinkedIn",
                      icon: "in",
                    },
                    {
                      href: "mailto:mueezullahip8@gmail.com",
                      label: "Email",
                      icon: "@",
                    },
                  ].map(({ href, label, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto") ? "_self" : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[11px] font-bold text-zinc-400 transition-all duration-300 hover:border-[#f4d1a0]/40 hover:bg-[#f4d1a0]/10 hover:text-[#f4d1a0] hover:scale-110"
                    >
                      {icon}
                    </a>
                  ))}
                </div>

                <p className="text-xs text-zinc-600">
                  © {new Date().getFullYear()} Mueez Ullah. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <ScrollToTop />
    </>
  );
}
