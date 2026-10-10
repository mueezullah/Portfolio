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
  FiExternalLink,
  FiCpu,
  FiZap,
  FiShield,
  FiDatabase,
  FiActivity,
  FiCode,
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
import { HiSparkles } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  highlights: string[];
  specs: { label: string; value: string; icon: string }[];
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  systemDesignUrl?: string;
  category: "fullstack" | "frontend";
  accentColor: string;
  gradient: string;
  badgeText: string;
  telemetry: { label: string; stat: string }[];
};

const projectsData: Project[] = [
  {
    id: "resume-analyzer",
    number: "01",
    title: "AI Resume Analyzer",
    subtitle: "ATS-Optimised Resume Intelligence",
    period: "Aug 2025",
    description:
      "A specialized AI web application that analyses resumes for ATS compatibility, generating precision scores and actionable feedback on content, keywords, and typography structure to optimize hiring outcomes.",
    highlights: [
      "ATS compatibility scoring engine with keyword parsing across varied industry job templates",
      "Interactive UI with actionable section grading, readability scoring, and instant fix suggestions",
      "Real-time client-side resume parsing powered by Puter.js with instant score regeneration",
    ],
    specs: [
      { label: "AI Engine", value: "Puter.js Client-Side Context", icon: "⚡" },
      { label: "State Store", value: "Zustand Reactive Memory", icon: "🧠" },
      { label: "Parsing Speed", value: "<180ms In-Browser Parse", icon: "⏱️" },
      { label: "Scoring Model", value: "Multi-Template Heuristic ATS", icon: "🎯" },
    ],
    techStack: ["React", "React Router", "Tailwind CSS", "Puter.js", "Zustand"],
    image: "/projects/ai_resume_analyzer.jpg",
    githubUrl: "https://github.com/mueezullah",
    category: "frontend",
    accentColor: "#a855f7",
    gradient:
      "linear-gradient(135deg, rgb(46, 16, 101) 0%, rgb(88, 28, 135) 45%, rgb(124, 58, 237) 85%, rgb(192, 132, 252) 100%)",
    badgeText: "AI Intelligence",
    telemetry: [
      { label: "ATS Match", stat: "99.4%" },
      { label: "Parse Latency", stat: "180ms" },
    ],
  },
  {
    id: "funding-app",
    number: "02",
    title: "Funding Web-App",
    subtitle: "Full-Stack Donation & Social Platform",
    period: "Feb 2026 – Present",
    description:
      "A full-stack donation and social platform built with React 19, TypeScript, Node.js, Express, and PostgreSQL — combining Prisma ORM with raw SQL for type-safe CRUD and ACID-compliant transactions.",
    highlights: [
      "Integrated Stripe API & Webhooks with idempotent transaction handling for zero duplicate charges",
      "JWT-based RBAC with granular role permissions and full Joi schema request validation",
      "Containerised with Docker/Nginx and deployed via CI/CD to AWS Serverless and Netlify",
    ],
    specs: [
      { label: "Database", value: "PostgreSQL 16 + Prisma ORM", icon: "🐘" },
      { label: "Payments", value: "Stripe Webhooks (Idempotent)", icon: "💳" },
      { label: "Security", value: "JWT RBAC + Joi Schema Guards", icon: "🛡️" },
      { label: "DevOps", value: "Docker Compose + AWS CI/CD", icon: "🐳" },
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
    badgeText: "Full-Stack System",
    telemetry: [
      { label: "ACID Safe", stat: "100%" },
      { label: "Dockerized", stat: "Multi-Stage" },
    ],
  },
  {
    id: "syncspace",
    number: "03",
    title: "SyncSpace Collaboration Suite",
    subtitle: "Real-Time Multiplayer Workspace & Canvas",
    period: "Nov 2025 – Jan 2026",
    description:
      "A high-performance collaborative workspace featuring real-time multiplayer document editing, infinite whiteboard canvas, and WebRTC peer-to-peer streaming with sub-50ms synchronization latency.",
    highlights: [
      "CRDT-based conflict-free multiplayer state synchronization with Socket.io and Redis pub/sub",
      "Interactive 60fps infinite canvas powered by HTML5 Canvas & WebGL with custom gesture physics",
      "End-to-end type safety across client and server with tRPC, Next.js, and Tailwind CSS",
    ],
    specs: [
      { label: "Multiplayer", value: "CRDTs + Socket.io WebSockets", icon: "⚡" },
      { label: "Distributed", value: "Redis Cluster In-Memory Pub/Sub", icon: "🔴" },
      { label: "Canvas", value: "WebGL 60fps Gesture Physics", icon: "🎨" },
      { label: "Validation", value: "End-to-End tRPC Type Safety", icon: "🔒" },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Socket.io",
      "Redis",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
    ],
    image: "/projects/syncspace_saas.jpg",
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    systemDesignUrl: "https://github.com/mueezullah",
    category: "fullstack",
    accentColor: "#38bdf8",
    gradient:
      "linear-gradient(135deg, rgb(12, 74, 110) 0%, rgb(3, 105, 161) 40%, rgb(14, 165, 233) 80%, rgb(186, 230, 253) 100%)",
    badgeText: "Real-Time SaaS",
    telemetry: [
      { label: "Sync Latency", stat: "<45ms" },
      { label: "Frame Rate", stat: "60 FPS" },
    ],
  },
];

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

/**
 * Stacked Bento Card Component with Overview vs Specs Mode & 3D Stage
 */
function StackedProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const [tab, setTab] = useState<"overview" | "specs">("overview");
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      rotX: ((y - cy) / cy) * -6,
      rotY: ((x - cx) / cx) * 6,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotX: 0, rotY: 0, isHovered: false });
  };

  // Compute top offset for sticky stacking cards
  const topOffset = 88 + index * 24;

  return (
    <div
      id={project.id}
      className="project-stacked-card sticky w-full rounded-[36px] transition-all duration-300"
      style={{
        top: `${topOffset}px`,
        zIndex: 10 + index,
      }}
    >
      {/* Outer Glow Halo */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-[38px] opacity-20 blur-2xl transition-opacity duration-700"
        style={{
          background: project.gradient,
        }}
      />

      {/* Main Glass Bento Card Shell */}
      <div
        className="relative w-full rounded-[34px] overflow-hidden border border-white/15 bg-gradient-to-b from-[#18191d]/95 via-[#121316]/95 to-[#0b0c0e]/95 p-6 sm:p-9 lg:p-11 backdrop-blur-2xl shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
      >
        {/* Top Metallic Accent Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 transition-colors duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.accentColor}, transparent)`,
            boxShadow: `0 0 20px ${project.accentColor}`,
          }}
        />

        {/* Huge Background Index Watermark */}
        <div className="pointer-events-none absolute right-6 -bottom-6 font-mono text-[14vw] sm:text-[10vw] font-black leading-none text-white/[0.02] select-none">
          {project.number}
        </div>

        {/* Card Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-7">
          <div className="flex items-center gap-3">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold text-black"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.number}
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              {project.category === "fullstack"
                ? "Full-Stack Engineering"
                : "Frontend Architecture"}
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-600 hidden sm:inline" />
            <span className="font-mono text-xs text-zinc-500 hidden sm:inline">
              {project.period}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="rounded-full px-3 py-0.5 text-xs font-mono font-semibold"
              style={{
                backgroundColor: `${project.accentColor}18`,
                border: `1px solid ${project.accentColor}40`,
                color: project.accentColor,
              }}
            >
              {project.badgeText}
            </span>
          </div>
        </div>

        {/* Main Grid: Info (Left) vs 3D Device Stage (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          {/* Left Column: Information on the Left */}
          <div className="flex flex-col items-start w-full order-1">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white font-outfit tracking-tight leading-snug">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-400">
              {project.subtitle}
            </p>

            {/* View Mode Toggle: Overview vs Architecture Specs */}
            <div className="mt-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
              <button
                onClick={() => setTab("overview")}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  tab === "overview"
                    ? "bg-white text-black font-bold shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <FiLayout size={11} />
                <span>Overview</span>
              </button>
              <button
                onClick={() => setTab("specs")}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  tab === "specs"
                    ? "bg-white text-black font-bold shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <FiCpu size={11} />
                <span>Architecture Specs</span>
              </button>
            </div>

            {/* Tab 1: Overview */}
            {tab === "overview" ? (
              <div className="mt-5 w-full animate-fade-in">
                <p className="text-sm sm:text-base font-light text-zinc-300 leading-relaxed font-outfit">
                  {project.description}
                </p>

                <div className="mt-5 space-y-2">
                  {project.highlights.map((item, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-snug"
                    >
                      <span
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-xs"
                        style={{
                          backgroundColor: `${project.accentColor}25`,
                          color: project.accentColor,
                        }}
                      >
                        <HiSparkles size={11} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Tab 2: Architecture Specs Grid */
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full animate-fade-in">
                {project.specs.map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition-colors hover:border-white/20"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{spec.icon}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">
                        {spec.label}
                      </span>
                    </div>
                    <p className="font-mono text-xs font-medium text-zinc-200">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Tech Stack Badges */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#1c1d22] px-2.5 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  {renderTechIcon(tech)}
                  <span>{tech}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-white/10 w-full">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_20px_rgba(244,209,160,0.4)] active:scale-95"
                >
                  <span>Live Demo</span>
                  <FiArrowUpRight size={13} />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10 active:scale-95"
              >
                <FiGithub size={13} />
                <span>Source Code</span>
              </a>

              {project.category === "fullstack" && project.systemDesignUrl && (
                <a
                  href={project.systemDesignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-300 transition-all duration-300 hover:bg-amber-500/20 active:scale-95"
                >
                  <FiLayers size={13} />
                  <span>Architecture</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Images & 3D Stage on the Right */}
          <div
            ref={stageRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="flex flex-col items-center justify-center w-full order-2"
            style={{ perspective: "1000px" }}
          >
            <div
              className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-black/60 p-3 sm:p-4 backdrop-blur-xl shadow-2xl transition-all duration-300 ease-out"
              style={{
                transform: tilt.isHovered
                  ? `rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale3d(1.02, 1.02, 1.02)`
                  : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
                transformStyle: "preserve-3d",
                boxShadow: tilt.isHovered
                  ? `0 25px 60px -15px ${project.accentColor}35, 0 0 1px 1px rgba(255,255,255,0.12)`
                  : "0 15px 35px -10px rgba(0,0,0,0.6)",
              }}
            >
              {/* Browser Header Chrome */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500/70" />
                  <span className="h-2 w-2 rounded-full bg-amber-500/70" />
                  <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 font-mono text-[10px] text-zinc-500">
                    https://{project.title.toLowerCase().replace(/\s+/g, "-")}.prod
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {project.telemetry.map((t, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-mono"
                    >
                      <span className="text-zinc-500">{t.label}:</span>
                      <span
                        className="font-bold"
                        style={{ color: project.accentColor }}
                      >
                        {t.stat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preview Image Frame */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/80 ring-1 ring-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none mix-blend-overlay" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToProject = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full max-w-7xl mx-auto min-h-screen flex flex-col justify-start items-center z-20 font-outfit px-4 sm:px-6 lg:px-8 py-20 lg:py-28 bg-[#09090b] text-white"
    >
      <div id="projects" className="absolute -top-24" />

      {/* Atmospheric Background Lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 h-[750px] w-[750px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/5 blur-[240px]" />
        <div className="absolute top-2/3 right-10 h-[600px] w-[600px] rounded-full bg-violet-600/5 blur-[220px]" />
        <div className="absolute bottom-10 left-10 h-[500px] w-[500px] rounded-full bg-sky-500/5 blur-[200px]" />
      </div>

      <div className="flex flex-col w-full max-w-6xl relative z-10">
        {/* ============================================================ */}
        {/* 1. SECTION HEADER & QUICK JUMPER DOCK                        */}
        {/* ============================================================ */}
        <div
          ref={headerRef}
          className="flex flex-col items-center justify-center w-full mb-16 sm:mb-20 text-center select-none"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-mono tracking-widest text-[#f4d1a0] backdrop-blur-md">
            <HiSparkles className="text-amber-400" />
            <span>FEATURED SYSTEMS ARCHITECTURE</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-outfit uppercase bg-gradient-to-b from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent">
            Featured Projects.
          </h2>

          <p className="mt-3 text-base text-zinc-400 max-w-xl leading-relaxed">
            Scalable full-stack systems, real-time collaboration engines, and
            polished user interfaces crafted with precision.
          </p>

          {/* Quick Jumper Dock (Click to jump to any stacked card) */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {projectsData.map((p) => (
              <button
                key={p.id}
                onClick={() => scrollToProject(p.id)}
                className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#161719]/90 px-4 py-2 text-xs font-mono transition-all duration-300 hover:border-white/30 hover:bg-[#202126] cursor-pointer"
              >
                <span
                  className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                  style={{ backgroundColor: p.accentColor }}
                />
                <span className="font-bold text-white">{p.number}</span>
                <span className="text-zinc-400 group-hover:text-zinc-200">
                  {p.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. STACKED BENTO DECK (Cards Stack Over Each Other On Scroll) */}
        {/* ============================================================ */}
        <div className="relative flex flex-col gap-12 sm:gap-16 w-full pb-20">
          {projectsData.map((project, idx) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={projectsData.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
