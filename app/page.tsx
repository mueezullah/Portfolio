import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ActivitySection } from "@/components/sections/ActivitySection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <main className="bg-[#09090b] text-white">
        <Navbar />

        <div id="home">
          <HeroSection />
        </div>

        <section
          id="about"
          className="relative min-h-screen bg-[#121315] px-6 py-24 md:px-10 flex items-center"
        >
          <div className="mx-auto max-w-[1200px] w-full">
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#f4d1a0]">
                  About
                </p>
                <h2 className="text-4xl font-semibold tracking-[-0.06em] text-white md:text-6xl">
                  Thoughtful products,{" "}
                  <br className="hidden md:block" />
                  built for people.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-zinc-300 md:text-lg">
                I&apos;m Mueez Ullah — a Full-Stack Developer and final-year
                Computer Science student at Qurtuba University (CGPA 3.89),
                passionate about architecting robust backends and crafting
                high-performance, compelling web applications.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                [
                  "Full-Stack Web Dev",
                  "Building scalable web apps with React, Next.js, Node.js, and PostgreSQL — from API to polished UI.",
                ],
                [
                  "UI/UX & Design Systems",
                  "Crafting elegant, accessible interfaces with Tailwind CSS, Shadcn UI, and modern design principles.",
                ],
                [
                  "DevOps & Cloud",
                  "Deploying containerised apps via Docker, CI/CD pipelines, AWS Serverless, and Nginx.",
                ],
              ].map(([title, text]) => (
                <article
                  key={title}
                  className="rounded-[28px] border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <div className="mb-5 h-12 w-12 rounded-full bg-[#f4d1a0]" />
                  <h3 className="mb-3 text-2xl font-medium text-white">
                    {title}
                  </h3>
                  <p className="text-base leading-7 text-zinc-300">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div id="skills">
          <SkillsSection />
        </div>

        <ProjectsSection />

        <MarqueeSection />

        <ExperienceSection />

        <ActivitySection />

        <EducationSection />

        <div id="contact">
          <ContactSection />
        </div>

        <footer className="relative overflow-hidden bg-[#09090b] px-4 pb-8 pt-16 text-white sm:px-6 md:px-8">
          <div className="mx-auto flex min-h-[24vh] w-full max-w-360 flex-col items-start justify-end gap-8 border-t border-white/10 pt-6 md:flex-row md:items-end md:justify-between md:gap-16">
            <h2 className="whitespace-nowrap text-left font-outfit text-[7vw] font-black uppercase leading-none tracking-[-0.05em] text-white sm:text-[8vw] md:text-[9vw]">
              Mueez Ullah
            </h2>

            <div className="flex w-full max-w-sm flex-col gap-8 pb-2 md:w-auto md:items-end md:text-right">
              <p className="max-w-xs text-sm leading-6 text-zinc-400">
                Available for thoughtful digital products and meaningful
                collaborations.
              </p>
              <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300">
                <a
                  href="#home"
                  className="transition-colors hover:text-[#f4d1a0]"
                >
                  Home
                </a>
                <a
                  href="#experience"
                  className="transition-colors hover:text-[#f4d1a0]"
                >
                  Experience
                </a>
                <a
                  href="#activity"
                  className="transition-colors hover:text-[#f4d1a0]"
                >
                  Activity
                </a>
                <a
                  href="#education"
                  className="transition-colors hover:text-[#f4d1a0]"
                >
                  Education
                </a>
                <a
                  href="#contact"
                  className="transition-colors hover:text-[#f4d1a0]"
                >
                  Contact
                </a>
              </nav>
              <p className="text-xs text-zinc-500">© 2026 Mueez Ullah</p>
            </div>
          </div>
        </footer>
      </main>
      <ScrollToTop />
    </>
  );
}
