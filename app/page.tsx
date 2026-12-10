import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
// import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ActivitySection } from "@/components/sections/ActivitySection";
import { EducationSection } from "@/components/sections/EducationSection";
import { Footer } from "@/components/Footer";
import { InteractiveDotGrid } from "@/components/InteractiveDotGrid";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SmoothScroll } from "@/components/SmoothScroll";

function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-gradient-to-r from-transparent via-[#f4d1a0]/35 to-transparent ${className}`}
    />
  );
}

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <SmoothScroll />
      {/* ─────────────────────────────────────────────────────────────
          1. FIXED HERO (stays fixed at the top behind the page)
             Plays its scroll animation over the 220vh runway, then
             stays fixed while Skills & the rest of the site glide
             up over it.
      ───────────────────────────────────────────────────────────── */}
      <div
        data-fixed-hero
        className="fixed top-0 left-0 w-full h-screen z-[1] bg-[var(--bg)] transition-colors duration-300"
      >
        {/* Fixed dot-grid background behind Hero */}
        <InteractiveDotGrid className="absolute inset-0 z-0" />
        <HeroSection />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. FIXED FOOTER (stays stuck at the bottom in the background)
             Hidden until the user reaches the Contact section so it
             never peeks through near the top; revealed as the dark
             website above it scrolls away.
      ───────────────────────────────────────────────────────────── */}
      <div
        data-fixed-footer
        className="fixed bottom-0 left-0 w-full min-h-screen z-0 bg-[#F4F4F4] invisible pointer-events-none"
      >
        <Footer />
      </div>

      <Navbar />

      {/* ─────────────────────────────────────────────────────────────
          3. HERO SCROLL RUNWAY SPACER:
             220vh for the Hero animation + 100vh for Skills to glide
             up over the completed Hero section. Also serves as #home
             anchor at y=0 for navigation & active-section tracking.
      ───────────────────────────────────────────────────────────── */}
      <div
        id="home"
        data-hero-runway
        className="relative z-0 h-[250vh] pointer-events-none"
      />

      {/* ─────────────────────────────────────────────────────────────
          4. MAIN WEBSITE (Skills -> Contact):
             Scrolls UP over the fixed Hero section and peels away
             at the bottom to reveal Footer.
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 bg-[var(--bg)] text-[var(--foreground)] transition-colors duration-300">
        {/* Fixed dot-grid background texture — clipped to this wrapper so it stays fixed on scroll */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ clipPath: "inset(0)" }}
        >
          <InteractiveDotGrid className="fixed inset-0" />
        </div>
        <main className="relative z-10">
          {/* 2. Marquee scroller */}
          <MarqueeSection />

          <SectionDivider />

          {/* 3. Skills */}
          <SkillsSection />

          {/* 4. Projects */}
          <ProjectsSection />

          {/* 5. Experience */}
          <ExperienceSection />

          {/* 6. Certificates */}
          {/* <CertificatesSection /> */}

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
