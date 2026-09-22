"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiGithub,
  FiArrowUpRight,
  FiLayers,
  FiServer,
  FiLayout,
  FiGrid,
  FiCloud,
  FiBarChart2,
  FiCheck,
  FiBox,
} from "react-icons/fi";
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiDocker,
  SiPostgresql,
  SiRedis,
  SiMongodb,
  SiSocketdotio,
  SiStripe,
  SiFastify,
  SiStorybook,
  SiFramer,
  SiPrisma,
  SiExpress,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

export type Project = {
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  systemDesignUrl?: string;
  category: "fullstack" | "frontend";
  accentColor: string;
  gradient: string;
  badgeText?: string;
  period: string;
};

const projectsData: Project[] = [
  {
    title: "AI Resume Analyzer",
    subtitle: "ATS-Optimised Resume Intelligence",
    period: "Aug 2025",
    description:
      "A web application that analyses resumes for ATS compatibility, generating scores and actionable feedback on content, keywords, and structure to help users optimise their resumes and improve interview shortlisting outcomes.",
    highlights: [
      "ATS compatibility scoring engine with keyword analysis and content grading across multiple job description templates",
      "Interactive UI with actionable improvement suggestions, structure feedback, and readability scoring",
      "Real-time resume parsing powered by Puter.js with instant score regeneration on edits",
    ],
    techStack: ["React", "React Router", "Tailwind CSS", "Puter.js", "Zustand"],
    image: "/projects/ai_resume_analyzer.jpg",
    githubUrl: "https://github.com/mueezullah",
    category: "frontend",
    accentColor: "#a855f7",
    gradient:
      "linear-gradient(135deg, rgb(46, 16, 101) 0%, rgb(88, 28, 135) 45%, rgb(124, 58, 237) 85%, rgb(192, 132, 252) 100%)",
    badgeText: "AI Tool",
  },
  {
    title: "Funding Web-App",
    subtitle: "Full-Stack Donation & Social Platform",
    period: "Feb 2026 – Present",
    description:
      "A full-stack donation and social platform built with React 19, TypeScript, Node.js, Express, and PostgreSQL — combining Prisma ORM with raw SQL for type-safe CRUD and ACID-compliant transactions.",
    highlights: [
      "Integrated Stripe API & Webhooks with idempotent payment processing for zero duplicate charges",
      "JWT-based RBAC with granular role permissions and full Joi request validation",
      "Containerised with Docker/Nginx and deployed via CI/CD to AWS Serverless and Netlify",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma ORM",
      "Stripe API",
      "Docker",
    ],
    image: "/projects/funding_webapp.jpg",
    githubUrl: "https://github.com/mueezullah",
    systemDesignUrl: "https://github.com/mueezullah",
    category: "fullstack",
    accentColor: "#f59e0b",
    gradient:
      "linear-gradient(135deg, rgb(69, 26, 3) 0%, rgb(120, 53, 15) 40%, rgb(180, 83, 9) 80%, rgb(252, 211, 77) 100%)",
    badgeText: "Full Stack",
  },
];


// Sparkle Star Icon as featured in parthh.in
function SparkleIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d="M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z" />
    </svg>
  );
}

