"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiServer,
  FiArrowUpRight,
  FiCheck,
  FiGlobe,
  FiPlay,
  FiPause,
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiTv,
} from "react-icons/fi";
import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiFastify,
  SiNextdotjs,
  SiTypescript,
  SiSocketdotio,
  SiRedis,
  SiStripe,
} from "react-icons/si";

type ProjectCategory = "all" | "frontend" | "fullstack";
type DisplayMode = "animation" | "grid";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "frontend" | "fullstack";
  categoryLabel: string;
  badge: string;
  description: string;
  image: string;
  highlights: string[];
  technologies: {
    name: string;
    icon: React.ReactNode;
    color: string;
  }[];
  demoUrl: string;
  githubUrl: string;
  glowColor: string;
}

const frontendProjects: Project[] = [
  {
    id: "nexus-ui",
    title: "Nexus UI Studio",
    subtitle: "Design System & Accessible Component Kit",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    badge: "Production Ready",
    description:
      "Enterprise design system and live interactive playground with 40+ accessible UI primitives, fluid tokens, real-time theme tweaking, and sub-millisecond styling response.",
    image: "/projects/nexus_ui.jpg",
    highlights: [
      "40+ WCAG AAA compliant accessible primitives",
      "Dynamic real-time theme builder & token exporter",
      "Zero runtime CSS overhead with Tailwind v4",
    ],
    technologies: [
      { name: "Next.js 16", icon: <SiNextdotjs size={14} />, color: "#FFFFFF" },
      { name: "TypeScript", icon: <SiTypescript size={14} />, color: "#3178C6" },
      { name: "React 19", icon: <FaReact size={14} />, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={14} />, color: "#38BDF8" },
    ],
    demoUrl: "https://example.com/nexus-ui",
    githubUrl: "https://github.com/mueezullah/nexus-ui-studio",
    glowColor: "rgba(168, 85, 247, 0.4)",
  },
  {
    id: "aura-analytics",
    title: "Aura Creative Analytics",
    subtitle: "Next-Gen SaaS Telemetry & Data Dashboard",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    badge: "Live Product",
    description:
      "High-performance SaaS analytics suite delivering interactive data heatmaps, metric gauges, dynamic component health tracking, and silky-smooth micro-interactions.",
    image: "/projects/nexus_ui.jpg",
    highlights: [
      "Sub-second interactive chart & graph rendering",
      "Customizable widget drag-and-drop workspace",
      "Dual theme engine with glassmorphic depth cues",
    ],
    technologies: [
      { name: "React 19", icon: <FaReact size={14} />, color: "#61DAFB" },
      { name: "TypeScript", icon: <SiTypescript size={14} />, color: "#3178C6" },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={14} />, color: "#38BDF8" },
      { name: "Next.js", icon: <SiNextdotjs size={14} />, color: "#FFFFFF" },
    ],
    demoUrl: "https://example.com/aura-analytics",
    githubUrl: "https://github.com/mueezullah/aura-analytics",
    glowColor: "rgba(244, 209, 160, 0.4)",
  },
  {
    id: "lumina-shop",
    title: "Lumina Luxury Commerce",
    subtitle: "3D Visualizer & Immersive Storefront",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    badge: "Featured UI",
    description:
      "Cinematic digital commerce experience crafted for high-end boutique brands, featuring interactive 360° product exploration, instant search, and fluid state synchronisation.",
    image: "/projects/lumina_shop.jpg",
    highlights: [
      "Smooth 60fps view transitions and micro-animations",
      "Instant faceted search with zero layout shift",
      "Mobile-first gesture navigation and quick-cart",
    ],
    technologies: [
      { name: "Next.js", icon: <SiNextdotjs size={14} />, color: "#FFFFFF" },
      { name: "React", icon: <FaReact size={14} />, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: <SiTailwindcss size={14} />, color: "#38BDF8" },
      { name: "TypeScript", icon: <SiTypescript size={14} />, color: "#3178C6" },
    ],
    demoUrl: "https://example.com/lumina-shop",
    githubUrl: "https://github.com/mueezullah/lumina-luxury-shop",
    glowColor: "rgba(245, 158, 11, 0.4)",
  },
];

