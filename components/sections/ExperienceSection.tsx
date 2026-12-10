"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiCalendar,
  FiMapPin,
  FiClock,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { experiences, Experience } from "@/lib/data/experience";
import { useTimelineLaser, useScrollWords } from "@/lib/animations";

function renderScrollWords(text: string) {
  return text.split(" ").map((word, wIdx) => (
    <span
      key={wIdx}
      className="scroll-word inline-block mr-1.5 transition-opacity will-change-transform"
    >
      {word}
    </span>
  ));
}

/**
 * Individual Experience Card
 */
function ExperienceCardItem({
  exp,
}: {
  exp: Experience;
}) {
  const descriptionRef = useScrollWords<HTMLParagraphElement>();
  const highlightsRef = useScrollWords<HTMLUListElement>();

  // Company avatar abbreviation
  const initials = exp.company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="exp-card group relative rounded-[28px] border border-white/10 bg-[#161719]/90 p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-[#f4d1a0]/35 overflow-hidden"
    >
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5 border-b border-white/5 pb-5">
        <div className="flex items-start gap-4">
          {/* Company Monogram Badge */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-sm font-mono font-bold text-[#f4d1a0] shadow-inner ring-1 ring-white/5 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#f4d1a0]/40">
            {initials}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-outfit">
                {exp.role}
              </h3>
              <span className="rounded-full border border-[#f4d1a0]/30 bg-[#f4d1a0]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#f4d1a0]">
                {exp.type}
              </span>
              {exp.isCurrent && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Active
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-2.5 text-xs text-zinc-400">
              <span className="font-semibold text-zinc-200">{exp.company}</span>
              <span className="text-zinc-600">•</span>
              <span className="flex items-center gap-1 text-zinc-400">
                <FiMapPin size={11} className="text-zinc-500" />
                {exp.location}
              </span>
              {exp.duration && (
                <>
                  <span className="text-zinc-600">•</span>
                  <span className="flex items-center gap-1 text-zinc-400">
                    <FiClock size={11} className="text-zinc-500" />
                    {exp.duration}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Date range badge on right */}
        <div className="self-start sm:self-auto shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-zinc-300">
            <FiCalendar size={11} className="text-[#f4d1a0]" />
            {exp.period}
          </span>
        </div>
      </div>

      {/* Description with Scroll-Linked Word Highlight */}
      <p
        ref={descriptionRef}
        className="mb-5 text-sm sm:text-base font-light text-zinc-300 leading-relaxed font-outfit"
      >
        {renderScrollWords(exp.description)}
      </p>

      {/* Highlights with elegant bullets */}
      <div className="mb-6 space-y-2.5">
        <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
          Key Impact & Engineering Contributions:
        </p>
        <ul ref={highlightsRef} className="space-y-2">
          {exp.highlights.map((highlight, hIdx) => (
            <li
              key={hIdx}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-snug"
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f4d1a0]/15 text-[#f4d1a0]">
                <HiSparkles size={10} />
              </span>
              <span>{renderScrollWords(highlight)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
        <span className="text-xs font-mono text-zinc-500 mr-1">Skills:</span>
        {exp.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-white/10 bg-[#222326] px-2.5 py-1 text-[11px] font-mono text-zinc-300 transition-all duration-200 hover:border-[#f4d1a0]/40 hover:bg-[#f4d1a0]/10 hover:text-[#f4d1a0]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const containerRef = useTimelineLaser<HTMLElement>();
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const letters = heading.querySelectorAll<HTMLElement>(".experience-heading-letter");

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(letters, { yPercent: 0, rotateX: 0, scale: 1, opacity: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        timeline.fromTo(
          letters,
          { yPercent: 118, rotateX: -72, scale: 0.72, opacity: 0, filter: "blur(8px)" },
          {
            yPercent: 0,
            rotateX: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.85,
            stagger: 0.055,
            ease: "back.out(1.55)",
          }
        );

        if (!window.matchMedia("(pointer: coarse)").matches) {
          const setters = Array.from(letters).map((letter) => ({
            setScale: gsap.quickTo(letter, "scale", { duration: 0.28, ease: "power3.out" }),
            setY: gsap.quickTo(letter, "y", { duration: 0.28, ease: "power3.out" }),
            setRotate: gsap.quickTo(letter, "rotateY", { duration: 0.28, ease: "power3.out" }),
            setOpacity: gsap.quickTo(letter, "opacity", { duration: 0.28, ease: "power3.out" }),
          }));

          const handleMouseMove = (event: MouseEvent) => {
            setters.forEach(({ setScale, setY, setRotate, setOpacity }, index) => {
              const letter = letters[index];
              const rect = letter.getBoundingClientRect();
              const distance = Math.hypot(
                event.clientX - (rect.left + rect.width / 2),
                event.clientY - (rect.top + rect.height / 2)
              );
              const power = Math.max(0, 1 - distance / 150);
              setScale(1 + power * 0.13);
              setY(-power * 9);
              setRotate((event.clientX - (rect.left + rect.width / 2)) * 0.08);
              setOpacity(1 - power * 0.08);
            });
          };

          const handleMouseLeave = () => {
            setters.forEach(({ setScale, setY, setRotate, setOpacity }) => {
              setScale(1);
              setY(0);
              setRotate(0);
              setOpacity(1);
            });
          };

          heading.addEventListener("mousemove", handleMouseMove, { passive: true });
          heading.addEventListener("mouseleave", handleMouseLeave);

          return () => {
            heading.removeEventListener("mousemove", handleMouseMove);
            heading.removeEventListener("mouseleave", handleMouseLeave);
          };
        }
      });
    }, heading);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative px-6 py-10 md:px-10 md:py-12 overflow-hidden scroll-mt-24"
    >
      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-8 md:mb-10 flex w-full select-none flex-col items-center justify-center">
          <div className="projects-name-container experience-heading-container">
            <h2
              ref={headingRef}
              aria-label="Experience"
              className="experience-heading relative overflow-hidden text-center font-outfit text-[clamp(3.1rem,10.2vw,8.5rem)] font-black uppercase leading-none tracking-[-0.05em] text-white"
            >
              {"EXPERIENCE".split("").map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className="experience-heading-letter"
                  aria-hidden="true"
                >
                  {letter}
                </span>
              ))}
            </h2>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Scroll-Drawn SVG Timeline Spine (Desktop) */}
          <div className="absolute left-[188px] top-6 bottom-8 w-4 -translate-x-1/2 hidden md:flex flex-col items-center pointer-events-none">
            {/* Background guide rail */}
            <div className="absolute inset-y-0 w-px bg-white/10" />

            {/* Dynamic Drawn SVG Spine */}
            <svg
              className="absolute inset-0 w-4 h-full overflow-visible"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="#f4d1a0"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="timeline-svg-path"
              />
            </svg>
          </div>

          {/* Experience Timeline Rows */}
          <div className="flex flex-col gap-14 sm:gap-16">
            {experiences.map((exp, idx) => (
              <div
                key={exp.company + idx}
                className="relative flex flex-col md:flex-row gap-6 md:gap-14 items-start"
              >
                {/* Desktop Date Column (left of spine) */}
                <div className="timeline-date-block hidden md:flex shrink-0 w-[160px] flex-col items-end pt-2 text-right">
                  <span className="text-sm font-mono font-semibold text-white">
                    {exp.period}
                  </span>
                  <span className="text-xs font-mono text-zinc-500 mt-1">
                    {exp.location}
                  </span>
                  {exp.duration && (
                    <span className="mt-1.5 inline-flex items-center rounded-md border border-white/5 bg-white/[0.02] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                      {exp.duration}
                    </span>
                  )}
                </div>

                {/* Milestone Node on the Timeline Spine (Ignited when reached) */}
                <div
                  className="timeline-ignite-node absolute left-[188px] top-4 -translate-x-1/2 hidden md:flex items-center justify-center pointer-events-none z-20"
                >
                  <span className="node-glow absolute h-6 w-6 rounded-full bg-[#f4d1a0] blur-md opacity-0" />
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-[#f4d1a0] bg-[var(--bg)]" />
                </div>

                {/* Right / Main Experience Card */}
                <div className="w-full md:flex-1">
                  <ExperienceCardItem exp={exp} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
