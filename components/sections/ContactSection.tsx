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
      className="relative min-h-screen bg-[#0a0a0a] px-6 py-24 md:px-10"
    >
      {/* Decorative glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[600px] -translate-x-1/2 rounded-full bg-[#f4d1a0]/4 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[350px] w-[400px] rounded-full bg-violet-600/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* ── Header ── */}
        <div className="mb-16 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <HiSparkles className="text-[#f4d1a0]" size={16} />
            <span className="section-label">Get in Touch</span>
          </div>
          <h2 className="text-5xl font-bold tracking-[-0.05em] text-white md:text-7xl">
            Let&apos;s build something{" "}
            <span
              className="font-serif-italic font-normal"
              style={{ color: "#f4d1a0" }}
            >
              great
            </span>
            .
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-zinc-400">
            Whether you have a project in mind, want to collaborate, or just
            want to say hi — my inbox is always open.
          </p>
        </div>

        {/* ── Content Grid ── */}
        <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
          {/* LEFT: contact info */}
          <div className="flex flex-col gap-8">
            {/* Email block */}
            <div className="rounded-[24px] border border-white/10 bg-[#1e1e20] p-7 transition-all duration-300 hover:border-white/20">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.28em] text-zinc-500">
                Email
              </p>
              <p className="mb-4 text-lg font-semibold text-white">
                {CONTACT_EMAIL}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-[#f4d1a0]/40 hover:bg-[#f4d1a0]/5 hover:text-[#f4d1a0]"
                >
                  <FiMail size={13} />
                  Send email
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
            <div className="rounded-[24px] border border-white/10 bg-[#1e1e20] p-7 transition-all duration-300 hover:border-white/20">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-zinc-500">
                Find me on
              </p>
              <div className="flex flex-col gap-4">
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
                    className="group flex items-center gap-4 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:border-[#f4d1a0]/30 hover:bg-[#f4d1a0]/5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-[#f4d1a0]/30 group-hover:bg-[#f4d1a0]/10">
                      <Icon size={16} className="text-zinc-400 group-hover:text-[#f4d1a0] transition-colors" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{label}</p>
                      <p className="text-xs text-zinc-500">{sub}</p>
                    </div>
                    <span className="ml-auto text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-[#f4d1a0]">
                      →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: form */}
          <div>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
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
                  className={`w-full rounded-2xl border bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-white/[0.05] ${
                    errors.name
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#f4d1a0]/50"
                  }`}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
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
                  className={`w-full rounded-2xl border bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-white/[0.05] ${
                    errors.email
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#f4d1a0]/50"
                  }`}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hi…"
                  rows={6}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`w-full resize-none rounded-2xl border bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:bg-white/[0.05] ${
                    errors.message
                      ? "border-red-500/50 focus:border-red-500"
                      : "border-white/10 focus:border-[#f4d1a0]/50"
                  }`}
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 text-xs text-red-400"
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

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#f4d1a0] hover:shadow-[0_0_24px_rgba(244,209,160,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
              >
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
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
