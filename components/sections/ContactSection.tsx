"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";

interface FormData {
  name: string;
  email: string;
  message: string;
}

const contactEmail = "your.email@example.com";
const whatsappNumber = "1234567890";
const telegramUsername = "yourusername";

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${formData.name}`,
      );
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
      );

      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;

      setStatus(
        "Your email client has opened with the message. Update the address in the component to send directly.",
      );
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(""), 6000);
    } catch {
      setStatus("Error sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-24 text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Contact Me
          </h2>
          <p className="text-zinc-400 text-base">Get in touch</p>
        </div>

        {/* Contact Container */}
        <div className="grid gap-20 md:gap-32 md:grid-cols-2">
          {/* Contact Info - Text me section */}
          <div>
            <div className="flex items-center gap-3 mb-12">
              <span className="text-white">💬</span>
              <h3 className="text-lg font-semibold text-white">Text me</h3>
            </div>

            <div className="space-y-8">
              {/* Email */}
              <div>
                <p className="text-zinc-500 text-sm mb-2">Email</p>
                <p className="text-white text-base font-semibold">
                  {contactEmail}
                </p>
              </div>

              {/* WhatsApp */}
              <div>
                <p className="text-zinc-500 text-sm mb-2">WhatsApp</p>
                <p className="text-white text-base font-semibold mb-3">
                  +{whatsappNumber}
                </p>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-sm font-medium hover:text-[#f4d1a0] transition-colors duration-300 inline-flex items-center gap-2 group"
                >
                  Text me
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>

              {/* Telegram */}
              <div>
                <p className="text-zinc-500 text-sm mb-2">Telegram</p>
                <p className="text-white text-base font-semibold mb-3">
                  @{telegramUsername}
                </p>
                <a
                  href={`https://t.me/${telegramUsername}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white text-sm font-medium hover:text-[#f4d1a0] transition-colors duration-300 inline-flex items-center gap-2 group"
                >
                  Join
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form - Have a query section */}
          <div>
            <div className="flex items-center gap-3 mb-12">
              <span className="text-white">✈️</span>
              <h3 className="text-lg font-semibold text-white">
                Have a query for me?
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label className="text-zinc-400 text-xs mb-3 block">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full px-6 py-3 bg-transparent border border-zinc-500 rounded-full text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-all duration-300 text-sm"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="text-zinc-400 text-xs mb-3 block">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                  className="w-full px-6 py-3 bg-transparent border border-zinc-500 rounded-full text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-all duration-300 text-sm"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label className="text-zinc-400 text-xs mb-3 block">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ask me something?"
                  required
                  rows={5}
                  className="w-full px-6 py-3 bg-transparent border border-zinc-500 rounded-3xl text-white placeholder-zinc-600 focus:outline-none focus:border-white transition-all duration-300 resize-none text-sm"
                />
              </div>

              {/* Status Message */}
              {status && (
                <div
                  className={`p-3 rounded-lg text-sm font-medium text-center ${
                    status.includes("successfully")
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {status}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="text-white text-lg font-bold hover:text-[#f4d1a0] transition-colors duration-300 disabled:opacity-50 inline-flex items-center gap-2 group"
              >
                {loading ? "Sending..." : "Send"}
                <FiSend className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
