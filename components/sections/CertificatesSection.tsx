"use client";

import { useState, useEffect, useRef } from "react";
import {
  FiAward,
  FiExternalLink,
  FiX,
  FiCalendar,
  FiCheckCircle,
  FiShield,
  FiGrid,
  FiLayers,
  FiHash,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certificates, type Certificate } from "@/lib/data/certificates";

gsap.registerPlugin(ScrollTrigger);

/**
 * 3D Holographic Tilt Card for Bento Grid View
 */
function HolographicBentoCard({
  cert,
  onSelect,
}: {
  cert: Certificate;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({
    rotX: 0,
    rotY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setTilt({
      rotX: ((y - cy) / cy) * -6,
      rotY: ((x - cx) / cx) * 6,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotX: 0, rotY: 0, glareX: 50, glareY: 50, isHovered: false });
  };

  return (
    <button
      ref={cardRef}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="holo-card group relative flex w-full flex-col rounded-[28px] border border-white/10 bg-[#161719]/90 p-6 sm:p-7 text-left backdrop-blur-xl shadow-2xl transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4d1a0]"
      style={{
        transform: tilt.isHovered
          ? `perspective(1000px) rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale3d(1.02, 1.02, 1.02)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transformStyle: "preserve-3d",
        boxShadow: tilt.isHovered
          ? `0 25px 45px -15px ${cert.badgeColor}35, 0 0 1px 1px rgba(255,255,255,0.12)`
          : "0 10px 30px -10px rgba(0,0,0,0.5)",
      }}
    >
      {/* Specular glare */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-screen"
        style={{
          background: `radial-gradient(450px circle at ${tilt.glareX}% ${tilt.glareY}%, ${cert.badgeColor}25, transparent 65%)`,
        }}
      />

      {/* Ambient shadow glow */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-[30px] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-30"
        style={{ backgroundColor: cert.badgeColor }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between mb-5">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-inner transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `${cert.badgeColor}18`,
            border: `1px solid ${cert.badgeColor}40`,
            boxShadow: `0 0 16px ${cert.badgeColor}25`,
            transform: tilt.isHovered ? "translateZ(20px)" : "translateZ(0)",
          }}
        >
          <FiAward size={22} style={{ color: cert.badgeColor }} />
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-mono text-zinc-400">
          <FiShield size={10} className="text-emerald-400" />
          <span>{cert.issuerCode}</span>
        </div>
      </div>

      <h3
        className="relative z-10 mb-2 text-lg sm:text-xl font-bold leading-snug text-white font-outfit"
        style={{
          transform: tilt.isHovered ? "translateZ(14px)" : "translateZ(0)",
        }}
      >
        {cert.title}
      </h3>

      <div
        className="relative z-10 mb-4 flex items-center gap-2 text-xs text-zinc-400 font-mono"
        style={{
          transform: tilt.isHovered ? "translateZ(10px)" : "translateZ(0)",
        }}
      >
        <span className="font-semibold text-zinc-300">{cert.issuer}</span>
        <span className="text-zinc-600">•</span>
        <span>{cert.date}</span>
      </div>

      {cert.description && (
        <p
          className="relative z-10 mb-5 text-xs sm:text-sm font-light text-zinc-400 leading-relaxed font-outfit line-clamp-2"
          style={{
            transform: tilt.isHovered ? "translateZ(10px)" : "translateZ(0)",
          }}
        >
          {cert.description}
        </p>
      )}

      {/* Skills pills */}
      {cert.skills && cert.skills.length > 0 && (
        <div className="relative z-10 mb-5 flex flex-wrap gap-1.5">
          {cert.skills.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[10px] font-mono text-zinc-400"
            >
              {s}
            </span>
          ))}
          {cert.skills.length > 3 && (
            <span className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[10px] font-mono text-zinc-500">
              +{cert.skills.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer trigger */}
      <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/5 pt-3.5 text-xs">
        <span
          className="h-1 w-6 rounded-full transition-all duration-300 group-hover:w-14"
          style={{ backgroundColor: cert.badgeColor }}
        />
        <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors group-hover:text-[#f4d1a0]">
          <span>View Accreditation</span>
          <FiArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  );
}

/**
 * Featured Interactive "Digital Credential Pass" Spotlight Component
 */
function DigitalCredentialPass({ cert }: { cert: Certificate }) {
  const passRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!passRef.current) return;
    const rect = passRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      rotX: ((y - cy) / cy) * -5,
      rotY: ((x - cx) / cx) * 5,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotX: 0, rotY: 0, isHovered: false });
  };

  return (
    <div
      ref={passRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative w-full rounded-[36px] p-2 transition-transform duration-500 ease-out"
      style={{ perspective: "1200px" }}
    >
      {/* Ambient background bloom matching certificate accent */}
      <div
        className="pointer-events-none absolute -inset-2 rounded-[38px] opacity-25 blur-3xl transition-all duration-700 group-hover:opacity-45"
        style={{
          background: `radial-gradient(ellipse at center, ${cert.badgeColor}50 0%, transparent 70%)`,
        }}
      />

      {/* Outer Card Body */}
      <div
        className="pass-card-shell relative w-full rounded-[32px] overflow-hidden border border-white/15 bg-gradient-to-b from-[#1c1d22]/95 via-[#141518]/95 to-[#0e0f11]/95 p-7 sm:p-9 backdrop-blur-2xl shadow-2xl transition-all duration-300 ease-out"
        style={{
          transform: tilt.isHovered
            ? `rotateX(${tilt.rotX}deg) rotateY(${tilt.rotY}deg) scale3d(1.01, 1.01, 1.01)`
            : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
          transformStyle: "preserve-3d",
          boxShadow: `0 30px 70px -20px ${cert.badgeColor}33, inset 0 1px 0 rgba(255,255,255,0.15)`,
        }}
      >
        {/* Top Metallic Accent Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${cert.badgeColor}, transparent)`,
            boxShadow: `0 0 25px ${cert.badgeColor}`,
          }}
        />

        {/* Security Watermark Seal (background pattern) */}
        <div className="pointer-events-none absolute -right-10 -bottom-10 opacity-5 select-none">
          <FiAward size={260} style={{ color: cert.badgeColor }} />
        </div>

        {/* Pass Top Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 mb-7">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full animate-ping"
              style={{ backgroundColor: cert.badgeColor }}
            />
            <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              OFFICIAL ACCREDITATION CERTIFICATE
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
            <FiHash className="text-[#f4d1a0]" size={12} />
            <span className="text-zinc-300 font-semibold">{cert.credentialId}</span>
          </div>
        </div>

        {/* Issuer and Badge row */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-lg ring-1 ring-white/10"
              style={{
                background: `${cert.badgeColor}22`,
                border: `1.5px solid ${cert.badgeColor}50`,
                boxShadow: `0 0 25px ${cert.badgeColor}30`,
              }}
            >
              <FiAward size={32} style={{ color: cert.badgeColor }} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base sm:text-lg font-outfit">
                  {cert.issuer}
                </span>
                <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-mono font-bold text-zinc-300">
                  {cert.issuerCode}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-mono text-zinc-400 flex items-center gap-1.5">
                <FiCalendar size={11} className="text-[#f4d1a0]" />
                Issued: {cert.date}
              </p>
            </div>
          </div>

          {/* Grade / Distinction pill */}
          {cert.grade && (
            <span
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-semibold"
              style={{
                backgroundColor: `${cert.badgeColor}18`,
                border: `1px solid ${cert.badgeColor}40`,
                color: cert.badgeColor,
              }}
            >
              <HiSparkles size={12} />
              {cert.grade}
            </span>
          )}
        </div>

        {/* Certificate Title */}
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-outfit leading-snug">
          {cert.title}
        </h3>

        {/* Full Description */}
        {cert.description && (
          <p className="mt-4 text-sm sm:text-base font-light text-zinc-300 leading-relaxed font-outfit">
            {cert.description}
          </p>
        )}

        {/* Mastered Skills & Competencies */}
        {cert.skills && cert.skills.length > 0 && (
          <div className="mt-6">
            <span className="block text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
              Verified Skills & Tools:
            </span>
            <div className="flex flex-wrap gap-2">
              {cert.skills.map((skill) => (
                <div
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-zinc-200 transition-colors hover:border-white/30"
                >
                  <FiCheck className="text-emerald-400" size={11} />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Verification & Action Footer */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <FiCheckCircle size={13} />
            </div>
            <span className="font-mono text-xs text-zinc-400">
              Authenticated & Cryptographically Verified
            </span>
          </div>

          {cert.credentialUrl && cert.credentialUrl !== "#" && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_20px_rgba(244,209,160,0.4)] active:scale-95"
            >
              <span>Verify On Registry</span>
              <FiExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function CertificatesSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"pass" | "grid">("pass");

  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const passContainerRef = useRef<HTMLDivElement | null>(null);

  const activeCert = certificates[activeIdx] || certificates[0];

  // GSAP scroll entrance animation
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

  // Micro-transition when active certificate changes
  useEffect(() => {
    if (passContainerRef.current) {
      gsap.fromTo(
        passContainerRef.current,
        { opacity: 0.7, scale: 0.98, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "power2.out" },
      );
    }
  }, [activeIdx]);

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="relative bg-[#09090b] px-6 py-24 md:px-10 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/3 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[200px] transition-colors duration-1000"
          style={{ backgroundColor: `${activeCert.badgeColor}15` }}
        />
        <div className="absolute top-2/3 right-10 h-[500px] w-[500px] rounded-full bg-amber-500/5 blur-[180px]" />
        <div className="absolute bottom-10 left-10 h-[480px] w-[480px] rounded-full bg-violet-600/5 blur-[180px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* ============================================================ */}
        {/* 1. SECTION HEADER                                            */}
        {/* ============================================================ */}
        <div
          ref={headerRef}
          className="mb-14 flex flex-col items-center text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-mono tracking-widest text-[#f4d1a0] backdrop-blur-md">
            <HiSparkles className="text-amber-400" />
            <span>VERIFIED TECHNICAL ACCREDITATIONS</span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-outfit">
            Certifications & Proof of Learning.
          </h2>
          <p className="mt-3 max-w-xl text-base text-zinc-400 leading-relaxed font-outfit">
            Authenticated professional certifications, competitive national assessments,
            and continuous architectural masteries.
          </p>

          {/* Metrics Ribbon */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-3xl">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center backdrop-blur-md">
              <span className="block text-2xl font-bold text-white font-mono">06</span>
              <span className="text-[11px] font-mono text-zinc-400">Accreditations</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center backdrop-blur-md">
              <span className="block text-2xl font-bold text-[#f4d1a0] font-mono">84.6%</span>
              <span className="text-[11px] font-mono text-zinc-400">CS National Rank</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center backdrop-blur-md">
              <span className="block text-2xl font-bold text-emerald-400 font-mono">100%</span>
              <span className="text-[11px] font-mono text-zinc-400">Verified Credentials</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center backdrop-blur-md">
              <span className="block text-2xl font-bold text-sky-400 font-mono">AWS/K8s</span>
              <span className="text-[11px] font-mono text-zinc-400">Cloud Competency</span>
            </div>
          </div>

          {/* View Mode Toggle Button */}
          <div className="mt-8 inline-flex items-center rounded-full border border-white/10 bg-[#1c1c1f]/90 p-1 backdrop-blur-xl shadow-xl">
            <button
              onClick={() => setViewMode("pass")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                viewMode === "pass"
                  ? "bg-[#f4d1a0] text-black font-bold shadow-md shadow-[#f4d1a0]/25"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FiLayers size={13} />
              <span>Interactive Pass</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#f4d1a0] text-black font-bold shadow-md shadow-[#f4d1a0]/25"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FiGrid size={13} />
              <span>All Credentials Grid</span>
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. DUAL VIEW MODES                                           */}
        {/* ============================================================ */}
        {viewMode === "pass" ? (
          /* PASS VIEW: Split Layout (Left: 3D Credential Pass, Right: Interactive Roster) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: The Digital Credential Pass Display */}
            <div
              ref={passContainerRef}
              className="lg:col-span-7 xl:col-span-7 sticky top-28"
            >
              <DigitalCredentialPass cert={activeCert} />
            </div>

            {/* Right: Certificate Roster Selector */}
            <div className="lg:col-span-5 xl:col-span-5 flex flex-col gap-3">
              <div className="flex items-center justify-between mb-2 px-2">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Select Certificate to Inspect:
                </span>
                <span className="text-xs font-mono text-[#f4d1a0]">
                  {activeIdx + 1} of {certificates.length}
                </span>
              </div>

              {certificates.map((c, index) => {
                const isSelected = index === activeIdx;
                return (
                  <button
                    key={c.title}
                    onClick={() => setActiveIdx(index)}
                    className={`group relative flex items-center justify-between rounded-2xl p-4 text-left border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "border-[#f4d1a0]/40 bg-[#1d1e23] shadow-lg shadow-[#f4d1a0]/10 scale-[1.01]"
                        : "border-white/5 bg-[#141518]/70 hover:border-white/20 hover:bg-[#1a1b1f]"
                    }`}
                  >
                    {/* Active accent bar */}
                    {isSelected && (
                      <span
                        className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
                        style={{ backgroundColor: c.badgeColor }}
                      />
                    )}

                    <div className="flex items-center gap-3.5 pl-2">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                        style={{
                          background: `${c.badgeColor}18`,
                          border: `1px solid ${c.badgeColor}40`,
                        }}
                      >
                        <FiAward size={18} style={{ color: c.badgeColor }} />
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm text-white line-clamp-1 font-outfit">
                          {c.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mt-0.5">
                          <span>{c.issuer}</span>
                          <span className="text-zinc-600">•</span>
                          <span>{c.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-mono font-medium"
                        style={{
                          backgroundColor: `${c.badgeColor}15`,
                          color: c.badgeColor,
                        }}
                      >
                        {c.issuerCode}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* GRID VIEW: 6-Card Holographic Matrix */
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, index) => (
              <HolographicBentoCard
                key={c.title}
                cert={c}
                onSelect={() => {
                  setActiveIdx(index);
                  setViewMode("pass");
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
