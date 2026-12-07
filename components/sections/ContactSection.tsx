"use client";

import { useState, useRef } from "react";
import {
  FiSend,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiCopy,
  FiCheck,
} from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { useDirectionFill, useScramble } from "@/lib/animations";

/* ─── UPDATE THESE ──────────────────────────────────────────────────────── */
const CONTACT_EMAIL = "mueezullahip8@gmail.com";
const GITHUB_URL = "https://github.com/mueezullah";
const LINKEDIN_URL = "https://linkedin.com/in/mueezullah";
/**
 * Wire the form to Formspree:
 * 1. Create a free account at https://formspree.io
 * 2. Create a new form → copy the form endpoint ID
 * 3. Replace "YOUR_FORMSPREE_ID" below with your ID (e.g. "xyyqabcd")
 */
const FORMSPREE_ID = "YOUR_FORMSPREE_ID"; // ← replace this
/* ───────────────────────────────────────────────────────────────────────── */

interface FormData {
  name: string;
  email: string;
  message: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const submitBtnRef = useDirectionFill<HTMLButtonElement>();
  const emailBtnRef = useDirectionFill<HTMLAnchorElement>();
  const labelRef = useScramble<HTMLSpanElement>("Get in Touch");

  /* ── validation ── */
  function validate(): boolean {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  /* ── handle submit ── */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");

    try {
      if (FORMSPREE_ID === "YOUR_FORMSPREE_ID") {
        /* Fallback: open mailto if Formspree not configured */
        const subject = encodeURIComponent(
          `Portfolio inquiry from ${formData.name}`
        );
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setStatus("success");
      } else {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
        setStatus("success");
      }
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  /* ── copy email to clipboard ── */
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* fallback: do nothing */
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 scroll-mt-20"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* ── Header ── */}
        <div className="mb-6 sm:mb-8 text-center">
          <div className="mb-2.5 flex items-center justify-center gap-2">
            <HiSparkles className="text-[#f4d1a0]" size={15} />
            <span ref={labelRef} className="section-label">
              Get in Touch
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.05em] text-white">
            Let&apos;s build something{" "}
            <span
              className="font-serif-italic font-normal"
              style={{ color: "#f4d1a0" }}
            >
              great
            </span>
            .
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm sm:text-base leading-relaxed text-zinc-400">
            Whether you have a project in mind, want to collaborate, or just
            want to say hi — my inbox is always open.
          </p>
        </div>

        {/* ── Content Grid ── */}
        <div className="grid gap-6 md:grid-cols-2 lg:gap-10 items-stretch">
          {/* LEFT: contact info */}
          <div className="flex h-full flex-col gap-4 sm:gap-5">
            {/* Email block */}
            <div className="rounded-[20px] border border-white/10 bg-[#1e1e20] p-5 sm:p-6 transition-all duration-300 hover:border-white/20">
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
                Email
              </p>
              <p className="mb-3 text-base sm:text-lg font-semibold text-white">
                {CONTACT_EMAIL}
              </p>
              <div className="flex items-center gap-3">
                <a
                  ref={emailBtnRef}
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="relative overflow-hidden group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-[#f4d1a0]/40"
                >
                  <span
                    className="direction-fill-layer pointer-events-none absolute inset-0 rounded-full bg-[#f4d1a0]/20"
                    aria-hidden="true"
                  />
                  <FiMail size={13} className="relative z-10 transition-colors group-hover:text-[#f4d1a0]" />
                  <span className="relative z-10 transition-colors group-hover:text-[#f4d1a0]">
                    Send email
                  </span>
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-400 transition-all hover:border-white/20 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <FiCheck size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={12} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social links */}
            <div className="flex-1 rounded-[20px] border border-white/10 bg-[#1e1e20] p-5 sm:p-6 transition-all duration-300 hover:border-white/20 flex flex-col justify-between">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
                Find me on
              </p>
              <div className="flex flex-col gap-2.5">
                {[
                  {
                    Icon: FiGithub,
                    label: "GitHub",
                    sub: "@mueezullah",
                    href: GITHUB_URL,
                  },
                  {
                    Icon: FiLinkedin,
                    label: "LinkedIn",
                    sub: "Mueez Ullah",
                    href: LINKEDIN_URL,
                  },
                  {
                    Icon: FiMail,
                    label: "Email",
                    sub: CONTACT_EMAIL,
                    href: `mailto:${CONTACT_EMAIL}`,
                  },
                ].map(({ Icon, label, sub, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 transition-all duration-300 hover:border-[#f4d1a0]/30 hover:bg-[#f4d1a0]/5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-[#f4d1a0]/30 group-hover:bg-[#f4d1a0]/10">
                      <Icon size={14} className="text-zinc-400 group-hover:text-[#f4d1a0] transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-white">{label}</p>
                      <p className="text-[11px] text-zinc-500">{sub}</p>
                    </div>
                    <span className="ml-auto text-xs text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-[#f4d1a0]">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: form */}
          <div className="flex h-full flex-col rounded-[20px] border border-white/10 bg-[#1e1e20] p-5 sm:p-6 transition-all duration-300 hover:border-white/20">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Send a message
            </p>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-1 flex-col gap-3.5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`w-full rounded-xl border bg-white/[0.03] px-4 py-2.5 sm:py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-white/[0.05] ${
                    errors.name
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#f4d1a0]/50"
                  }`}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full rounded-xl border bg-white/[0.03] px-4 py-2.5 sm:py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-white/[0.05] ${
                    errors.email
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#f4d1a0]/50"
                  }`}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-1 flex-col">
                <label
                  htmlFor="message"
                  className="mb-1 block text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hi…"
                  rows={4}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`min-h-[112px] w-full flex-1 resize-none rounded-xl border bg-white/[0.03] px-4 py-2.5 sm:py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-white/[0.05] ${
                    errors.message
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#f4d1a0]/50"
                  }`}
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status message */}
              {status === "success" && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400">
                  ✓ Message sent! I&apos;ll get back to you soon.
                </div>
              )}
              {status === "error" && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-400">
                  Something went wrong. Please try again or email me directly.
                </div>
              )}

              {/* Submit with Direction-Aware Fill */}
              <button
                ref={submitBtnRef}
                type="submit"
                disabled={status === "loading"}
                className="relative overflow-hidden group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#1D1D1D] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                <span
                  className="direction-fill-layer pointer-events-none absolute inset-0 rounded-full bg-[#f4d1a0]"
                  aria-hidden="true"
                />
                <span className="relative z-10 flex items-center gap-2.5 transition-colors duration-200">
                  {status === "loading" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiSend
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
