export interface Experience {
  role: string;
  type: string;
  company: string;
  period: string;
  duration?: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
  isCurrent?: boolean;
}

export const experiences: Experience[] = [
  {
    role: "Frontend Engineer",
    type: "Freelance",
    company: "DevPulse Labs",
    period: "Dec 2025 – Present",
    duration: "Ongoing",
    location: "Remote",
    isCurrent: true,
    description:
      "Engineered high-performance web applications and modular design systems for clients using Next.js and TypeScript. Focused on scalable component architectures, fluid interactive animations, and Core Web Vitals optimization.",
    highlights: [
      "Architected responsive, accessible UI modules with Next.js App Router and Tailwind CSS",
      "Created dynamic micro-interactions and scroll-driven kinematics using GSAP and Framer Motion",
      "Integrated RESTful APIs and modern state management for seamless end-to-end user workflows",
      "Optimized assets and client-side rendering performance, reaching 95+ Google Lighthouse scores",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "REST APIs", "Git"],
  },
  {
    role: "Full-Stack Developer",
    type: "Internship",
    company: "Ezitech Organization",
    period: "Sep 2025 – Nov 2025",
    duration: "3 mos",
    location: "Remote",
    isCurrent: false,
    description:
      "Developed responsive web applications with a focus on full-stack architecture, REST APIs, and modern UI/UX design. Gained deep experience in component-based frontend architecture, backend integration, and industry production workflows across multiple client systems.",
    highlights: [
      "Built responsive web applications with modern UI/UX and robust API integration",
      "Applied full-stack component-based architecture and responsive design principles",
      "Contributed to multiple projects following industry-standard code review and testing practices",
      "Enhanced user experience, interactivity, and system performance across web applications",
    ],
    tags: ["React", "TypeScript", "Node.js", "Tailwind CSS", "REST APIs", "Full-Stack"],
  },
];
