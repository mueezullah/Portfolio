"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import {
  FiX,
  FiPrinter,
  FiCopy,
  FiCheck,
  FiFileText,
} from "react-icons/fi";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SKILLS = [
  {
    label: "Languages:",
    value: "HTML, CSS, JavaScript, TypeScript, Python, C++, Java",
  },
  {
    label: "Frontend:",
    value: "React, Next.js, Tailwind CSS, GSAP, Shadcn",
  },
  {
    label: "Backend:",
    value: "Node.js, Express.js, REST APIs, JWT Authentication",
  },
  {
    label: "Databases:",
    value: "PostgreSQL, SQL, Prisma ORM, MongoDB",
  },
  {
    label: "DevOps & Tools:",
    value: "Docker, CI/CD, AWS (serverless), Nginx, Git, Postman",
  },
];

const PROJECTS = [
  {
    title: "AI-Resume Analyzer | React Router, Tailwind, Puter.js, Zustand",
    date: "Aug - 2025",
    bullets: [
      "Built a web application using React Router, Tailwind, Zustand, and Puter.js to analyze resumes for ATS compatibility, generating scores and actionable feedback on content, keywords, and structure",
      "Interactive UI to help users optimize resume content and improve interview shortlisting outcomes",
    ],
  },
  {
    title: "Funding Web-App | React.js, Tailwind, Node.js, PostgreSQL",
    date: "Feb – 2026 to Sept - 2026",
    bullets: [
      "Built a full-stack crowdfunding platform with React, TypeScript, Tailwind CSS, shadcn/ui, Node.js, Express.js, and PostgreSQL (NeonDB), featuring KYC-verified fundraisers, campaigns, donation tracking, comments, notifications, and a social feed with infinite scroll.",
      "Designed secure RESTful APIs with JWT authentication, RBAC (User, Fundraiser, Admin), input validation, and rate limiting, backed by a normalized PostgreSQL schema with indexing, and migrated from raw SQL to Prisma ORM.",
      "Integrated Stripe payments and AWS S3 presigned URLs for secure media and KYC document uploads, and built Admin (KYC approval, user and role management, analytics) and Fundraiser (donor insights, funds raised) dashboards with Recharts.",
      "Deployed a serverless backend on AWS Lambda (Serverless) and the frontend on Netlify, with staging and production environments, Docker for local development, and CI/CD automation via GitHub Actions.",
    ],
  },
  {
    title: "Send Flow | Node.js, Express, TypeScript, PostgreSQL, Redis, Socket.io",
    date: "Oct – 2026 to Dec - 2026",
    bullets: [
      "Building a bulk email outreach app using React, TypeScript, Node.js, Express, and PostgreSQL allowing users to send personalized campaigns with PDF resume attachments via their own Gmail accounts.",
      "Designed a BullMQ and Redis job queue that sends emails with random delays, retries, and pause/resume/cancel, with live progress through Socket.io.",
      "Implemented open tracking, unsubscribe, and automatic bounce blacklisting, plus per-plan send limits to protect users' Gmail reputation.",
    ],
  },
];