// Map tech names to their brand icons
function renderTechIcon(tech: string) {
  switch (tech) {
    case "React":
      return <SiReact className="text-[#61DAFB] text-xs" />;
    case "React Router":
      return <SiReact className="text-[#CA4245] text-xs" />;
    case "TypeScript":
      return <SiTypescript className="text-[#3178C6] text-xs" />;
    case "Next.js":
      return <SiNextdotjs className="text-white text-xs" />;
    case "Tailwind CSS":
      return <SiTailwindcss className="text-[#06B6D4] text-xs" />;
    case "Node.js":
      return <SiNodedotjs className="text-[#5FA04E] text-xs" />;
    case "Docker":
      return <SiDocker className="text-[#2496ED] text-xs" />;
    case "PostgreSQL":
      return <SiPostgresql className="text-[#4169E1] text-xs" />;
    case "Redis":
      return <SiRedis className="text-[#FF4438] text-xs" />;
    case "MongoDB":
      return <SiMongodb className="text-[#47A248] text-xs" />;
    case "Socket.io":
      return <SiSocketdotio className="text-white text-xs" />;
    case "Stripe API":
      return <SiStripe className="text-[#635BFF] text-xs" />;
    case "Fastify":
      return <SiFastify className="text-white text-xs" />;
    case "Storybook":
      return <SiStorybook className="text-[#FF4785] text-xs" />;
    case "Framer Motion":
      return <SiFramer className="text-[#0055FF] text-xs" />;
    case "Express":
      return <SiExpress className="text-white text-xs" />;
    case "Prisma ORM":
      return <SiPrisma className="text-[#5A67D8] text-xs" />;
    case "Zustand":
      return <FiBox className="text-[#a855f7] text-xs" />;
    case "Puter.js":
      return <FiCloud className="text-[#60a5fa] text-xs" />;
    case "AWS S3":
      return <FiCloud className="text-[#FF9900] text-xs" />;
    case "D3.js":
      return <FiBarChart2 className="text-[#F9A03C] text-xs" />;
    default:
      return <FiCheck className="text-[#f4d1a0] text-xs" />;
  }
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "fullstack" | "frontend"
  >("all");
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [timelineProgress, setTimelineProgress] = useState<number>(0.1);

  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const leftContainerRef = useRef<HTMLDivElement | null>(null);
  const stickyBoxRef = useRef<HTMLDivElement | null>(null);
  const rightContainerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Filter projects by category
  const filteredProjects =
    activeCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const allCount = projectsData.length;
  const fullstackCount = projectsData.filter(
    (p) => p.category === "fullstack",
  ).length;
  const frontendCount = projectsData.filter(
    (p) => p.category === "frontend",
  ).length;

  // Active project data for the sticky left box
  const currentProject =
    filteredProjects[activeProjectIndex] || filteredProjects[0];

  // Calculate timeline indicator position
  const progressRatio =
    filteredProjects.length > 1
      ? activeProjectIndex / (filteredProjects.length - 1)
      : 0;
  const indicatorTopPercent = Math.min(Math.max(progressRatio * 86 + 7, 7), 93);

  // Set up GSAP ScrollTrigger to:
  // 1. PIN the left sticky box for the entire duration of the projects cards scroll
  // 2. Track which card is in view and update activeProjectIndex & timelineProgress
  useEffect(() => {
    setActiveProjectIndex(0);
    setTimelineProgress(0.1);
    cardsRef.current = cardsRef.current.slice(0, filteredProjects.length);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (
          !rowRef.current ||
          !stickyBoxRef.current ||
          !rightContainerRef.current
        )
          return;

        // PIN the left box so it stays stick until the entire right cards stream finishes
        ScrollTrigger.create({
          trigger: rowRef.current,
          start: "top 120px",
          end: () => {
            const rowHeight = rowRef.current?.offsetHeight || 0;
            const stickyHeight = stickyBoxRef.current?.offsetHeight || 480;
            return `+=${Math.max(rowHeight - stickyHeight, 0)}`;
          },
          pin: stickyBoxRef.current,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setTimelineProgress(Math.max(0.1, self.progress));
          },
        });
      });

      // Create ScrollTriggers for each card in right column to update active project
      filteredProjects.forEach((_, idx) => {
        const cardEl = cardsRef.current[idx];
        if (!cardEl) return;

        ScrollTrigger.create({
          trigger: cardEl,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveProjectIndex(idx),
          onEnterBack: () => setActiveProjectIndex(idx),
        });

        // Entrance scale/fade on each card
        gsap.fromTo(
          cardEl,
          { opacity: 0.85, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardEl,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, sectionRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [activeCategory, filteredProjects.length]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full max-w-7xl mx-auto min-h-screen flex flex-col justify-start items-center z-20 font-outfit px-4 sm:px-6 lg:px-6 py-16 sm:py-20 lg:pt-20 pb-24 sm:pb-32 lg:pb-[180px] bg-[#09090b] text-white"
      style={{ overflowX: "clip" }}
    >
      {/* Target anchor for navigation */}
      <div id="projects" className="absolute -top-24" />

      {/* Ambient background glow effects matching reference */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-950/20 blur-[180px]" />
        <div className="absolute top-2/3 right-10 h-[550px] w-[550px] rounded-full bg-amber-600/10 blur-[180px]" />
        <div className="absolute bottom-10 left-10 h-[500px] w-[500px] rounded-full bg-blue-950/25 blur-[180px]" />
      </div>

      <div className="flex flex-col w-full lg:max-w-[1440px] relative z-10">
        {/* ============================================================ */}
        {/* 1. HERO TITLE & TAGLINE (Matching parthh.in/projects)        */}
        {/* ============================================================ */}
        <div className="flex flex-col items-center justify-center w-full mb-12 sm:mb-16 lg:mb-20 select-none">
          <div className="projects-name-container">
            <h1 className="text-[12vw] sm:text-[13vw] md:text-[14vw] font-black leading-none text-white tracking-[-0.05em] uppercase text-center font-outfit">
              MY WORKS
            </h1>
          </div>

          {/* ============================================================ */}
          {/* Category Filter Capsule Tabs                                 */}
          {/* ============================================================ */}
          <div className="mt-8 sm:mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Filter project works"
              className="inline-flex items-center rounded-full border border-white/10 bg-[#111111]/90 p-1.5 backdrop-blur-xl shadow-2xl"
            >
              {/* Tab: All */}
              <button
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-white text-black shadow-lg font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <FiGrid className="text-xs" />
                <span>All</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    activeCategory === "all"
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {allCount}
                </span>
              </button>

              {/* Tab: Full Stack */}
              <button
                role="tab"
                aria-selected={activeCategory === "fullstack"}
                onClick={() => setActiveCategory("fullstack")}
                className={`flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === "fullstack"
                    ? "bg-white text-black shadow-lg font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <FiServer className="text-xs" />
                <span>Full Stack</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    activeCategory === "fullstack"
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {fullstackCount}
                </span>
              </button>

              {/* Tab: Frontend */}
              <button
                role="tab"
                aria-selected={activeCategory === "frontend"}
                onClick={() => setActiveCategory("frontend")}
                className={`flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === "frontend"
                    ? "bg-white text-black shadow-lg font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <FiLayout className="text-xs" />
                <span>Frontend</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    activeCategory === "frontend"
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {frontendCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. DUAL-COLUMN SECTION (Left: Sticky Info, Right: Cards)     */}
        {/* ============================================================ */}
        <div
          ref={rowRef}
          className="flex flex-col lg:flex-row w-full relative gap-8 sm:gap-12 lg:gap-14 xl:gap-20 items-start"
        >
          {/* ------------------------------------------------------------ */}
          {/* LEFT COLUMN: Sticky Info Box + Vertical Progress Timeline    */}
          {/* ------------------------------------------------------------ */}
          <div
            id="left-box-container"
            ref={leftContainerRef}
            className="hidden lg:block lg:w-[38%] xl:w-[35%] lg:min-w-[340px] relative self-stretch"
          >
            <div
              ref={stickyBoxRef}
              id="sticky-box"
              className="w-full relative flex flex-col justify-start min-h-[480px] pr-8 z-30"
            >
              {/* Project Number Circle Indicator */}
              <div
                className="absolute -right-4 xl:-right-6 top-0 bottom-0 w-8 z-20 pointer-events-none"
                aria-hidden="true"
              >
                <div className="relative h-full w-full">
                  {/* Circle containing the active project number */}
                  <div
                    className="absolute -right-0.5 z-10 flex transition-all duration-300 ease-out"
                    style={{
                      height: 36,
                      top: `${indicatorTopPercent}%`,
                      transform: "translateY(-50%)",
                    }}
                  >
                    <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-neutral-900 bg-[#141414] shadow-xl ring-2 ring-orange-500/60 flex items-center justify-center">
                      <span className="text-xs font-mono font-bold text-amber-400">
                        {String(activeProjectIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Project Details Display */}
              {currentProject && (
                <div className="flex flex-col items-start w-full transition-opacity duration-300">
                  {/* Accent bar */}
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      aria-hidden="true"
                      className="rounded-full flex-shrink-0 transition-colors duration-500"
                      style={{
                        width: 28,
                        height: 4,
                        backgroundColor: currentProject.accentColor,
                        boxShadow: `0 0 12px ${currentProject.accentColor}`,
                      }}
                    />
                    <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                      {currentProject.category === "fullstack"
                        ? "Full Stack"
                        : "Frontend"}{" "}
                      • {String(activeProjectIndex + 1).padStart(2, "0")}/
                      {String(filteredProjects.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl xl:text-3xl font-bold text-white font-outfit leading-tight mt-1">
                    {currentProject.title}
                  </h3>

                  {/* Period badge */}
                  {currentProject.period && (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-mono text-neutral-400">
                      📅 {currentProject.period}
                    </span>
                  )}

                  {/* Description */}
                  <p className="my-3 text-sm xl:text-base font-light text-neutral-300 font-outfit leading-relaxed max-w-prose">
                    {currentProject.description}
                  </p>

                  {/* Key Highlights Bullet Points */}
                  <ul className="mt-2 flex flex-col gap-y-2.5 text-sm font-outfit text-neutral-200">
                    {currentProject.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start text-sm">
                        <span
                          className="mt-0.5 mr-2.5 size-4 xl:size-5 shrink-0 rounded-full flex items-center justify-center p-0.5"
                          style={{
                            backgroundColor: `${currentProject.accentColor}25`,
                            color: currentProject.accentColor,
                          }}
                        >
                          <SparkleIcon className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
                        </span>
                        <span className="leading-snug">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Pills */}
                  <div className="mt-6 flex flex-wrap gap-2 text-xs">
                    {currentProject.techStack.map((tech) => (
                      <div
                        key={tech}
                        className="flex items-center gap-2 rounded-lg bg-[#141414] px-2.5 py-1 font-mono text-neutral-300 border border-white/10 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.15)] transition-colors duration-300 hover:border-white/30 hover:text-white"
                      >
                        {renderTechIcon(tech)}
                        <span className="text-xs">{tech}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Links Row */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {/* Live Demo */}
                    {currentProject.liveUrl && (
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_20px_rgba(244,209,160,0.4)]"
                      >
                        <span>Live Demo</span>
                        <FiArrowUpRight className="text-sm" />
                      </a>
                    )}

                    {/* GitHub Code */}
                    <a
                      href={currentProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-white/40 hover:bg-white/15"
                    >
                      <FiGithub className="text-sm" />
                      <span>Code</span>
                    </a>

                    {/* System Design (Full Stack only) */}
                    {currentProject.category === "fullstack" &&
                      currentProject.systemDesignUrl && (
                        <a
                          href={currentProject.systemDesignUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-300 transition-all duration-300 hover:bg-amber-500/20 hover:border-amber-400"
                        >
                          <FiLayers className="text-sm" />
                          <span>System Design</span>
                        </a>
                      )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* RIGHT COLUMN: Stream of Multi-Device Showcase Cards          */}
          {/* ------------------------------------------------------------ */}
          <div
            ref={rightContainerRef}
            className="right-container flex flex-col gap-12 sm:gap-16 lg:gap-28 w-full lg:flex-1 lg:min-w-0"
          >
            {filteredProjects.map((project, index) => {
              return (
                <div
                  key={project.title}
                  id={`project-card-${index}`}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  className="project-card w-full lg:max-w-[865px] scroll-mt-32"
                >
                  <div className="flex flex-col w-full">
                    {/* Multi-Device Showcase Frame */}
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      draggable="false"
                      className="project-frame group relative block w-full rounded-2xl overflow-hidden cursor-pointer transition-transform duration-500 hover:-translate-y-1"
                    >
                      {/* Ambient Glow matching project gradient */}
                      <div
                        className="pointer-events-none absolute -inset-1 rounded-2xl opacity-25 blur-xl transition-opacity duration-500 group-hover:opacity-40"
                        style={{ background: project.gradient }}
                      />

                      {/* Frame Container */}
                      <div className="relative w-full h-full">
                        {/* ==================================================== */}
                        {/* Tablet/Desktop Grid (sm and up)                      */}
                        {/* Left: Smartphone Mockup | Right: Laptop Mockup       */}
                        {/* ==================================================== */}
                        <div className="hidden sm:grid sm:grid-cols-[minmax(160px,28%)_minmax(0,1fr)] lg:grid-cols-[minmax(180px,240px)_minmax(360px,1fr)] gap-3 sm:gap-4 lg:gap-5 h-full justify-center w-full">
                          {/* Left Sub-Column: Smartphone Mockup */}
                          <div className="flex flex-col gap-4">
                            <div
                              className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl p-3 flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]"
                              style={{
                                background: project.gradient,
                                minHeight: "340px",
                              }}
                            >
                              {/* Smartphone Frame */}
                              <div
                                className="relative w-[85%] max-w-[170px] aspect-[9/18.5] rounded-[22px] p-[2px] shadow-2xl"
                                style={{
                                  background:
                                    "linear-gradient(145deg, #5a5a5a 0%, #2a2a2a 20%, #1a1a1a 40%, #3a3a3a 60%, #4a4a4a 80%, #2a2a2a 100%)",
                                  boxShadow:
                                    "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.6), 0 12px 28px rgba(0,0,0,0.5)",
                                }}
                              >
                                {/* Side Notches (Volume & Power) */}
                                <div className="absolute top-[20%] -left-[2px] w-[2px] h-[7%] rounded-l-sm bg-neutral-400" />
                                <div className="absolute top-[30%] -left-[2px] w-[2px] h-[10%] rounded-l-sm bg-neutral-400" />
                                <div className="absolute top-[25%] -right-[2px] w-[2px] h-[12%] rounded-r-sm bg-neutral-400" />

                                {/* Top Dynamic Island */}
                                <div
                                  className="absolute top-2 left-1/2 -translate-x-1/2 w-11 h-2.5 bg-black rounded-full z-30 flex items-center justify-center"
                                  style={{
                                    boxShadow:
                                      "inset 0 1px 2px rgba(0,0,0,0.8)",
                                  }}
                                >
                                  <div className="w-1.5 h-1.5 rounded-full bg-[#111] ring-1 ring-white/20" />
                                </div>

                                {/* Phone Inner Screen */}
                                <div className="relative w-full h-full bg-neutral-950 rounded-[18px] overflow-hidden border border-black/80">
                                  <Image
                                    src={project.image}
                                    alt={`${project.title} mobile preview`}
                                    fill
                                    sizes="(max-width: 768px) 160px, 220px"
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                  />
                                  {/* Gloss glare overlay */}
                                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right Sub-Column: Laptop / Browser Mockup */}
                          <div className="h-full">
                            <div
                              className="relative rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl h-full flex items-center justify-center p-4 sm:p-5 lg:p-6 transition-transform duration-500 group-hover:scale-[1.01]"
                              style={{
                                background: project.gradient,
                                minHeight: "340px",
                              }}
                            >
                              {/* Laptop Chassis */}
                              <div className="relative w-full aspect-[16/10] bg-[#1a1a1a] rounded-lg sm:rounded-xl shadow-2xl p-[1.5%] ring-1 ring-white/10 group transform-gpu">
                                {/* Top Bezel with Camera Sensor Dot */}
                                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#111] ring-1 ring-white/20 opacity-80 z-20" />

                                {/* Laptop Inner Display */}
                                <div className="relative w-full h-full bg-black rounded-md sm:rounded-lg overflow-hidden ring-1 ring-white/5">
                                  <Image
                                    src={project.image}
                                    alt={`${project.title} desktop display`}
                                    fill
                                    sizes="(max-width: 1200px) 500px, 650px"
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                  />
                                  {/* Glass glare overlay */}
                                  <div className="absolute inset-0 bg-gradient-to-tr from-white/15 via-transparent to-transparent pointer-events-none mix-blend-overlay z-10 opacity-60" />
                                </div>

                                {/* Bottom Hinge Indent */}
                                <div className="absolute bottom-[-3px] left-1/2 -translate-x-1/2 w-[22%] h-[3px] bg-[#333] rounded-b-lg opacity-80" />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* ==================================================== */}
                        {/* Mobile Fallback Frame (sm:hidden)                    */}
                        {/* ==================================================== */}
                        <div className="sm:hidden aspect-[16/10]">
                          <div
                            className="relative rounded-xl overflow-hidden shadow-lg h-full p-3 flex items-center justify-center"
                            style={{ background: project.gradient }}
                          >
                            <div className="relative w-full h-full bg-[#1a1a1a] rounded-lg shadow-xl p-[2%] ring-1 ring-white/10">
                              <div className="relative w-full h-full bg-black rounded overflow-hidden">
                                <Image
                                  src={project.image}
                                  alt={project.title}
                                  fill
                                  sizes="100vw"
                                  className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/15 via-transparent to-transparent pointer-events-none mix-blend-overlay" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>

                    {/* ====================================================== */}
                    {/* Mobile Project Info (lg:hidden)                        */}
                    {/* Rendered underneath the frame on mobile & tablet view  */}
                    {/* ====================================================== */}
                    <div className="mobile-project-info mt-4 sm:mt-5 p-5 bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-white/10 lg:hidden">
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          aria-hidden="true"
                          className="h-1 w-6 rounded-full"
                          style={{ backgroundColor: project.accentColor }}
                        />
                        <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                          {project.category === "fullstack"
                            ? "Full Stack"
                            : "Frontend"}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white font-outfit">
                        {project.title}
                      </h3>

                      <p className="text-neutral-300 my-3 leading-relaxed font-outfit text-sm">
                        {project.description}
                      </p>

                      <ul className="space-y-2 mb-4">
                        {project.highlights.map((highlight, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-start text-xs sm:text-sm text-neutral-200"
                          >
                            <span
                              className="mt-0.5 mr-2 size-4 shrink-0 rounded-full flex items-center justify-center"
                              style={{
                                backgroundColor: `${project.accentColor}25`,
                                color: project.accentColor,
                              }}
                            >
                              <SparkleIcon className="w-3 h-3" />
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                        {project.techStack.map((tech) => (
                          <div
                            key={tech}
                            className="flex items-center gap-1.5 rounded-md bg-neutral-800 px-2 py-1 font-mono text-[11px] text-neutral-300 border border-white/10"
                          >
                            {renderTechIcon(tech)}
                            <span>{tech}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-black"
                          >
                            <span>Live Demo</span>
                            <FiArrowUpRight className="text-xs" />
                          </a>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                        >
                          <FiGithub className="text-xs" />
                          <span>Code</span>
                        </a>

                        {project.category === "fullstack" &&
                          project.systemDesignUrl && (
                            <a
                              href={project.systemDesignUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-amber-300"
                            >
                              <FiLayers className="text-xs" />
                              <span>System Design</span>
                            </a>
                          )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
