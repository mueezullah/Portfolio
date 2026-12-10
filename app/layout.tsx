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
  title: "Mueez Ullah — Full-Stack Developer & Software Engineer",
  description:
    "Portfolio of Mueez Ullah — a Full-Stack Developer and CS student (CGPA 3.93) specialising in React, Next.js, Node.js, PostgreSQL, and cloud deployments. Available for freelance and full-time roles.",
  keywords: [
    "Mueez Ullah",
    "Full-Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Portfolio",
    "Pakistan Developer",
  ],
  authors: [{ name: "Mueez Ullah", url: "https://github.com/mueezullah" }],
  creator: "Mueez Ullah",
  metadataBase: new URL("https://mueezullah.dev"), // ← replace with your real domain
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mueezullah.dev",
    siteName: "Mueez Ullah Portfolio",
    title: "Mueez Ullah — Full-Stack Developer & Software Engineer",
    description:
      "Full-Stack Developer specialising in React, Next.js, Node.js, and cloud infrastructure. Passionate about building scalable, high-performance web applications.",
    images: [
      {
        url: "/Mueez.jpeg", // placed in /public
        width: 1200,
        height: 630,
        alt: "Mueez Ullah — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mueez Ullah — Full-Stack Developer",
    description:
      "React, Next.js, Node.js & cloud developer. Check out my portfolio.",
    images: ["/Mueez.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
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
            background-color: #F4F4F4;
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