const EDUCATION = [
  {
    detail: "Qurtuba University | B.S Computer Science | CGPA 3.93",
    date: "Oct - 2022 to Nov - 2026",
  },
];

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copied, setCopied] = useState(false);

  // Lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isOpen]);

  // Entrance animation
  useEffect(() => {
    if (!isOpen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      closeBtnRef.current?.focus();
      return;
    }

    if (backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );
    }
    if (sheetRef.current) {
      gsap.fromTo(
        sheetRef.current,
        { opacity: 0, y: 24, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.38,
          ease: "expo.out",
          clearProps: "transform",
        }
      );
    }
    closeBtnRef.current?.focus();
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("mueezz.ullah@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  }, []);

  const handlePrintPdf = useCallback(() => {
    window.print();
  }, []);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      data-resume-modal
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex flex-col bg-black/80 backdrop-blur-xl overflow-y-auto overscroll-contain print:static print:bg-white print:p-0 print:overflow-visible"
      role="dialog"
      aria-modal="true"
      aria-label="Mueez Ullah — Resume"
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
    >
      {/* ── Sticky Top Toolbar (Hidden on Print) ── */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#f4d1a0]/30 bg-[#f4d1a0]/10 text-[#f4d1a0]">
              <FiFileText size={15} />
            </div>
            <div className="min-w-0">
              <span className="font-outfit text-sm font-bold text-white truncate block">
                Mueez Ullah — Resume
              </span>
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 hidden sm:block">
                A4 Print-Ready Format
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-mono text-zinc-300 transition-all hover:border-white/30 hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <FiCheck size={13} className="text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <FiCopy size={13} />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f4d1a0] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#09090b] transition-all hover:bg-white hover:shadow-[0_0_20px_rgba(244,209,160,0.4)] active:scale-95 cursor-pointer"
            >
              <FiPrinter size={13} />
              <span>Save / Print PDF</span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-300 transition-all hover:border-white/40 hover:bg-white hover:text-black cursor-pointer"
            >
              <FiX size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ── A4 Paper Resume Sheet ── */}
      <div className="mx-auto w-full max-w-[840px] px-3 py-6 sm:px-6 sm:py-10 print:max-w-none print:p-0">
        <article
          ref={sheetRef}
          data-resume-sheet
          className="rounded-xl border border-white/15 bg-white px-6 py-8 text-[#111111] shadow-[0_35px_100px_rgba(0,0,0,0.85)] sm:px-12 sm:py-11 print:rounded-none print:border-0 print:px-8 print:py-6 print:shadow-none"
        >
          {/* ── Header ── */}
          <header className="text-center">
            <h1 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-[#111111]">
              MUEEZ ULLAH
            </h1>
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-xs sm:text-[13px] text-[#111111]">
              <a
                href="mailto:mueezz.ullah@gmail.com"
                className="text-[#1d4ed8] underline underline-offset-2 hover:text-[#1e40af]"
              >
                mueezz.ullah@gmail.com
              </a>
              <span>+92 319 215 8819</span>
              <a
                href="https://linkedin.com/in/mueezullah"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1d4ed8] underline underline-offset-2 hover:text-[#1e40af]"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/mueezullah"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1d4ed8] underline underline-offset-2 hover:text-[#1e40af]"
              >
                GitHub
              </a>
              <span>Lahore/Islamabad, Pakistan</span>
            </div>
          </header>

          {/* ── Experience ── */}
          <section className="mt-8">
            <h2 className="text-center text-sm sm:text-[15px] font-bold text-[#111111] mb-3">
              Experience
            </h2>
            <div>
              <h3 className="text-xs sm:text-[13px] font-bold text-[#111111]">
                Frontend Developer Intern (React.js) | EziTech Organization | Sep 2025 – Nov 2025
              </h3>
              <ul className="mt-1.5 list-disc pl-6 space-y-1 text-xs sm:text-[13px] leading-[1.5] text-[#1f2937]">
                <li>
                  Developed 8+ responsive single-page and multi-page interfaces in React.js from written requirements, using JavaScript (ES6+) and Tailwind CSS / CSS3
                </li>
                <li>
                  Built 30+ reusable UI components (forms, tables, modals, navigation, dashboards) shared across multiple pages, reducing duplicated code
                </li>
                <li>
                  Implemented skeleton loading states and error/empty-state handling to improve perceived performance and UX.
                </li>
              </ul>
            </div>
          </section>

          <hr className="my-4 border-t border-black/80" />

          {/* ── Projects ── */}
          <section>
            <h2 className="text-center text-sm sm:text-[15px] font-bold text-[#111111] mb-3">
              Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.title}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-xs sm:text-[13px] font-bold text-[#111111]">
                      {project.title}
                    </h3>
                    <span className="text-xs sm:text-[13px] font-bold text-[#111111] shrink-0">
                      {project.date}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc pl-6 space-y-1 text-xs sm:text-[13px] leading-[1.5] text-[#1f2937]">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <hr className="my-4 border-t border-black/80" />

          {/* ── Skills ── */}
          <section>
            <h2 className="text-center text-sm sm:text-[15px] font-bold text-[#111111] mb-3">
              Skills
            </h2>
            <div className="space-y-1.5 text-xs sm:text-[13px]">
              {SKILLS.map((skill) => (
                <div
                  key={skill.label}
                  className="grid grid-cols-1 sm:grid-cols-[210px_1fr] gap-0.5 sm:gap-4 items-baseline"
                >
                  <div className="flex items-center gap-2 font-bold text-[#111111]">
                    <span aria-hidden="true" className="text-[11px]">
                      ➢
                    </span>
                    <span>{skill.label}</span>
                  </div>
                  <div className="pl-5 sm:pl-0 text-[#1f2937]">{skill.value}</div>
                </div>
              ))}
            </div>
          </section>

          <hr className="my-4 border-t border-black/80" />

          {/* ── Education ── */}
          <section>
            <h2 className="text-center text-sm sm:text-[15px] font-bold text-[#111111] mb-3">
              Education
            </h2>
            <ul className="list-disc pl-6 space-y-1.5 text-xs sm:text-[13px] text-[#1f2937]">
              {EDUCATION.map((edu) => (
                <li key={edu.detail}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <span>{edu.detail}</span>
                    <span className="font-bold text-[#111111] shrink-0">
                      {edu.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
