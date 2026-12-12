export interface Experience {
  role: string;
  type: string;
  company: string;
  logo?: string;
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
    role: "Frontend Developer",
    type: "INTERNSHIP",
    company: "EziTech Organization",
    logo: "/ezitech-icon.webp",
    period: "Sep 2025 - Nov 2025",
    duration: "2 mos",
    location: "Remote",
    isCurrent: false,
    description:
      "Built responsive React interfaces for client projects from written requirements, using React.js, JavaScript (ES6+), Tailwind CSS, and CSS3. Worked on both single-page and multi-page applications, focusing on reusable components and smooth loading experiences.",
    highlights: [
      "Built 8+ responsive single-page and multi-page interfaces in React.js from written requirements.",
      "Created 30+ reusable UI components (forms, tables, modals, navigation, dashboards) shared across pages, reducing duplicated code.",
      "Implemented responsive layouts with Tailwind CSS and CSS3 that work across mobile, tablet, and desktop screens.",
      "Added skeleton loading states and error/empty-state handling to improve perceived performance and UX.",
      "Implemented pagination for data-heavy tables and lists in both single-page and multi-page applications.",
    ],
    tags: ["React", "JavaScript (ES6+)", "Tailwind CSS", "CSS3", "Responsive Design", "SPA"],
  },
];
