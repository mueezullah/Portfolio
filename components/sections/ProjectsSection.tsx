"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import {
  FiGithub,
  FiArrowUpRight,
  FiArrowLeft,
  FiLayers,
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
import { HiSparkles } from "react-icons/hi2";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip);
}

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  period: string;
  projectType: string;
  role: string;
  description: string;
  highlights: string[];
  specs?: { label: string; value: string; icon?: string }[];
  techStack: string[];
  image: string;
  screenshots?: string[];
  githubUrl: string;
  liveUrl?: string;
  systemDesignUrl?: string;
  category: "fullstack" | "frontend";
  accentColor: string;
  gradient: string;
  badgeText: string;
  telemetry?: { label: string; stat: string }[];
};

const projectsData: Project[] = [
  {
    id: "resume-analyzer",
    number: "01",
    title: "AI RESUME ANALYZER",
    subtitle: "ATS-Optimised Resume Intelligence Engine",
    period: "Aug 2025",
    projectType: "AI Web Application",
    role: "Frontend Architecture & Engine",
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
    screenshots: ["/projects/ai_resume_analyzer.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    systemDesignUrl: "https://github.com/mueezullah",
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
    title: "FUNDING WEB-APP",
    subtitle: "Full-Stack Donation & Social Platform",
    period: "Feb 2026 – Present",
    projectType: "Full-Stack Platform",
    role: "Full-Stack Engineer & DevOps",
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
    screenshots: ["/projects/funding_webapp.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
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
    title: "SYNCSPACE COLLABORATION",
    subtitle: "Real-Time Multiplayer Workspace & Infinite Canvas",
    period: "Nov 2025 – Jan 2026",
    projectType: "Collaborative SaaS Suite",
    role: "Lead Systems Architect",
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
    screenshots: ["/projects/syncspace_saas.jpg"],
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
  {
    id: "devpulse",
    number: "04",
    title: "DEVPULSE DEVOPS HUB",
    subtitle: "Cloud Telemetry & Automated Uptime Monitor",
    period: "Oct 2025 – Dec 2025",
    projectType: "Distributed Cloud Platform",
    role: "Backend & Systems Engineer",
    description:
      "Full-stack server telemetry and automated incident response platform. Aggregates microservice health, real-time database queries, automated webhook dispatching, and live log streaming with sub-second alerting.",
    highlights: [
      "High-throughput metric ingestion pipeline handling over 10,000 telemetry events per minute",
      "Automated alerting engine dispatching webhooks to Discord, Slack, and PagerDuty with zero delay",
      "Interactive monitoring dashboards visualizing CPU, memory, latency, and uptime health graphs",
    ],
    specs: [
      { label: "Throughput", value: "10,000+ Events/min", icon: "⚡" },
      { label: "Alerting", value: "Multi-Channel Webhooks", icon: "🔔" },
      { label: "Storage", value: "Time-Series Postgres + Redis", icon: "📊" },
    ],
    techStack: [
      "Node.js",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    image: "/projects/devpulse_telemetry.jpg",
    screenshots: ["/projects/devpulse_telemetry.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    systemDesignUrl: "https://github.com/mueezullah",
    category: "fullstack",
    accentColor: "#10b981",
    gradient:
      "linear-gradient(135deg, rgb(6, 78, 59) 0%, rgb(4, 120, 87) 40%, rgb(16, 185, 129) 80%, rgb(167, 243, 208) 100%)",
    badgeText: "DevOps & Telemetry",
    telemetry: [
      { label: "Uptime", stat: "99.98%" },
      { label: "Alert Delay", stat: "<120ms" },
    ],
  },
  {
    id: "lumina-shop",
    number: "05",
    title: "LUMINA LUXURY COMMERCE",
    subtitle: "3D Visualizer & Immersive Storefront",
    period: "Sep 2025 – Oct 2025",
    projectType: "Digital Commerce Experience",
    role: "Frontend UI/UX Specialist",
    description:
      "Cinematic digital commerce experience crafted for high-end boutique brands, featuring interactive 360° product exploration, instant search, and fluid state synchronisation.",
    highlights: [
      "Smooth 60fps view transitions and micro-interactions optimized for high refresh rates",
      "Instant faceted filtering and search with optimistic UI updates and zero layout shift",
      "Mobile-first gesture navigation, intuitive modal drawer checkout, and Stripe integration",
    ],
    specs: [
      { label: "Rendering", value: "SSR + Edge ISR Caching", icon: "🚀" },
      { label: "Transitions", value: "60 FPS Micro-Interactions", icon: "✨" },
      { label: "Payments", value: "Stripe Embedded Checkout", icon: "💳" },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Stripe API"],
    image: "/projects/lumina_shop.jpg",
    screenshots: ["/projects/lumina_shop.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    category: "frontend",
    accentColor: "#ec4899",
    gradient:
      "linear-gradient(135deg, rgb(131, 24, 67) 0%, rgb(190, 24, 93) 40%, rgb(236, 72, 153) 80%, rgb(251, 207, 232) 100%)",
    badgeText: "Luxury Commerce",
    telemetry: [
      { label: "Lighthouse", stat: "98/100" },
      { label: "Checkout", stat: "Instant" },
    ],
  },
  {
    id: "nexus-ui",
    number: "06",
    title: "NEXUS UI STUDIO",
    subtitle: "Design System & Accessible Component Kit",
    period: "Jul 2025 – Aug 2025",
    projectType: "Design System Kit",
    role: "Design Systems Engineer",
    description:
      "Enterprise design system and live interactive playground with 40+ accessible UI primitives, fluid tokens, real-time theme tweaking, and sub-millisecond styling response.",
    highlights: [
      "40+ WCAG AAA compliant accessible primitives with keyboard navigation and screen reader support",
      "Dynamic real-time theme builder with exportable CSS custom properties and JSON tokens",
      "Zero-runtime styling overhead with optimized Tailwind v4 token compiler integration",
    ],
    specs: [
      { label: "Accessibility", value: "WCAG AAA Compliant", icon: "♿" },
      { label: "Primitives", value: "40+ Accessible Components", icon: "🧩" },
      { label: "Tokens", value: "Dynamic Runtime Exporter", icon: "🎨" },
    ],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Storybook"],
    image: "/projects/nexus_ui.jpg",
    screenshots: ["/projects/nexus_ui.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    category: "frontend",
    accentColor: "#6366f1",
    gradient:
      "linear-gradient(135deg, rgb(49, 46, 129) 0%, rgb(67, 56, 202) 40%, rgb(99, 102, 241) 80%, rgb(199, 210, 254) 100%)",
    badgeText: "Design Systems",
    telemetry: [
      { label: "Coverage", stat: "100% WCAG" },
      { label: "Components", stat: "40+ Core" },
    ],
  },
];

function renderTechIcon(tech: string) {
  switch (tech) {
    case "React":
    case "React Router":
      return <SiReact className="text-[#61DAFB] text-xs" />;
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // References
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const listTrackRef = useRef<HTMLDivElement | null>(null);
  const portraitCardRef = useRef<HTMLDivElement | null>(null);
  const itemButtonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Detail view references
  const detailModalRef = useRef<HTMLDivElement | null>(null);
  const heroImageContainerRef = useRef<HTMLDivElement | null>(null);
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);
  const detailBodyRef = useRef<HTMLDivElement | null>(null);
  const backButtonRef = useRef<HTMLButtonElement | null>(null);

  const savedScrollY = useRef(0);
  const isAnimating = useRef(false);
  const scrollTriggerInstance = useRef<ScrollTrigger | null>(null);

  // Lock body scroll when detail view is open
  useEffect(() => {
    if (isDetailOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isDetailOpen]);

  // Sync active project and list vertical translation from scroll
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const listTrack = listTrackRef.current;
    if (!section || !stage || !listTrack) return;

    let handleResize: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const updatePosition = (progress: number) => {
        if (!stageRef.current || !listContainerRef.current || !listTrackRef.current) return;
        const totalProjects = projectsData.length;
        const rawIndex = progress * (totalProjects - 1);
        const closestIndex = Math.min(
          totalProjects - 1,
          Math.max(0, Math.round(rawIndex))
        );
        setActiveIndex(closestIndex);

        const btns = itemButtonsRef.current;
        const container = listContainerRef.current;
        const track = listTrackRef.current;

        const containerRect = container.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;

        const baseIndex = Math.floor(rawIndex);
        const nextIndex = Math.min(totalProjects - 1, baseIndex + 1);
        const fraction = rawIndex - baseIndex;

        const baseBtn = btns[baseIndex];
        const nextBtn = btns[nextIndex];

        let currentCenter = 0;
        if (baseBtn && nextBtn) {
          const bC = baseBtn.offsetTop + baseBtn.offsetHeight / 2;
          const nC = nextBtn.offsetTop + nextBtn.offsetHeight / 2;
          currentCenter = bC + fraction * (nC - bC);
        } else if (baseBtn) {
          currentCenter = baseBtn.offsetTop + baseBtn.offsetHeight / 2;
        }

        const targetY = viewportCenter - containerRect.top - currentCenter;
        gsap.set(track, { y: targetY });
      };

      // Create ScrollTrigger to monitor scroll through the sticky runway
      scrollTriggerInstance.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        onUpdate: (self) => {
          if (isAnimating.current || isDetailOpen) return;
          updatePosition(self.progress);
        },
      });

      // Position initially at current progress
      requestAnimationFrame(() => {
        if (scrollTriggerInstance.current) {
          updatePosition(scrollTriggerInstance.current.progress || 0);
        }
      });

      handleResize = () => {
        if (scrollTriggerInstance.current) {
          updatePosition(scrollTriggerInstance.current.progress || 0);
        }
      };
      window.addEventListener("resize", handleResize);
    }, section);

    return () => {
      if (handleResize) {
        window.removeEventListener("resize", handleResize);
      }
      ctx.revert();
    };
  }, [isDetailOpen]);

  // Smooth scroll to an item when clicked
  const scrollToProjectIndex = useCallback((index: number) => {
    const st = scrollTriggerInstance.current;
    if (!st) return;
    const totalProjects = projectsData.length;
    const targetProgress = index / (totalProjects - 1);
    const targetScrollY = st.start + targetProgress * (st.end - st.start);

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  }, []);

  // Handle clicking on a project item in the list
  const handleItemClick = (index: number) => {
    if (isAnimating.current) return;
    if (index === activeIndex) {
      handleOpenProject(projectsData[index]);
    } else {
      scrollToProjectIndex(index);
    }
  };

  // PART 2: OPEN ANIMATION (FLIP Shared-Element Transition)
  const handleOpenProject = (project: Project) => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    // Check reduced motion preference
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    savedScrollY.current = window.scrollY;
    setSelectedProject(project);
    setIsDetailOpen(true);

    if (prefersReducedMotion) {
      // Accessible instant fade
      setTimeout(() => {
        if (detailModalRef.current) {
          gsap.fromTo(
            detailModalRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.25 }
          );
        }
        isAnimating.current = false;
        backButtonRef.current?.focus();
      }, 20);
      return;
    }

    // Capture initial portrait card bounding box (FLIP: First)
    const cardEl = portraitCardRef.current;
    const cardRect = cardEl
      ? cardEl.getBoundingClientRect()
      : {
          top: window.innerHeight / 2 - 240,
          left: window.innerWidth * 0.6,
          width: 380,
          height: 506,
        };

    // 1. Other list items and clicked name fade out quickly (about 0.2-0.3s)
    if (listTrackRef.current) {
      gsap.to(listTrackRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
      });
    }

    // Defer next tick to allow detail modal DOM to mount
    requestAnimationFrame(() => {
      const heroEl = heroImageContainerRef.current;
      const overlayEl = heroOverlayRef.current;
      const bodyEl = detailBodyRef.current;
      const backBtn = backButtonRef.current;

      if (!heroEl) {
        isAnimating.current = false;
        return;
      }

      // Initial state of hero image (positioned exactly over portrait card)
      gsap.set(heroEl, {
        position: "fixed",
        top: cardRect.top,
        left: cardRect.left,
        width: cardRect.width,
        height: cardRect.height,
        borderRadius: "24px",
        zIndex: 100,
      });

      if (overlayEl) gsap.set(overlayEl, { opacity: 0, y: 40 });
      if (bodyEl) gsap.set(bodyEl, { opacity: 0, y: 30 });
      if (backBtn) gsap.set(backBtn, { opacity: 0 });

      heroEl.style.willChange = "top, left, width, height, border-radius";

      // 2. Right-side image grows and morphs into full bleed hero (0.8-1s, power3.inOut, object-fit: cover)
      gsap.to(heroEl, {
        top: 0,
        left: 0,
        width: "100%",
        height: "78vh",
        borderRadius: "0px",
        duration: 0.88,
        ease: "power3.inOut",
        onComplete: () => {
          if (!heroEl) return;
          heroEl.style.willChange = "auto";

          // Relocate to relative flow in detail view so it scrolls naturally
          gsap.set(heroEl, {
            position: "relative",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 1,
          });

          // 3. Project title and small label fade/rise in over bottom-left of hero
          if (overlayEl) {
            gsap.to(overlayEl, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power3.out",
            });
          }

          // 4. Detail content below hero fades in after hero is done
          if (bodyEl) {
            gsap.to(bodyEl, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
            });
          }

          // Fade in back button
          if (backBtn) {
            gsap.to(backBtn, {
              opacity: 1,
              duration: 0.35,
            });
            backBtn.focus();
          }

          isAnimating.current = false;
        },
      });
    });
  };

  // PART 4: BACK / CLOSE ANIMATION (Reverse FLIP)
  const handleCloseProject = useCallback(() => {
    if (isAnimating.current || !selectedProject) return;
    isAnimating.current = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      if (detailModalRef.current) {
        gsap.to(detailModalRef.current, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            window.scrollTo({ top: savedScrollY.current, behavior: "instant" });
            setIsDetailOpen(false);
            setSelectedProject(null);
            isAnimating.current = false;
            itemButtonsRef.current[activeIndex]?.focus();
          },
        });
      }
      return;
    }

    const heroEl = heroImageContainerRef.current;
    const overlayEl = heroOverlayRef.current;
    const bodyEl = detailBodyRef.current;
    const backBtn = backButtonRef.current;
    const modalEl = detailModalRef.current;

    // 1. Detail content and hero title fade out quickly
    gsap.to([backBtn, overlayEl, bodyEl].filter(Boolean), {
      opacity: 0,
      y: 15,
      duration: 0.22,
      ease: "power2.in",
    });

    // 2. Reset modal scroll to 0 so hero begins at viewport top
    if (modalEl) {
      modalEl.scrollTop = 0;
    }

    // 3. Re-anchor hero element to fixed top of screen
    if (heroEl) {
      gsap.set(heroEl, {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "78vh",
        borderRadius: "0px",
        zIndex: 100,
      });

      // Target bounding box of portrait card in the list view
      const targetRect = portraitCardRef.current?.getBoundingClientRect() || {
        top: window.innerHeight / 2 - 240,
        left: window.innerWidth * 0.6,
        width: 380,
        height: 506,
      };

      heroEl.style.willChange = "top, left, width, height, border-radius";

      // 4. Hero shrinks back down into portrait card on the right side
      gsap.to(heroEl, {
        top: targetRect.top,
        left: targetRect.left,
        width: targetRect.width,
        height: targetRect.height,
        borderRadius: "24px",
        duration: 0.8,
        ease: "power3.inOut",
        onComplete: () => {
          if (heroEl) heroEl.style.willChange = "auto";

          // Unmount detail view
          setIsDetailOpen(false);
          setSelectedProject(null);

          // Restore saved scroll position (body scroll unlock is handled by useEffect)
          window.scrollTo({ top: savedScrollY.current, behavior: "instant" });

          // Fade list back in
          if (listTrackRef.current) {
            gsap.to(listTrackRef.current, {
              opacity: 1,
              duration: 0.25,
              ease: "power2.out",
            });
          }

          isAnimating.current = false;

          // Return keyboard focus to the clicked item
          setTimeout(() => {
            itemButtonsRef.current[activeIndex]?.focus();
          }, 50);
        },
      });
    }
  }, [activeIndex, selectedProject]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDetailOpen && !isAnimating.current) {
        handleCloseProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDetailOpen, handleCloseProject]);

  // Focus trap inside detail view
  useEffect(() => {
    if (!isDetailOpen) return;

    const modal = detailModalRef.current;
    if (!modal) return;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = modal.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    modal.addEventListener("keydown", handleTabKey);
    return () => modal.removeEventListener("keydown", handleTabKey);
  }, [isDetailOpen]);

  const activeProject = projectsData[activeIndex];

  return (
    <>
      {/* ============================================================ */}
      {/* PART 1: THE LIST & STICKY STAGE                               */}
      {/* ============================================================ */}
      <section
        ref={sectionRef}
        id="work"
        className="relative w-full bg-[#09090b] text-white selection:bg-[#f4d1a0]/30 selection:text-white"
        style={{ height: `${projectsData.length * 85 + 25}vh` }}
        aria-label="Featured Projects Showcase"
      >
        {/* Navigation Anchors */}
        <div id="projects" className="absolute -top-24 pointer-events-none" />

        {/* Ambient Stage Lighting */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute top-1/4 left-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[220px] transition-colors duration-700"
            style={{ backgroundColor: activeProject.accentColor }}
          />
          <div className="absolute top-2/3 right-10 h-[500px] w-[500px] rounded-full bg-violet-600/5 blur-[200px]" />
        </div>

        {/* Sticky Stage Viewport Container */}
        <div
          ref={stageRef}
          className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-6 md:px-10"
        >
          <div className="relative mx-auto w-full max-w-7xl h-full flex flex-col justify-center">
            {/* Top Section Eyebrow Strip - Aligned with left of max-w-7xl content */}
            <div className="absolute top-6 sm:top-10 left-0 z-20 flex items-center gap-2 text-xs font-mono tracking-widest text-[#f4d1a0] uppercase select-none pointer-events-none">
              <HiSparkles className="text-amber-400" />
              <span>SELECTED WORKS ({projectsData.length})</span>
            </div>

            {/* Top Section Index Counter - Aligned with right of max-w-7xl content */}
            <div className="absolute top-6 sm:top-10 right-0 z-20 font-mono text-xs text-zinc-500 uppercase tracking-widest select-none pointer-events-none">
              <span className="font-bold text-white">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>{" "}
              / {String(projectsData.length).padStart(2, "0")}
            </div>

            {/* Main Two-Side Layout */}
            <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            {/* ──────────────────────────────────────────────────────────
                LEFT SIDE: Vertical List of Project Names
                Only active item is full color & opacity; others are faded
            ────────────────────────────────────────────────────────── */}
            <div
              ref={listContainerRef}
              className="lg:col-span-7 h-full relative overflow-hidden select-none"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)",
              }}
            >
              <div
                ref={listTrackRef}
                className="absolute top-0 left-0 w-full flex flex-col items-start transition-opacity duration-300 will-change-transform"
              >
                {projectsData.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      ref={(el) => {
                        itemButtonsRef.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => handleItemClick(idx)}
                      className="group flex items-baseline gap-3 sm:gap-5 lg:gap-6 py-4 sm:py-5 lg:py-6 text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4d1a0] rounded-xl transition-all duration-300"
                      aria-label={`${project.title} - Click to ${isActive ? "open details" : "scroll into view"}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {/* Index Number */}
                      <span
                        className={`font-mono text-xs sm:text-sm lg:text-base font-bold transition-all duration-400 shrink-0 ${
                          isActive
                            ? "text-[#f4d1a0] scale-110"
                            : "text-zinc-600 group-hover:text-zinc-400"
                        }`}
                      >
                        {project.number}
                      </span>

                      {/* Project Name: Big, bold, uppercase, one line */}
                      <span
                        className={`font-outfit font-black uppercase tracking-tight text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] leading-[1.05] transition-all duration-400 whitespace-nowrap overflow-hidden text-ellipsis ${
                          isActive
                            ? "text-white opacity-100 drop-shadow-[0_4px_24px_rgba(255,255,255,0.15)] translate-x-1"
                            : "text-zinc-500 opacity-25 group-hover:opacity-60"
                        }`}
                      >
                        {project.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────
                RIGHT SIDE: 3:4 Portrait Image Card for Active Project
                Soft crossfade (0.45s) when active project changes
            ────────────────────────────────────────────────────────── */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center relative">
              {/* Outer Ambient Glow */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-[34px] opacity-25 blur-3xl transition-all duration-700"
                style={{
                  background: activeProject.gradient,
                }}
              />

              {/* Portrait Card Frame */}
              <div
                ref={portraitCardRef}
                onClick={() => handleOpenProject(activeProject)}
                className="group relative aspect-[3/4] w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[380px] xl:max-w-[420px] max-h-[62vh] rounded-[24px] overflow-hidden border border-white/10 bg-[#121315] shadow-[0_30px_70px_rgba(0,0,0,0.85)] cursor-pointer transition-transform duration-500 hover:scale-[1.02] active:scale-[0.99] select-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenProject(activeProject);
                  }
                }}
                aria-label={`Open details for active project: ${activeProject.title}`}
              >
                {/* Images Layer with Soft 0.45s Crossfade */}
                {projectsData.map((project, idx) => (
                  <div
                    key={project.id}
                    className="absolute inset-0 transition-all duration-500 ease-out"
                    style={{
                      opacity: idx === activeIndex ? 1 : 0,
                      transform: idx === activeIndex ? "scale(1)" : "scale(1.05)",
                      pointerEvents: idx === activeIndex ? "auto" : "none",
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  </div>
                ))}

                {/* Top Badge Overlay */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-mono font-semibold tracking-wider uppercase backdrop-blur-md"
                    style={{
                      backgroundColor: `${activeProject.accentColor}25`,
                      border: `1px solid ${activeProject.accentColor}45`,
                      color: activeProject.accentColor,
                    }}
                  >
                    {activeProject.badgeText}
                  </span>

                  <span className="font-mono text-[11px] text-zinc-400 bg-black/50 px-2.5 py-0.5 rounded-full backdrop-blur-md">
                    {activeProject.period}
                  </span>
                </div>

                {/* Bottom Click to View Prompt */}
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between z-10 pointer-events-none">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      {activeProject.projectType}
                    </p>
                    <p className="text-sm font-bold text-white font-outfit">
                      {activeProject.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white px-3 py-1.5 backdrop-blur-md border border-white/20 transition-all duration-300 group-hover:bg-white group-hover:text-black text-white text-xs font-mono font-semibold">
                    <span>EXPLORE</span>
                    <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* ============================================================ */}
      {/* PART 2 & 3: FULL PROJECT DETAIL VIEW & FLIP HERO EXPAND       */}
      {/* ============================================================ */}
      {isDetailOpen && selectedProject && (
        <div
          ref={detailModalRef}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#09090b] text-white selection:bg-[#f4d1a0]/30 selection:text-white"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} Detail View`}
        >
          {/* Fixed BACK Button (Always visible while scrolling inside detail view) */}
          <button
            ref={backButtonRef}
            onClick={handleCloseProject}
            type="button"
            className="fixed top-6 right-6 sm:top-8 sm:right-10 z-[120] flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-mono uppercase tracking-wider text-white backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-white hover:text-black hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] active:scale-95 cursor-pointer shadow-2xl"
            aria-label="Back to projects list (Press Escape to close)"
          >
            <FiArrowLeft className="text-base" />
            <span>BACK</span>
          </button>

          {/* ──────────────────────────────────────────────────────────
              HERO IMAGE (Full width, 78vh, full bleed edge to edge)
              Shared-Element FLIP expands directly into this slot
          ────────────────────────────────────────────────────────── */}
          <div className="relative w-full h-[78vh] overflow-hidden bg-black">
            <div
              ref={heroImageContainerRef}
              className="relative w-full h-full overflow-hidden"
            >
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />

              {/* Dark Gradient Overlay for Typography Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-black/20 pointer-events-none" />
            </div>

            {/* Project Title & Label over bottom-left of hero */}
            <div
              ref={heroOverlayRef}
              className="absolute bottom-8 sm:bottom-12 inset-x-0 z-20 pointer-events-none"
            >
              <div className="w-full max-w-7xl mx-auto px-6 md:px-10">
                <div className="max-w-4xl">
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest backdrop-blur-md"
                      style={{
                        backgroundColor: `${selectedProject.accentColor}25`,
                        border: `1px solid ${selectedProject.accentColor}50`,
                        color: selectedProject.accentColor,
                      }}
                    >
                      {selectedProject.badgeText}
                    </span>
                    <span className="text-zinc-400 font-mono text-xs">
                      • {selectedProject.period}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-outfit uppercase tracking-tight text-white leading-none">
                    {selectedProject.title}
                  </h1>

                  <p className="mt-3 text-sm sm:text-lg text-zinc-300 font-medium font-outfit max-w-2xl leading-relaxed">
                    {selectedProject.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ──────────────────────────────────────────────────────────
              DETAIL CONTENT BELOW HERO (Fades in after hero is expanded)
          ────────────────────────────────────────────────────────── */}
          <div ref={detailBodyRef} className="w-full">
            {/* Two-Column Block: Overview vs Metadata */}
            <div className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-12 sm:pt-16 pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                {/* Left Column (Wider): Overview & Description */}
                <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-start">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold mb-3">
                    OVERVIEW
                  </span>

                  <p className="text-base sm:text-lg lg:text-xl text-zinc-200 leading-relaxed font-outfit font-light">
                    {selectedProject.description}
                  </p>

                  {/* Feature Highlights */}
                  {selectedProject.highlights &&
                    selectedProject.highlights.length > 0 && (
                      <div className="mt-8 space-y-3 w-full">
                        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold block mb-2">
                          KEY ARCHITECTURAL HIGHLIGHTS
                        </span>
                        {selectedProject.highlights.map((highlight, hIdx) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 leading-snug"
                          >
                            <span
                              className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px]"
                              style={{
                                backgroundColor: `${selectedProject.accentColor}25`,
                                color: selectedProject.accentColor,
                              }}
                            >
                              <HiSparkles size={10} />
                            </span>
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    )}

                  {/* Architecture Specs (If available) */}
                  {selectedProject.specs && selectedProject.specs.length > 0 && (
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                      {selectedProject.specs.map((spec, sIdx) => (
                        <div
                          key={sIdx}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left"
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-xs">{spec.icon}</span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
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
                </div>

                {/* Right Column: Project Type, Role, Tech Stack, Links */}
                <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6 lg:border-l lg:border-white/10 lg:pl-10">
                  {/* PROJECT TYPE */}
                  {selectedProject.projectType && (
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold block">
                        PROJECT TYPE
                      </span>
                      <p className="text-sm sm:text-base font-semibold text-zinc-200 mt-1 uppercase font-mono">
                        {selectedProject.projectType}
                      </p>
                    </div>
                  )}

                  {/* ROLE */}
                  {selectedProject.role && (
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold block">
                        ROLE
                      </span>
                      <p className="text-sm sm:text-base font-semibold text-zinc-200 mt-1 uppercase font-mono">
                        {selectedProject.role}
                      </p>
                    </div>
                  )}

                  {/* TECH STACK */}
                  {selectedProject.techStack &&
                    selectedProject.techStack.length > 0 && (
                      <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold block mb-2">
                          TECH STACK
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProject.techStack.map((tech) => (
                            <div
                              key={tech}
                              className="flex items-center gap-1.5 rounded-md border border-white/10 bg-[#161719] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                            >
                              {renderTechIcon(tech)}
                              <span>{tech}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* LINKS (Live Demo, GitHub, Architecture) */}
                  {(selectedProject.liveUrl ||
                    selectedProject.githubUrl ||
                    selectedProject.systemDesignUrl) && (
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold block mb-2">
                        LINKS
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {selectedProject.liveUrl && (
                          <a
                            href={selectedProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_20px_rgba(244,209,160,0.4)] active:scale-95"
                          >
                            <span>Live Demo</span>
                            <FiArrowUpRight size={13} />
                          </a>
                        )}

                        {selectedProject.githubUrl && (
                          <a
                            href={selectedProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10 active:scale-95"
                          >
                            <FiGithub size={13} />
                            <span>Source Code</span>
                          </a>
                        )}

                        {selectedProject.systemDesignUrl && (
                          <a
                            href={selectedProject.systemDesignUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-300 transition-all duration-300 hover:bg-amber-500/20 active:scale-95"
                          >
                            <FiLayers size={13} />
                            <span>Architecture</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Screenshots Gallery Section (If screenshots exist) */}
            {selectedProject.screenshots &&
              selectedProject.screenshots.length > 0 && (
                <div className="w-full max-w-7xl mx-auto px-6 md:px-10 pb-28 border-t border-white/10 pt-14">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold block mb-8">
                    PROJECT SHOWCASE & INTERFACE VIEWS
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {selectedProject.screenshots.map((shot, sIndex) => (
                      <div
                        key={sIndex}
                        className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#121315] shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
                      >
                        <Image
                          src={shot}
                          alt={`${selectedProject.title} screenshot ${sIndex + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                      </div>
                    ))}
                  </div>

                  {/* Bottom Return CTA */}
                  <div className="mt-16 flex justify-center">
                    <button
                      onClick={handleCloseProject}
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-mono uppercase tracking-wider text-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer shadow-xl active:scale-95"
                    >
                      <FiArrowLeft size={14} />
                      <span>RETURN TO ALL PROJECTS</span>
                    </button>
                  </div>
                </div>
              )}
          </div>
        </div>
      )}
    </>
  );
}
