"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { MOTION } from "@/lib/animations/tokens";
import {
  FiGithub,
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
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
import { InteractiveDotGrid } from "@/components/InteractiveDotGrid";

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
    id: "fundme",
    number: "01",
    title: "FUNDME",
    subtitle: "Full-Stack Crowdfunding & Social Platform",
    period: "Feb 2026 – Sept 2026",
    projectType: "Full-Stack Platform",
    role: "Full-Stack Engineer & DevOps",
    description:
      "FundMe is a full-stack crowdfunding platform developed using the PERN stack. It allows users to create fundraising campaigns, interact through a social feed, follow creators and donate securely through Stripe. The platform includes JWT authentication, role-based access control, PostgreSQL database management with Prisma and raw SQL, AWS S3 media uploads, Didit KYC verification and administrator and creator dashboards. It was designed as a modular, scalable application and deployed using Docker, AWS Lambda, Netlify and GitHub Actions.",
    highlights: [
      "Designed and implemented a 14-module REST API covering 50 endpoint definitions.",
      "Designed a 9-model PostgreSQL schema with relationships, indexes, unique constraints and cascading deletion.",
      "Built a financial transaction layer that synchronizes donation records and campaign totals atomically.",
      "Implemented access and refresh-token authentication with automatic frontend token renewal.",
      "Created a role-based authorization system across 4 user roles.",
      "Added Stripe webhook reconciliation to reduce payment failure and browser-disconnect risks.",
      "Implemented an AWS S3 media workflow with signed upload and viewing URLs.",
      "Developed a social system supporting campaigns and posts through shared likes and comment relationships.",
      "Containerized and deployed the frontend and backend independently using Docker, AWS, Nginx and Netlify.",
      "Configured GitHub Actions CI/CD for frontend validation, Docker builds and production deployment.",
    ],
    specs: [
      { label: "Database", value: "PostgreSQL (NeonDB) + Prisma ORM", icon: "🐘" },
      { label: "Payments", value: "Stripe API + AWS S3 Presigned URLs", icon: "💳" },
      { label: "Security", value: "JWT Authentication + Role-Based Access Control", icon: "🛡️" },
      { label: "DevOps", value: "AWS Lambda + Docker + GitHub Actions", icon: "🐳" },
    ],
    techStack: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Vite",
      "Axios",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "REST APIs",
      "JWT authentication",
      "bcrypt",
      "Role-Based Access Control",
      "Stripe Payments",
      "Didit KYC",
      "AWS S3",
      "Docker",
      "Nginx",
      "AWS Lambda (Serverless Framework)",
      "GitHub Actions",
      "Netlify",
      "Git",
      "ESLint",
    ],
    image: "/projects/funding-App-Images/Initial.png",
    screenshots: [
      "/projects/funding-App-Images/Screenshot 2026-12-10 233838.png",
      "/projects/funding-App-Images/Screenshot 2026-12-10 234417.png",
      "/projects/funding-App-Images/Screenshot 2026-12-10 234530.png",
      "/projects/funding-App-Images/Screenshot 2026-12-10 234345.png",
    ],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    systemDesignUrl: "https://github.com/mueezullah",
    category: "fullstack",
    accentColor: "#f59e0b",
    gradient:
      "linear-gradient(135deg, rgb(69, 26, 3) 0%, rgb(120, 53, 15) 40%, rgb(180, 83, 9) 80%, rgb(252, 211, 77) 100%)",
    badgeText: "Full-Stack",
    telemetry: [
      { label: "ACID Safe", stat: "100%" },
      { label: "Dockerized", stat: "Multi-Stage" },
    ],
  },
  {
    id: "resume-analyzer",
    number: "02",
    title: "AI RESUME ANALYZER",
    subtitle: "ATS-Optimised Resume Intelligence Engine",
    period: "Aug 2025",
    projectType: "Full-Stack AI Web Application",
    role: "Full-Stack Architecture & Engine",
    description:
      "A specialized AI web application using React Router, Tailwind CSS, Zustand, and Puter.js to analyze resumes for ATS compatibility, generating precision scores and actionable feedback on content, keywords, and typography structure.",
    highlights: [
      "ATS compatibility scoring engine with keyword parsing across varied industry job templates",
      "Interactive UI to help users optimize resume content and improve interview shortlisting outcomes",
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
    category: "fullstack",
    accentColor: "#a855f7",
    gradient:
      "linear-gradient(135deg, rgb(46, 16, 101) 0%, rgb(88, 28, 135) 45%, rgb(124, 58, 237) 85%, rgb(192, 132, 252) 100%)",
    badgeText: "Full-Stack",
    telemetry: [
      { label: "ATS Match", stat: "99.4%" },
      { label: "Parse Latency", stat: "180ms" },
    ],
  },
  {
    id: "sendflow",
    number: "03",
    title: "SENDFLOW",
    subtitle: "Bulk Email Outreach & Queue Platform",
    period: "Oct 2026 – Dec 2026",
    projectType: "Full-Stack SaaS Platform",
    role: "Full-Stack & Queue Architect",
    description:
      "A bulk email outreach app built with React, TypeScript, Node.js, Express, and PostgreSQL allowing users to send personalized campaigns with PDF resume attachments directly via their own Gmail accounts.",
    highlights: [
      "Designed a BullMQ and Redis job queue that sends emails with random delays, retries, and pause/resume/cancel controls",
      "Real-time campaign progress tracking streamed to the client through Socket.io",
      "Implemented open tracking, unsubscribe handling, automatic bounce blacklisting, and per-plan send limits to protect Gmail reputation",
    ],
    specs: [
      { label: "Job Queue", value: "BullMQ + Redis Workers", icon: "⚡" },
      { label: "Realtime", value: "Socket.io Live Progress", icon: "🔴" },
      { label: "Database", value: "PostgreSQL Campaign Store", icon: "🐘" },
      { label: "Deliverability", value: "Bounce Blacklist + Rate Limits", icon: "🛡️" },
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "Socket.io",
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
    badgeText: "Full-Stack",
    telemetry: [
      { label: "Queue", stat: "BullMQ" },
      { label: "Tracking", stat: "Live WS" },
    ],
  },
  {
    id: "lumina-shop",
    number: "04",
    title: "LUMINA COMMERCE",
    subtitle: "3D Visualizer & Immersive Storefront (Coming Soon)",
    period: "Upcoming",
    projectType: "Frontend Showcase (Placeholder)",
    role: "Frontend Developer",
    description:
      "Placeholder frontend project — an interactive boutique storefront with smooth view transitions, faceted filtering, and micro-interactions.",
    highlights: [
      "Smooth 60fps view transitions and micro-interactions optimized for high refresh rates",
      "Instant faceted filtering and search with optimistic UI updates",
      "Responsive layout and gesture-friendly navigation",
    ],
    specs: [
      { label: "Rendering", value: "Next.js App Router", icon: "🚀" },
      { label: "Transitions", value: "60 FPS Micro-Interactions", icon: "✨" },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/projects/lumina_shop.jpg",
    screenshots: ["/projects/lumina_shop.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    category: "frontend",
    accentColor: "#ec4899",
    gradient:
      "linear-gradient(135deg, rgb(131, 24, 67) 0%, rgb(190, 24, 93) 40%, rgb(236, 72, 153) 80%, rgb(251, 207, 232) 100%)",
    badgeText: "Frontend",
    telemetry: [
      { label: "Status", stat: "Upcoming" },
      { label: "Track", stat: "Frontend" },
    ],
  },
  {
    id: "nexus-ui",
    number: "05",
    title: "NEXUS UI STUDIO",
    subtitle: "Design System & Accessible Component Kit (Coming Soon)",
    period: "Upcoming",
    projectType: "Frontend Showcase (Placeholder)",
    role: "Frontend Developer",
    description:
      "Placeholder frontend project — an accessible component kit and live interactive playground with fluid design tokens and real-time theme customization.",
    highlights: [
      "Accessible UI primitives with keyboard navigation and focus management",
      "Dynamic theme builder with exportable CSS custom properties",
      "Zero-runtime styling with Tailwind CSS",
    ],
    specs: [
      { label: "Accessibility", value: "Keyboard & ARIA Ready", icon: "♿" },
      { label: "Tokens", value: "Dynamic Theme Exporter", icon: "🎨" },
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
    badgeText: "Frontend",
    telemetry: [
      { label: "Status", stat: "Upcoming" },
      { label: "Track", stat: "Frontend" },
    ],
  },
  {
    id: "aether-motion",
    number: "06",
    title: "AETHER MOTION",
    subtitle: "Interactive Editorial & Scroll Experience (Coming Soon)",
    period: "Upcoming",
    projectType: "Frontend Showcase (Placeholder)",
    role: "Frontend Developer",
    description:
      "Placeholder frontend project — an editorial showcase focused on smooth scroll choreography, kinetic typography, and interactive canvas effects.",
    highlights: [
      "Scroll-driven GSAP timelines paired with Lenis smooth scrolling",
      "Kinetic typography and fluid layout transitions",
      "Lightweight 60fps canvas background interactions",
    ],
    specs: [
      { label: "Motion", value: "GSAP + Lenis Choreography", icon: "⚡" },
      { label: "Performance", value: "60 FPS GPU-Accelerated", icon: "🚀" },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/devpulse_telemetry.jpg",
    screenshots: ["/projects/devpulse_telemetry.jpg"],
    githubUrl: "https://github.com/mueezullah",
    liveUrl: "https://github.com/mueezullah",
    category: "frontend",
    accentColor: "#10b981",
    gradient:
      "linear-gradient(135deg, rgb(6, 78, 59) 0%, rgb(4, 120, 87) 40%, rgb(16, 185, 129) 80%, rgb(167, 243, 208) 100%)",
    badgeText: "Frontend",
    telemetry: [
      { label: "Status", stat: "Upcoming" },
      { label: "Track", stat: "Frontend" },
    ],
  },
];

function renderTechIcon(tech: string) {
  switch (tech) {
    case "React":
    case "React.js":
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
    case "Stripe Payments":
      return <SiStripe className="text-[#635BFF] text-xs" />;
    case "Fastify":
      return <SiFastify className="text-white text-xs" />;
    case "Storybook":
      return <SiStorybook className="text-[#FF4785] text-xs" />;
    case "Framer Motion":
      return <SiFramer className="text-[#0055FF] text-xs" />;
    case "Express":
    case "Express.js":
      return <SiExpress className="text-white text-xs" />;
    case "Prisma ORM":
      return <SiPrisma className="text-[#5A67D8] text-xs" />;
    case "Zustand":
      return <FiBox className="text-[#a855f7] text-xs" />;
    case "Puter.js":
      return <FiCloud className="text-[#60a5fa] text-xs" />;
    case "AWS S3":
    case "AWS Lambda (Serverless Framework)":
      return <FiCloud className="text-[#FF9900] text-xs" />;
    case "D3.js":
      return <FiBarChart2 className="text-[#F9A03C] text-xs" />;
    default:
      return <FiCheck className="text-[#f4d1a0] text-xs" />;
  }
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"fullstack" | "frontend">("fullstack");
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredProjects = projectsData.filter(
    (project) => project.category === activeCategory,
  );

  // References
  const workSectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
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
  const isDetailOpenRef = useRef(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerInstance = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    isDetailOpenRef.current = isDetailOpen;
  }, [isDetailOpen]);

  // Cursor-reactive 3D tilt on portrait card (zero React re-renders)
  const handleCardMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = portraitCardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -5;
    const rotY = ((x - cx) / cx) * 5;

    card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.018, 1.018, 1.018)`;
  }, []);

  const handleCardMouseLeave = useCallback(() => {
    const card = portraitCardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  }, []);

  // Lock body scroll & hide navbar when detail view is open
  useEffect(() => {
    if (isDetailOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.setAttribute("data-project-open", "true");
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.documentElement.removeAttribute("data-project-open");
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.documentElement.removeAttribute("data-project-open");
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
    let cleanupHeadingListeners: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const workEl = workSectionRef.current;
      const headingEl = headingRef.current;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const applyWidthState = (t: number) => {
        if (!workEl) return;
        const clamped = Math.min(1, Math.max(0, t));
        const radius = 36 * (1 - clamped);
        workEl.style.width = `${80 + 20 * clamped}%`;
        workEl.style.borderRadius = `${radius.toFixed(2)}px`;
        workEl.style.clipPath =
          radius > 0.1 ? `inset(0 round ${radius.toFixed(2)}px)` : "none";
      };

      if (headingEl) {
        const letters = headingEl.querySelectorAll<HTMLElement>(".projects-letter");
        const accentRule = headingEl.querySelector<HTMLElement>(".projects-accent-rule");

        if (prefersReducedMotion) {
          gsap.set(letters, { yPercent: 0, rotateX: 0, opacity: 1 });
          if (accentRule) gsap.set(accentRule, { scaleX: 1, opacity: 1 });
        } else {
          const headingTl = gsap.timeline({
            scrollTrigger: {
              trigger: headingEl,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          headingTl.fromTo(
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

          if (accentRule) {
            headingTl.fromTo(
              accentRule,
              { scaleX: 0, opacity: 0 },
              {
                scaleX: 1,
                opacity: 1,
                duration: MOTION.duration.fast,
                ease: MOTION.ease.out,
              },
              "-=0.45"
            );
          }

          if (!window.matchMedia("(pointer: coarse)").matches) {
            const setters = Array.from(letters).map((letter) => ({
              setScale: gsap.quickTo(letter, "scale", { duration: 0.28, ease: "power3.out" }),
              setY: gsap.quickTo(letter, "y", { duration: 0.28, ease: "power3.out" }),
              setRotate: gsap.quickTo(letter, "rotateY", { duration: 0.28, ease: "power3.out" }),
              setOpacity: gsap.quickTo(letter, "opacity", { duration: 0.28, ease: "power3.out" }),
            }));

            const handleMouseMove = (event: MouseEvent) => {
              setters.forEach(({ setScale, setY, setRotate, setOpacity }, index) => {
                const rect = letters[index].getBoundingClientRect();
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

            headingEl.addEventListener("mousemove", handleMouseMove, { passive: true });
            headingEl.addEventListener("mouseleave", handleMouseLeave);

            cleanupHeadingListeners = () => {
              headingEl.removeEventListener("mousemove", handleMouseMove);
              headingEl.removeEventListener("mouseleave", handleMouseLeave);
            };
          }
        }
      }

      if (workEl && prefersReducedMotion) {
        applyWidthState(1);
      } else if (workEl && !prefersReducedMotion) {
        applyWidthState(0);

        let exitTrigger: ScrollTrigger | null = null;

        const enterTrigger = ScrollTrigger.create({
          trigger: workEl,
          start: "top bottom",
          endTrigger: section,
          end: "top top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!exitTrigger || exitTrigger.progress === 0) {
              applyWidthState(self.progress);
            }
          },
          onRefresh: (self) => {
            if (!exitTrigger || exitTrigger.progress === 0) {
              applyWidthState(self.progress);
            }
          },
        });

        exitTrigger = ScrollTrigger.create({
          trigger: workEl,
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress > 0) {
              applyWidthState(1 - self.progress);
            } else {
              applyWidthState(enterTrigger.progress);
            }
          },
          onRefresh: (self) => {
            if (self.progress > 0) {
              applyWidthState(1 - self.progress);
            } else {
              applyWidthState(enterTrigger.progress);
            }
          },
        });
      }

      const updatePosition = (progress: number) => {
        if (!stageRef.current || !listContainerRef.current || !listTrackRef.current) return;
        const totalProjects = filteredProjects.length;
        const rawIndex = progress * (totalProjects - 1);
        const closestIndex = Math.min(
          totalProjects - 1,
          Math.max(0, Math.round(rawIndex))
        );
        setActiveIndex(closestIndex);

        const btns = itemButtonsRef.current;
        const container = listContainerRef.current;
        const track = listTrackRef.current;

        const containerCenter = container.clientHeight / 2;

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

        const targetY = containerCenter - currentCenter;
        gsap.set(track, { y: targetY });

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress)})`;
        }
      };

      // Create ScrollTrigger once to monitor scroll through the sticky runway
      scrollTriggerInstance.current = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (isAnimating.current || isDetailOpenRef.current) return;
          updatePosition(self.progress);
        },
        onRefresh: (self) => {
          if (isAnimating.current || isDetailOpenRef.current) return;
          updatePosition(self.progress);
        },
      });

      // Position initially at current progress
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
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
      cleanupHeadingListeners?.();
      ctx.revert();
    };
  }, [activeCategory, filteredProjects.length]);

  // Smooth scroll to an item when clicked
  const scrollToProjectIndex = useCallback((index: number) => {
    const st = scrollTriggerInstance.current;
    if (!st) return;
    const totalProjects = filteredProjects.length;
    const targetProgress = index / (totalProjects - 1);
    const targetScrollY = st.start + targetProgress * (st.end - st.start);

    window.scrollTo({
      top: targetScrollY,
      behavior: "smooth",
    });
  }, [filteredProjects.length]);

  // Handle clicking on a project item in the list
  const handleItemClick = (index: number) => {
    if (isAnimating.current) return;
    if (index === activeIndex) {
      handleOpenProject(filteredProjects[index]);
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

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const handleCategoryChange = (category: "fullstack" | "frontend") => {
    if (category === activeCategory) return;
    itemButtonsRef.current = [];
    setActiveIndex(0);
    setActiveCategory(category);
  };

  return (
    <>
      {/* ============================================================ */}
      {/* PART 1: THE LIST & STICKY STAGE                               */}
      {/* ============================================================ */}
      <section
        id="work"
        ref={workSectionRef}
        className="relative z-20 mx-auto my-10 md:my-12 w-[80%] overflow-clip rounded-[36px] bg-[#F4F4F4] text-[#1D1D1D] selection:bg-black/15 selection:text-[#1D1D1D]"
        style={{ backgroundColor: "#F4F4F4", isolation: "isolate" }}
        aria-label="Featured Projects Showcase"
      >
        {/* Navigation Anchors */}
        <div id="projects" className="absolute top-0 pointer-events-none" />

        {/* Section Heading */}
        <div
          className="relative w-full bg-[#F4F4F4] pt-12 pb-8"
          style={{ backgroundColor: "#F4F4F4" }}
        >
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="flex w-full select-none flex-col items-center justify-center">
              <div ref={headingRef} className="projects-name-container flex flex-col items-center">
                <h2
                  aria-label="Projects"
                  className="flex justify-center overflow-hidden text-center font-outfit text-[clamp(3rem,9.5vw,8rem)] font-black uppercase leading-none tracking-[-0.05em] text-[#1D1D1D]"
                  style={{ perspective: "600px" }}
                >
                  {"Projects".split("").map((char, idx) => (
                    <span key={idx} className="inline-block overflow-hidden">
                      <span
                        aria-hidden="true"
                        className="projects-letter inline-block will-change-transform"
                      >
                        {char}
                      </span>
                    </span>
                  ))}
                </h2>
                <div
                  aria-hidden="true"
                  className="projects-accent-rule mt-3 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-transparent via-[#1D1D1D]/45 to-transparent will-change-transform sm:w-32"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Scroll Runway */}
        <div
          ref={sectionRef}
          className="relative z-10 w-full bg-[#F4F4F4]"
          style={{
            height: `${filteredProjects.length * 85 + 25}vh`,
            backgroundColor: "#F4F4F4",
          }}
        >
          {/* Sticky Stage Viewport Container */}
          <div
            ref={stageRef}
            className="sticky top-0 z-10 h-screen w-full bg-[#F4F4F4] flex items-center justify-center overflow-hidden px-5 sm:px-6 md:px-10"
            style={{ backgroundColor: "#F4F4F4" }}
          >
          <div className="relative mx-auto w-full max-w-7xl h-full flex flex-col justify-center">
            {/* 2-Part Category Switcher (Full Stack | Frontend) */}
            <div className="absolute top-16 sm:top-20 left-0 right-0 z-20 flex justify-center">
              <div
                className="inline-flex items-center gap-1 rounded-xl border px-2 py-1.5 backdrop-blur-md transition-all duration-300"
                style={{
                  borderColor: "rgba(255,255,255,0.1)",
                  backgroundColor: "rgba(15,15,15,0.75)",
                }}
                role="tablist"
                aria-label="Project categories"
              >
                {(
                  [
                    { id: "fullstack", label: "Full Stack" },
                    { id: "frontend", label: "Frontend" },
                  ] as const
                ).map((tab) => {
                  const isSelected = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleCategoryChange(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[14px] font-bold tracking-[-0.01em] transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "bg-[#f4d1a0] text-[#1D1D1D]"
                          : "text-zinc-300 hover:bg-white/8 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Two-Side Layout */}
            <div className="w-full h-full pt-14 pb-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 xl:gap-16 items-center">
            {/* ──────────────────────────────────────────────────────────
                LEFT SIDE: Vertical List of Project Names
                Only active item is full color & opacity; others are faded
            ────────────────────────────────────────────────────────── */}
            <div
              ref={listContainerRef}
              className="lg:col-span-7 h-[36vh] sm:h-[40vh] lg:h-full relative overflow-hidden select-none"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 22%, black 78%, transparent 100%)",
              }}
            >
              <div
                ref={listTrackRef}
                className="absolute top-0 left-0 w-full flex flex-col items-start transition-opacity duration-300 will-change-transform"
              >
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  const distance = Math.abs(idx - activeIndex);
                  const titleToneClass =
                    distance === 0
                      ? "text-[#1D1D1D] opacity-100 translate-x-1"
                      : distance === 1
                        ? "text-[#1D1D1D] opacity-40 group-hover:opacity-70"
                        : "text-[#1D1D1D] opacity-15 group-hover:opacity-50";
                  return (
                    <button
                      key={project.id}
                      ref={(el) => {
                        itemButtonsRef.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => handleItemClick(idx)}
                      className="group relative flex items-start gap-3 sm:gap-5 lg:gap-6 py-3.5 sm:py-4 lg:py-5 pl-3 sm:pl-4 text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-xl transition-all duration-300"
                      aria-label={`${project.title} - Click to ${isActive ? "open details" : "scroll into view"}`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {/* Active Vertical Accent Hairline */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-4 bottom-4 w-[2px] rounded-full transition-all duration-500 ${
                          isActive ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
                        }`}
                        style={{
                          backgroundColor: "#1D1D1D",
                        }}
                      />

                      {/* Project Name + Active Subtitle & Stack */}
                      <div className="min-w-0 flex-1">
                        <span
                          className={`block font-outfit font-black uppercase tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-[clamp(2rem,3.3vw,3.4rem)] leading-[1.04] transition-all duration-400 whitespace-nowrap overflow-hidden text-ellipsis ${titleToneClass}`}
                        >
                          {project.title}
                        </span>

                        {/* Active Project Micro-Context */}
                        <div
                          className={`hidden sm:flex flex-wrap items-center gap-2 overflow-hidden transition-all duration-400 ${
                            isActive
                              ? "mt-2 max-h-14 opacity-100 translate-x-1"
                              : "max-h-0 opacity-0"
                          }`}
                        >
                          <span className="text-xs font-outfit text-[#1D1D1D]/70 truncate max-w-[320px]">
                            {project.subtitle}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ──────────────────────────────────────────────────────────
                RIGHT SIDE: 3:4 Portrait Image Card for Active Project
                3D cursor tilt, specular glare, telemetry & dot rail
            ────────────────────────────────────────────────────────── */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center relative">
              <div className="relative flex items-center gap-4 xl:gap-5">
                {/* Portrait Card Frame */}
                <div
                  ref={portraitCardRef}
                  onClick={() => handleOpenProject(activeProject)}
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  className="group relative aspect-[3/4] w-[220px] sm:w-[270px] md:w-[300px] lg:w-[360px] xl:w-[400px] max-h-[45vh] lg:max-h-[64vh] rounded-[26px] overflow-hidden border border-black/10 bg-[#121315] shadow-[0_24px_60px_rgba(0,0,0,0.22)] cursor-pointer transition-transform duration-300 ease-out active:scale-[0.99] select-none will-change-transform"
                  style={{
                    transformStyle: "preserve-3d",
                    boxShadow: "0 24px 60px -15px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.16)",
                  }}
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
                  {/* Images Layer with Soft Crossfade */}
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
                      <div className="absolute inset-0 bg-black/45 pointer-events-none" />
                    </div>
                  ))}

                  {/* Top Badge Overlay */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none z-10">
                    <span
                      className="rounded-full px-3 py-1 text-[10px] font-mono font-semibold tracking-wider uppercase backdrop-blur-md"
                      style={{
                        backgroundColor: `#f4d1a025`,
                        border: `1px solid #f4d1a055`,
                        color: "#f4d1a0",
                      }}
                    >
                      {activeProject.badgeText}
                    </span>

                    <span className="font-mono text-[10px] text-zinc-300 bg-black/55 border border-white/10 px-2.5 py-0.5 rounded-full backdrop-blur-md">
                      {activeProject.period}
                    </span>
                  </div>

                  {/* Bottom Info + Telemetry + Explore CTA */}
                  <div className="absolute bottom-3.5 inset-x-3.5 z-10 pointer-events-none flex flex-col gap-2.5">
                    {activeProject.telemetry && activeProject.telemetry.length > 0 && (
                      <div className="hidden sm:grid grid-cols-2 gap-2">
                        {activeProject.telemetry.map((t) => (
                          <div
                            key={t.label}
                            className="rounded-xl border border-white/10 bg-black/55 px-2.5 py-1.5 backdrop-blur-md"
                          >
                            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                              {t.label}
                            </p>
                            <p className="font-mono text-xs font-bold text-white">
                              {t.stat}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/50 px-3 py-2.5 backdrop-blur-md">
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 truncate">
                          {activeProject.role}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-white font-outfit truncate">
                          {activeProject.title}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/20 transition-all duration-300 group-hover:bg-white group-hover:text-[#1D1D1D] text-white text-[11px] font-mono font-semibold">
                        <span>VIEW</span>
                        <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vertical Project Jump Rail (Desktop) */}
                <div
                  className="hidden lg:flex flex-col items-center gap-2.5 py-2"
                  aria-label="Project quick navigation"
                >
                  {filteredProjects.map((project, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => scrollToProjectIndex(idx)}
                        aria-label={`Jump to ${project.title}`}
                        className="group/dot relative flex h-5 w-5 items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-full"
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 ${
                            isActive
                              ? "h-5 w-1.5"
                              : "h-1.5 w-1.5 bg-black/25 group-hover/dot:bg-black/60"
                          }`}
                          style={
                            isActive
                              ? {
                                  backgroundColor: "#1D1D1D",
                                  boxShadow:
                                    "0 0 10px rgba(29, 29, 29, 0.45), 0 0 20px rgba(29, 29, 29, 0.25)",
                                }
                              : undefined
                          }
                        />
                      </button>
                    );
                  })}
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
          data-lenis-prevent
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#09090b] text-white selection:bg-[#f4d1a0]/30 selection:text-white"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} Detail View`}
        >
          {/* Interactive dot-grid background texture */}
          <InteractiveDotGrid className="fixed inset-0 z-0" />

          {/* Fixed BACK Button (Always visible while scrolling inside detail view) */}
          <button
            ref={backButtonRef}
            onClick={handleCloseProject}
            type="button"
            className="fixed top-6 left-6 sm:top-8 sm:left-10 z-[120] flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-mono uppercase tracking-wider text-white backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-white hover:text-[#1D1D1D] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] active:scale-95 cursor-pointer shadow-2xl"
            aria-label="Back to projects list (Press Escape to close)"
          >
            <FiArrowLeft className="text-base" />
            <span>BACK</span>
          </button>

          {/* ──────────────────────────────────────────────────────────
              HERO IMAGE (Full width, 78vh, full bleed edge to edge)
              Shared-Element FLIP expands directly into this slot
          ────────────────────────────────────────────────────────── */}
          <div className="relative z-10 w-full h-[78vh] overflow-hidden bg-black">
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

              {/* Dark Scrim Overlay for Typography Contrast */}
              <div className="absolute inset-0 bg-black/45 pointer-events-none" />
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
                        backgroundColor: `#f4d1a025`,
                        border: `1px solid ${selectedProject.accentColor}50`,
                        color: "#f4d1a0",
                      }}
                    >
                      {selectedProject.badgeText}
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
          <div ref={detailBodyRef} className="relative z-10 w-full">
            {/* Telemetry KPI Strip */}
            {selectedProject.telemetry && selectedProject.telemetry.length > 0 && (
              <div className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3 backdrop-blur-md">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 block">
                      Category
                    </span>
                    <span className="font-mono text-base sm:text-lg font-bold uppercase text-white">
                      {selectedProject.category}
                    </span>
                  </div>
                  {selectedProject.telemetry.map((t) => (
                    <div
                      key={t.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3 backdrop-blur-md"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 block">
                        {t.label}
                      </span>
                      <span
                        className="font-mono text-base sm:text-lg font-bold"
                        style={{ color: "#f4d1a0" }}
                      >
                        {t.stat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Two-Column Block: Overview vs Metadata */}
            <div className="w-full max-w-7xl mx-auto px-6 md:px-10 pt-10 sm:pt-14 pb-16">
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
                                backgroundColor: `#f4d1a025`,
                                color: "#f4d1a0",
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
                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1D1D1D] transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_20px_rgba(244,209,160,0.4)] active:scale-95"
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
                      </div>
                    ))}
                  </div>

                  {/* Bottom Return & Next Project Navigation */}
                  <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
                    <button
                      onClick={handleCloseProject}
                      type="button"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-mono uppercase tracking-wider text-white hover:bg-white hover:text-[#1D1D1D] transition-all duration-300 cursor-pointer shadow-xl active:scale-95"
                    >
                      <FiArrowLeft size={14} />
                      <span>RETURN TO ALL PROJECTS</span>
                    </button>

                    {(() => {
                      const currentIdx = projectsData.findIndex(
                        (p) => p.id === selectedProject.id
                      );
                      const nextProj =
                        projectsData[(currentIdx + 1) % projectsData.length];
                      return (
                        <button
                          onClick={() => {
                            setSelectedProject(nextProj);
                            detailModalRef.current?.scrollTo({
                              top: 0,
                              behavior: "smooth",
                            });
                          }}
                          type="button"
                          className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-mono uppercase tracking-wider text-zinc-300 hover:border-[#f4d1a0]/40 hover:text-white transition-all duration-300 cursor-pointer active:scale-95"
                        >
                          <span className="text-zinc-500">Next:</span>
                          <span className="font-bold text-white">
                            {nextProj.title}
                          </span>
                          <FiArrowRight
                            size={14}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </button>
                      );
                    })()}
                  </div>
                </div>
              )}
          </div>
        </div>
      )}
    </>
  );
}
