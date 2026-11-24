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
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          1. FIXED FOOTER (stays stuck at the bottom in the background)
             Revealed as the dark website above it scrolls away.
      ───────────────────────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 w-full min-h-screen z-0 bg-white">
        <Footer />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN WEBSITE (till contact):
             Scrolls UP naturally over the fixed footer, casting a
             shadow as it peels away to reveal the white footer.
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 bg-[#09090b] text-white shadow-[0_35px_80px_rgba(0,0,0,0.95)]">
        <Navbar />

        <main>
          {/* 1. Hero */}
          <div id="home">
            <HeroSection />
          </div>

          {/* 2. Skills */}
          <div id="skills" className="scroll-mt-24">
            <SkillsSection />
          </div>

          {/* 3. Projects */}
          <ProjectsSection />

          {/* 4. Marquee divider */}
          <MarqueeSection />

          {/* 5. Experience */}
          <ExperienceSection />

          {/* 6. Certificates */}
          <CertificatesSection />

          {/* 7. Education */}
          <EducationSection />

          {/* 8. Activity */}
          <ActivitySection />

          {/* 9. Contact */}
          <ContactSection />
        </main>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. SCROLL RUNWAY SPACER:
             Provides the scroll distance for the website to scroll up
             and fully reveal the stuck white footer section.
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-0 h-screen pointer-events-none" aria-hidden="true" />

      <ScrollToTop />
    </>
  );
}