const fullstackProjects: Project[] = [
  {
    id: "devpulse-telemetry",
    title: "DevPulse DevOps Hub",
    subtitle: "Cloud Telemetry & Automated Uptime Monitor",
    category: "fullstack",
    categoryLabel: "Full Stack System",
    badge: "Distributed System",
    description:
      "Full-stack server telemetry and automated incident response platform. Aggregates microservice health, real-time database queries, automated webhook dispatching, and live log streaming.",
    image: "/projects/devpulse_telemetry.jpg",
    highlights: [
      "Real-time latency monitoring & P95 query analysis",
      "Multi-tenant RBAC with secure encrypted session tokens",
      "Automated Slack/Email incident alerting webhooks",
    ],
    technologies: [
      { name: "Next.js", icon: <SiNextdotjs size={14} />, color: "#FFFFFF" },
      { name: "Node.js", icon: <FaNodeJs size={14} />, color: "#68A063" },
      { name: "PostgreSQL", icon: <SiPostgresql size={14} />, color: "#4169E1" },
      { name: "Docker", icon: <FaDocker size={14} />, color: "#2496ED" },
      { name: "Redis", icon: <SiRedis size={14} />, color: "#DC382D" },
    ],
    demoUrl: "https://example.com/devpulse",
    githubUrl: "https://github.com/mueezullah/devpulse-hub",
    glowColor: "rgba(16, 185, 129, 0.4)",
  },
  {
    id: "syncspace-saas",
    title: "SyncSpace Collaboration",
    subtitle: "Real-time Knowledge Base & Team Wiki",
    category: "fullstack",
    categoryLabel: "Full Stack System",
    badge: "Full Stack SaaS",
    description:
      "Enterprise collaborative workspace platform featuring concurrent block editing, WebSockets presence avatars, version history, role-based permissions, and cloud S3 file pipelines.",
    image: "/projects/syncspace_saas.jpg",
    highlights: [
      "WebSocket concurrent document collaboration & conflict resolution",
      "AWS S3 direct pre-signed media pipeline with asset compression",
      "Role-based organization hierarchy & audit activity trails",
    ],
    technologies: [
      { name: "TypeScript", icon: <SiTypescript size={14} />, color: "#3178C6" },
      { name: "Node.js", icon: <FaNodeJs size={14} />, color: "#68A063" },
      { name: "Socket.io", icon: <SiSocketdotio size={14} />, color: "#010101" },
      { name: "MongoDB", icon: <SiMongodb size={14} />, color: "#47A248" },
      { name: "AWS S3", icon: <FaAws size={14} />, color: "#FF9900" },
    ],
    demoUrl: "https://example.com/syncspace",
    githubUrl: "https://github.com/mueezullah/syncspace-workspace",
    glowColor: "rgba(59, 130, 246, 0.4)",
  },
  {
    id: "hyperpay-engine",
    title: "HyperPay Billing Gateway",
    subtitle: "Automated Invoicing & Subscription Microservice",
    category: "fullstack",
    categoryLabel: "Full Stack System",
    badge: "FinTech Microservice",
    description:
      "High-throughput billing infrastructure providing automated subscription cycles, idempotent Stripe webhook handling, PDF tax invoice generation, and real-time revenue analytics.",
    image: "/projects/devpulse_telemetry.jpg",
    highlights: [
      "Idempotent webhook pipeline processing 10k+ events/min",
      "Automated multi-currency tax & PDF invoice delivery",
      "Fastify async architecture with Redis rate-limiting",
    ],
    technologies: [
      { name: "Fastify", icon: <SiFastify size={14} />, color: "#000000" },
      { name: "TypeScript", icon: <SiTypescript size={14} />, color: "#3178C6" },
      { name: "PostgreSQL", icon: <SiPostgresql size={14} />, color: "#4169E1" },
      { name: "Stripe API", icon: <SiStripe size={14} />, color: "#635BFF" },
      { name: "Docker", icon: <FaDocker size={14} />, color: "#2496ED" },
    ],
    demoUrl: "https://example.com/hyperpay",
    githubUrl: "https://github.com/mueezullah/hyperpay-gateway",
    glowColor: "rgba(236, 72, 153, 0.4)",
  },
];

const allProjects = [...frontendProjects, ...fullstackProjects];

