import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      {/* <LoadingScreen /> */}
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
                  Thoughtful products, built for people.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-zinc-300 md:text-lg">
                I design and build polished experiences that feel cinematic,
                clear, and memorable across product, brand, and interaction
                design.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                [
                  "Brand systems",
                  "Clear visual direction and consistency across digital touchpoints.",
                ],
                [
                  "UI/UX design",
                  "Elegant interfaces crafted around usability, rhythm, and clarity.",
                ],
                [
                  "Product thinking",
                  "Design decisions shaped around business goals and real user behavior.",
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

        <div id="contact">
          <ContactSection />
        </div>
      </main>
      <ScrollToTop />
    </>
  );
}

