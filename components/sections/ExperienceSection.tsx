"use client";

import { useRef } from "react";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const experiences = [
  {
    role: "Frontend Engineer",
    type: "Freelance",
    company: "DevPulse Labs",
    period: "Dec 2025 – Present",
    location: "Remote",
    description:
      "Engineered high-performance web applications and design systems for clients using Next.js and TypeScript. Focused on scalable component architectures, smooth interactive animations, and Core Web Vitals optimization.",
    highlights: [
      "Architected responsive, accessible UI modules with Next.js App Router and Tailwind CSS",
      "Created dynamic micro-interactions and scroll animations using GSAP and Framer Motion",
      "Integrated RESTful APIs and modern state management for seamless end-to-end user workflows",
      "Optimized assets and client-side rendering performance, reaching 95+ Google Lighthouse scores",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "REST APIs", "Git"],
  },
  {
    role: "Full-Stack Developer",
    type: "Internship",
    company: "Ezitech Organization",
    period: "Sep 2025 – Nov 2025",
    location: "Remote",
    description:
      "Developed responsive web applications with a focus on full-stack architecture, REST APIs, and modern UI/UX design. Gained deep experience in component-based frontend architecture, backend integration, responsive design, and industry best practices across multiple projects.",
    highlights: [
      "Built responsive web applications with modern UI/UX and robust API integration",
      "Applied full-stack component-based architecture and responsive design principles",
      "Contributed to multiple projects following industry best practices",
      "Enhanced user experience, interactivity, and system performance across web applications",
    ],
    tags: ["React", "TypeScript", "Node.js", "Tailwind CSS", "REST APIs", "Full-Stack"],
  },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-[#09090b] px-6 py-24 md:px-10"
    >
      {/* Background decorative blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-[400px] w-[400px] rounded-full bg-violet-600/5 blur-[100px]" />
        <div className="absolute -right-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-amber-500/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#f4d1a0]">
            Experience
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.05em] text-white md:text-6xl">
            Where I&apos;ve worked.
          </h2>
          <p className="mt-2 max-w-lg text-base leading-7 text-zinc-400">
            Real-world experience building scalable, performant full-stack applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent md:block md:left-[180px]" />

          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="group relative mb-12 flex flex-col gap-6 md:flex-row md:gap-12 last:mb-0"
            >
              {/* Date on the left */}
              <div className="hidden shrink-0 flex-col items-end gap-1 pt-1 md:flex md:w-[168px]">
                <span className="flex items-center gap-1.5 text-right text-xs font-medium text-zinc-500">
                  <FiCalendar size={11} />
                  {exp.period}
                </span>
              </div>

              {/* Timeline dot */}
              <div className="absolute hidden md:flex left-[172px] top-1.5 h-3.5 w-3.5 items-center justify-center">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f4d1a0] ring-4 ring-[#f4d1a0]/10 transition-all duration-300 group-hover:ring-[#f4d1a0]/30" />
              </div>

              {/* Content card */}
              <div className="flex-1 rounded-[24px] border border-white/10 bg-white/[0.02] p-7 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-2xl md:ml-8">
                {/* Mobile period */}
                <div className="mb-4 flex items-center gap-2 md:hidden">
                  <FiCalendar size={12} className="text-zinc-500" />
                  <span className="text-xs text-zinc-500">{exp.period}</span>
                </div>

                {/* Role + company header */}
                <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <FiBriefcase size={14} className="text-[#f4d1a0]" />
                      <h3 className="text-xl font-semibold text-white">
                        {exp.role}
                      </h3>
                      <span className="rounded-full border border-[#f4d1a0]/30 bg-[#f4d1a0]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f4d1a0]">
                        {exp.type}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <p className="text-base font-medium text-zinc-300">
                        {exp.company}
                      </p>
                      <span className="text-zinc-600">·</span>
                      <span className="flex items-center gap-1 text-xs text-zinc-500">
                        <FiMapPin size={10} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="mb-5 text-sm leading-7 text-zinc-400">
                  {exp.description}
                </p>

                {/* Highlights */}
                <ul className="mb-6 space-y-2">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4d1a0]" />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