const typewriterPhrases = [
  "Crafting high-performance Frontend user interfaces...",
  "Architecting distributed Full Stack web platforms...",
  "Building responsive design systems & fluid micro-interactions...",
  "Scaling REST & WebSocket cloud microservices...",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [displayMode, setDisplayMode] = useState<DisplayMode>("animation");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  // Typewriter effect state
  const [typewriterText, setTypewriterText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Filtered list based on category
  const filteredProjects =
    activeCategory === "all"
      ? allProjects
      : activeCategory === "frontend"
      ? frontendProjects
      : fullstackProjects;

  // Typewriter effect
  useEffect(() => {
    const currentPhrase = typewriterPhrases[phraseIndex % typewriterPhrases.length];
    const speed = isDeleting ? 30 : 65;

    const timeout = setTimeout(() => {
      if (!isDeleting && typewriterText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), 2200);
      } else if (isDeleting && typewriterText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
      } else {
        setTypewriterText((prev) =>
          isDeleting
            ? currentPhrase.substring(0, prev.length - 1)
            : currentPhrase.substring(0, prev.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [typewriterText, isDeleting, phraseIndex]);

  // Keep currentIndex in bounds when filtered list changes
  useEffect(() => {
    if (currentIndex >= filteredProjects.length) {
      setCurrentIndex(0);
      setProgress(0);
    }
  }, [activeCategory, filteredProjects.length, currentIndex]);

  // Animation autoplay ticker
  useEffect(() => {
    if (!isPlaying || displayMode !== "animation" || filteredProjects.length === 0) {
      return;
    }

    const intervalTime = 50; // 50ms updates
    const duration = 5000; // 5 seconds per slide
    const increment = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((idx) => (idx + 1) % filteredProjects.length);
          return 0;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, displayMode, filteredProjects.length, currentIndex]);

  const activeProject =
    filteredProjects[currentIndex] || filteredProjects[0] || allProjects[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredProjects.length - 1 : prev - 1
    );
    setProgress(0);
  };

  const showFrontend =
    activeCategory === "all" || activeCategory === "frontend";
  const showFullstack =
    activeCategory === "all" || activeCategory === "fullstack";

  return (
    <section
      id="work"
      className="relative min-h-screen bg-[#0a0a0a] px-4 py-24 sm:px-6 md:px-10 lg:py-32 overflow-hidden"
    >
      {/* Background ambient lighting effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-pulse-subtle absolute top-1/4 left-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-900/15 blur-[160px]" />
        <div className="animate-pulse-subtle absolute top-2/3 right-10 h-[500px] w-[500px] rounded-full bg-amber-500/8 blur-[160px]" />
        <div className="animate-pulse-subtle absolute bottom-10 left-10 h-[500px] w-[500px] rounded-full bg-blue-900/15 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#f4d1a0] animate-pulse" />
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#f4d1a0]">
              Featured Works & Case Studies
            </span>
          </div>

          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">
            Selected <span className="text-[#f4d1a0]">Projects</span>.
          </h2>

          {/* Typewriter animated line */}
          <div className="mx-auto mt-4 flex min-h-[28px] items-center justify-center gap-1 text-sm font-medium text-zinc-300 sm:text-base md:text-lg">
            <span className="text-[#f4d1a0]">&gt;</span>
            <span className="font-mono text-zinc-200">{typewriterText}</span>
            <span className="animate-cursor-blink inline-block h-5 w-0.5 bg-[#f4d1a0]" />
          </div>

          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Curated engineering portfolio split into cutting-edge User Interfaces and resilient Full Stack distributed architectures.
          </p>

          {/* Control Bar: Mode Toggle + Category Tabs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* View Mode Switcher (Animation Mode vs Grid Mode) */}
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] p-1 backdrop-blur-xl shadow-lg">
              <button
                onClick={() => {
                  setDisplayMode("animation");
                  setProgress(0);
                }}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  displayMode === "animation"
                    ? "bg-[#f4d1a0] text-black shadow-md shadow-[#f4d1a0]/30"
                    : "text-zinc-400 hover:text-white"
                }`}
                title="Interactive Showcase with Autoplay Animation"
              >
                <FiTv className="text-sm" />
                <span>Animation Mode</span>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
              </button>

              <button
                onClick={() => setDisplayMode("grid")}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  displayMode === "grid"
                    ? "bg-white text-black shadow-md shadow-white/20"
                    : "text-zinc-400 hover:text-white"
                }`}
                title="Multi-column Grid View"
              >
                <FiGrid className="text-sm" />
                <span>Grid View</span>
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div className="project-filter-bar inline-flex items-center rounded-full border border-white/10 bg-[#121315]/80 p-1 backdrop-blur-xl shadow-xl transition-colors duration-300">
              <button
                onClick={() => {
                  setActiveCategory("all");
                  setProgress(0);
                }}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-white text-black shadow-md shadow-white/10"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <FiGlobe className="text-xs" />
                <span>All</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.2 text-[9px] font-bold ${
                    activeCategory === "all"
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-zinc-300"
                  }`}
                >
                  {allProjects.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveCategory("frontend");
                  setProgress(0);
                }}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === "frontend"
                    ? "bg-[#f4d1a0] text-black shadow-md shadow-[#f4d1a0]/20"
                    : "text-zinc-400 hover:text-[#f4d1a0]"
                }`}
              >
                <FiLayers className="text-xs" />
                <span>1st: Frontend</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.2 text-[9px] font-bold ${
                    activeCategory === "frontend"
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-zinc-300"
                  }`}
                >
                  {frontendProjects.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveCategory("fullstack");
                  setProgress(0);
                }}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === "fullstack"
                    ? "bg-[#f4d1a0] text-black shadow-md shadow-[#f4d1a0]/20"
                    : "text-zinc-400 hover:text-[#f4d1a0]"
                }`}
              >
                <FiServer className="text-xs" />
                <span>2nd: Full Stack</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.2 text-[9px] font-bold ${
                    activeCategory === "fullstack"
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-zinc-300"
                  }`}
                >
                  {fullstackProjects.length}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* VIEW 1: ANIMATION TYPE MODE (Interactive Animated Showcase)  */}
        {/* ============================================================ */}
        {displayMode === "animation" && (
          <div className="animate-project-in mb-24">
            {/* Main Showcase Hero Card */}
            <div
              className="relative overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br from-[#121315]/95 via-[#0e0f11]/90 to-[#09090b]/95 p-6 md:p-10 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] transition-all duration-700"
              style={{
                boxShadow: `0 0 50px -10px ${activeProject.glowColor}`,
              }}
            >
              {/* Animated background radial spotlight */}
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full opacity-35 blur-3xl transition-all duration-1000"
                style={{ backgroundColor: activeProject.glowColor }}
              />

              {/* Top Bar of Showcase Card */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4d1a0]/15 text-[#f4d1a0] font-mono text-xs font-bold border border-[#f4d1a0]/30">
                    {String(currentIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      {activeProject.category === "frontend" ? "Section 1: Frontend" : "Section 2: Full Stack"}
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      {activeProject.badge}
                    </span>
                  </div>
                </div>

                {/* Autoplay & Navigation Controls */}
                <div className="flex items-center gap-3">
                  {/* Progress bar */}
                  <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 font-mono">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full bg-[#f4d1a0] transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/30 hover:bg-white/15 cursor-pointer"
                    title={isPlaying ? "Pause Autoplay" : "Resume Autoplay"}
                  >
                    {isPlaying ? <FiPause size={14} /> : <FiPlay size={14} className="ml-0.5" />}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={handlePrev}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/30 hover:bg-white/15 cursor-pointer"
                      title="Previous Project"
                    >
                      <FiChevronLeft size={16} />
                    </button>
                    <button
                      onClick={handleNext}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/30 hover:bg-white/15 cursor-pointer"
                      title="Next Project"
                    >
                      <FiChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Showcase Body: 2 Columns on Desktop */}
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Left Col: Info, Description, Highlights, Tech, Actions (5 cols) */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-3xl font-extrabold tracking-tight text-white transition-all sm:text-4xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-[#f4d1a0]">
                      {activeProject.subtitle}
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f4d1a0]">
                      Core Capabilities
                    </span>
                    {activeProject.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#f4d1a0]/20 text-[#f4d1a0]">
                          <FiCheck size={11} />
                        </div>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack pills */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 block mb-2">
                      Engineered With
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-zinc-200 shadow-sm"
                        >
                          <span style={{ color: tech.color }}>{tech.icon}</span>
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_25px_rgba(244,209,160,0.4)]"
                    >
                      <span>Launch Live Demo</span>
                      <FiArrowUpRight size={16} />
                    </a>

                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-all duration-300 hover:border-white/40 hover:bg-white/20 hover:text-[#f4d1a0]"
                      aria-label={`View ${activeProject.title} source code on GitHub`}
                    >
                      <FiGithub size={18} />
                    </a>
                  </div>
                </div>

                {/* Right Col: High-Res Interactive Visual Preview (7 cols) */}
                <div className="lg:col-span-7">
                  <div className="group/preview relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-white/15 bg-[#09090b] shadow-2xl">
                    <Image
                      src={activeProject.image}
                      alt={activeProject.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover/preview:scale-105"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

                    {/* Live overlay tag */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs text-white backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                        <span>Interactive Case Study</span>
                      </div>

                      <div className="rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-mono text-[#f4d1a0] backdrop-blur-md">
                        {activeProject.category.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Thumbnail Strip: Click to switch project with smooth animation */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between mb-3 text-xs text-zinc-400">
                  <span className="font-semibold tracking-wider uppercase text-[10px]">
                    Quick Switcher ({filteredProjects.length} Projects)
                  </span>
                  <span className="font-mono text-[11px]">
                    Click any card to inspect
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {filteredProjects.map((p, idx) => {
                    const isSelected = idx === currentIndex;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          setCurrentIndex(idx);
                          setProgress(0);
                        }}
                        className={`group/thumb text-left relative overflow-hidden rounded-xl border p-2.5 transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? "border-[#f4d1a0] bg-white/[0.08] shadow-[0_0_15px_rgba(244,209,160,0.2)]"
                            : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`text-[9px] font-bold uppercase tracking-wider ${
                              p.category === "frontend"
                                ? "text-purple-400"
                                : "text-emerald-400"
                            }`}
                          >
                            {p.category === "frontend" ? "Frontend" : "Full Stack"}
                          </span>
                          <span className="text-[9px] font-mono text-zinc-500">
                            #{idx + 1}
                          </span>
                        </div>
                        <p className="truncate text-xs font-semibold text-white group-hover/thumb:text-[#f4d1a0] transition-colors">
                          {p.title}
                        </p>
                        {isSelected && (
                          <div className="mt-2 h-0.5 w-full bg-[#f4d1a0] rounded-full" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* VIEW 2: DUAL SUBSECTIONS GRID VIEW                          */}
        {/* ============================================================ */}
        {displayMode === "grid" && (
          <div className="animate-project-in">
            {/* -------------------------------------------------------- */}
            {/* SUBSECTION 1: FRONTEND PROJECTS                         */}
            {/* -------------------------------------------------------- */}
            {showFrontend && (
              <div className="mb-24">
                <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                        <FiLayers size={20} />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#f4d1a0]">
                          Section 01
                        </span>
                        <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                          Frontend Projects
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2 max-w-xl text-xs text-zinc-400 sm:text-sm">
                      Interactive user interfaces, reactive component design systems, and fluid micro-interactions built for visual excellence and optimal performance.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                    <span>{frontendProjects.length} Frontend Applications</span>
                  </div>
                </div>

                {/* Frontend Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {frontendProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} index={idx} />
                  ))}
                </div>
              </div>
            )}

            {/* -------------------------------------------------------- */}
            {/* SUBSECTION 2: FULL STACK PROJECTS                        */}
            {/* -------------------------------------------------------- */}
            {showFullstack && (
              <div>
                <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                        <FiServer size={20} />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#f4d1a0]">
                          Section 02
                        </span>
                        <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
                          Full Stack Projects
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2 max-w-xl text-xs text-zinc-400 sm:text-sm">
                      Complete end-to-end architectures, distributed microservices, scalable databases, APIs, and real-time collaborative cloud platforms.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{fullstackProjects.length} Full-Stack Systems</span>
                  </div>
                </div>

                {/* Full Stack Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {fullstackProjects.map((project, idx) => (
                    <ProjectCard key={project.id} project={project} index={idx} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="project-card animate-project-in group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#121315]/90 p-5 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-white/25 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]"
      style={{
        boxShadow: `0 0 0 1px rgba(255, 255, 255, 0.05)`,
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Ambient background hover flare */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ backgroundColor: project.glowColor }}
      />

      <div>
        {/* Image Preview Container */}
        <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#09090b] border border-white/5">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Top badges over image */}
          <div className="absolute inset-x-3 top-3 flex items-center justify-between pointer-events-none">
            <span className="rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              {project.categoryLabel}
            </span>
            <span className="rounded-full border border-white/10 bg-[#f4d1a0]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black backdrop-blur-md">
              {project.badge}
            </span>
          </div>

          {/* Bottom gradient on image */}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121315] to-transparent pointer-events-none" />
        </div>

        {/* Title & Subtitle */}
        <div className="mb-3">
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#f4d1a0]">
              {project.title}
            </h4>
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-400">
            {project.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="mb-4 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
          {project.description}
        </p>

        {/* Feature Highlights */}
        <div className="mb-5 space-y-1.5 border-t border-white/5 pt-3">
          {project.highlights.map((highlight, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 text-[11px] text-zinc-400"
            >
              <FiCheck className="mt-0.5 shrink-0 text-[#f4d1a0]" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        {/* Technologies List */}
        <div className="mb-5 flex flex-wrap gap-1.5 border-t border-white/5 pt-3">
          {project.technologies.map((tech) => (
            <span
              key={tech.name}
              className="project-tech-pill inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <span style={{ color: tech.color }}>{tech.icon}</span>
              {tech.name}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-2.5 pt-1">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-demo flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_20px_rgba(244,209,160,0.3)]"
          >
            <span>Live Demo</span>
            <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-github inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:border-white/30 hover:bg-white/15 hover:text-[#f4d1a0]"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <FiGithub size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}
