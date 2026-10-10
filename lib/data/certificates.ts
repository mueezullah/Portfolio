export interface Certificate {
  title: string;
  issuer: string;
  issuerCode?: string;
  credentialId?: string;
  date: string;
  credentialUrl?: string;
  image?: string;
  description?: string;
  badgeColor: string;
  category?: "web" | "cloud" | "algorithms" | "academic";
  skills?: string[];
  grade?: string;
}

export const certificates: Certificate[] = [
  {
    title: "Full-Stack Web Development Bootcamp",
    issuer: "Ezitech Institute",
    issuerCode: "EZI",
    credentialId: "CERT-EZI-2025-FS94",
    date: "Nov 2025",
    credentialUrl: "https://ezitech.org",
    description:
      "Comprehensive full-stack engineering program covering React, Node.js, PostgreSQL, Docker containerization, and production CI/CD pipelines.",
    badgeColor: "#f59e0b",
    category: "web",
    skills: ["React 19", "Node.js", "PostgreSQL", "Docker", "CI/CD"],
    grade: "Distinction",
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    issuerCode: "FCC",
    credentialId: "FCC-ALGO-2024-882",
    date: "2024",
    credentialUrl: "https://www.freecodecamp.org/certification/fcc/javascript-algorithms-and-data-structures",
    description:
      "Mastered sorting algorithms, recursion, dynamic programming, and advanced data structures in modern ES6+ JavaScript with 300+ problem solutions.",
    badgeColor: "#3b82f6",
    category: "algorithms",
    skills: ["DSA", "ES6+", "Recursion", "Algorithms", "Optimization"],
    grade: "Verified 300h",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    issuerCode: "FCC",
    credentialId: "FCC-RWD-2023-412",
    date: "2023",
    credentialUrl: "https://www.freecodecamp.org/certification/fcc/responsive-web-design",
    description:
      "HTML5 semantic architecture, CSS Flexbox/Grid layout engines, accessibility (WCAG a11y) standards, and mobile-first responsive systems.",
    badgeColor: "#10b981",
    category: "web",
    skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "WCAG a11y"],
    grade: "Verified 300h",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    issuerCode: "AWS",
    credentialId: "AWS-TC-2025-0914",
    date: "2025",
    credentialUrl: "https://aws.amazon.com/training/",
    description:
      "Core cloud computing architectures: EC2 elastic computing, S3 buckets, Lambda serverless functions, RDS database clusters, IAM security, and CloudFront CDN distribution.",
    badgeColor: "#f97316",
    category: "cloud",
    skills: ["AWS", "S3", "Lambda", "EC2", "Serverless", "CloudFront"],
    grade: "Official AWS Training",
  },
  {
    title: "Docker & Kubernetes Fundamentals",
    issuer: "Udemy",
    issuerCode: "UDM",
    credentialId: "UDM-DKR-2025-339",
    date: "2025",
    credentialUrl: "https://www.udemy.com/",
    description:
      "Containerization workflows, multi-stage Docker builds, Docker Compose clustering, Kubernetes pod orchestration, and microservice deployment scaling.",
    badgeColor: "#2496ed",
    category: "cloud",
    skills: ["Docker", "Kubernetes", "DevOps", "Microservices", "Orchestration"],
    grade: "Complete Mastery",
  },
  {
    title: "HEC National Testing — 84.6 Percentile",
    issuer: "Higher Education Commission Pakistan",
    issuerCode: "HEC",
    credentialId: "HEC-NTS-CS-846",
    date: "Apr 2026",
    credentialUrl: "https://www.hec.gov.pk/",
    description:
      "Secured 84.6 percentile nationwide among graduating computer science cohorts across Pakistan, verifying core mastery in computing theory, software engineering, and analytical problem solving.",
    badgeColor: "#a855f7",
    category: "academic",
    skills: ["CS Theory", "Software Eng.", "Algorithms", "System Analysis"],
    grade: "Top 15% Nationwide",
  },
];
