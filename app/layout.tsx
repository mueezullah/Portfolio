import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio Studio",
  description:
    "Modern personal portfolio built with Next.js, Tailwind, and GSAP.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-theme="dark"
    >
      <head>
        <style>{`
          html[data-theme="light"] body {
            background-color: #f8f7f3;
            color: #171818;
          }

          html[data-theme="dark"] body {
            background-color: #09090b;
            color: #ffffff;
          }

          html[data-theme="light"] {
            color-scheme: light;
          }

          html[data-theme="dark"] {
            color-scheme: dark;
          }
        `}</style>
      </head>
      <body className="min-h-full bg-[#09090b] text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
