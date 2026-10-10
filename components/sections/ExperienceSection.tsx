"use client";

import { useEffect, useRef, useState } from "react";
import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiClock,
  FiArrowUpRight,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences, Experience } from "@/lib/data/experience";

gsap.registerPlugin(ScrollTrigger);

/**
 * Individual Experience Card with mouse-following radial spotlight & 3D tilt
 */
function ExperienceCardItem({
  exp,
  index,
}: {
  exp: Experience;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y, isHovered: true });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, isHovered: false }));
  };

  // Company avatar abbreviation
  const initials = exp.company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="exp-card group relative rounded-[28px] border border-white/10 bg-[#161719]/90 p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-[#f4d1a0]/35 hover:-translate-y-1"
      style={{
        boxShadow: mousePos.isHovered
          ? "0 20px 45px -12px rgba(244, 209, 160, 0.12), 0 0 1px 1px rgba(255,255,255,0.08)"
          : "0 10px 30px -10px rgba(0,0,0,0.5)",
      }}
    >
      {/* Interactive Radial Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-screen"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}% ${mousePos.y}%, rgba(244, 209, 160, 0.14), transparent 70%)`,
        }}
      />

      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5 border-b border-white/5 pb-5">
        <div className="flex items-start gap-4">
          {/* Company Monogram Badge */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent text-sm font-mono font-bold text-[#f4d1a0] shadow-inner ring-1 ring-white/5 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#f4d1a0]/40">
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
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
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

      {/* Description */}
      <p className="mb-5 text-sm sm:text-base font-light text-zinc-300 leading-relaxed font-outfit">
        {exp.description}
      </p>

      {/* Highlights with elegant animated bullets */}
      <div className="mb-6 space-y-2.5">
        <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
          Key Impact & Engineering Contributions:
        </p>
        <ul className="space-y-2">
          {exp.highlights.map((highlight, hIdx) => (
            <li
              key={hIdx}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-snug"
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f4d1a0]/15 text-[#f4d1a0]">
                <HiSparkles size={10} />
              </span>
              <span>{highlight}</span>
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineLineRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    itemsRef.current = itemsRef.current.slice(0, experiences.length);

    const ctx = gsap.context(() => {
      // 1. Draw timeline laser spine based on scroll position
      if (spineLineRef.current) {
        gsap.fromTo(
          spineLineRef.current,
          { scaleY: 0, transformOrigin: "top" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 80%",
              scrub: 0.5,
            },
          },
        );
      }

      // 2. Animate each experience milestone independently
      experiences.forEach((_, idx) => {
        const itemEl = itemsRef.current[idx];
        if (!itemEl) return;

        const card = itemEl.querySelector(".exp-card");
        const dateBlock = itemEl.querySelector(".timeline-date-block");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: itemEl,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });

        if (dateBlock) {
          tl.fromTo(
            dateBlock,
            { opacity: 0, x: -25 },
            { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
            0,
          );
        }

        if (card) {
          tl.fromTo(
            card,
            {
              opacity: 0,
              y: 50,
              scale: 0.95,
              filter: "blur(6px)",
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.7,
              ease: "power3.out",
            },
            0.12,
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-[#09090b] px-6 py-24 md:px-10 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-amber-500/5 blur-[140px]" />
        <div className="absolute -right-40 bottom-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/5 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-mono tracking-widest text-[#f4d1a0] backdrop-blur-md">
            <HiSparkles className="text-amber-400" />
            <span>CAREER TRAJECTORY & EXPERIENCE</span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-outfit">
            Where I&apos;ve Worked.
          </h2>
          <p className="mt-3 max-w-xl text-base text-zinc-400 leading-relaxed font-outfit">
            Production engineering experience crafting high-throughput web
            interfaces, full-stack systems, and robust client design systems.
          </p>

          {/* Quick status pill */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Available for select engineering opportunities</span>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Animated Laser Spine Track (Desktop) */}
          <div className="absolute left-[188px] top-4 bottom-6 w-px bg-white/10 hidden md:block">
            {/* The animated progressive beam */}
            <div
              ref={spineLineRef}
              className="w-full h-full bg-gradient-to-b from-[#f4d1a0] via-amber-400 to-transparent origin-top shadow-[0_0_12px_rgba(244,209,160,0.6)]"
            />
          </div>

          {/* Experience Timeline Rows */}
          <div className="flex flex-col gap-14 sm:gap-16">
            {experiences.map((exp, idx) => (
              <div
                key={exp.company + idx}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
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

                {/* Right / Main Experience Card */}
                <div className="w-full md:flex-1">
                  <ExperienceCardItem exp={exp} index={idx} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
