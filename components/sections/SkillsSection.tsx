"use client";

import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { DiMongodb, DiMsqlServer } from "react-icons/di";
import {
  FaBootstrap,
  FaNodeJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaFigma,
  FaDocker,
  FaAws,
  FaCubes,
  FaProjectDiagram,
} from "react-icons/fa";
import {
  SiExpress,
  SiFastify,
  SiMui,
  SiMysql,
  SiShadcnui,
  SiTailwindcss,
  SiPostman,
  SiThealgorithms,
  SiGithubactions,
  SiPrisma,
  SiNginx,
} from "react-icons/si";
import { TbBrandNextjs, TbBrandCpp } from "react-icons/tb";
import { GlowBox } from "@/components/GlowBox";
import { useSpotlight, useScramble } from "@/lib/animations";

const techs = [
  {
    heading: "Languages",
    items: [
      { icon: <FaHtml5 size={24} />, color: "#E44D26", title: "HTML5" },
      { icon: <FaCss3Alt size={24} />, color: "#264DE4", title: "CSS3" },
      { icon: <FaJs size={24} />, color: "#F7DF1E", title: "JavaScript" },
      {
        icon: <BiLogoTypescript size={24} />,
        color: "#3178C6",
        title: "TypeScript",
      },
      { icon: <TbBrandCpp size={24} />, color: "#00599C", title: "C++" },
      { icon: <FaPython size={24} />, color: "#FFD43B", title: "Python" },
      { icon: <FaJava size={24} />, color: "#007396", title: "Java" },
    ],
  },
  {
    heading: "Frontend Frameworks & UI",
    items: [
      { icon: <FaReact size={24} />, color: "#61DAFB", title: "React" },
      { icon: <TbBrandNextjs size={24} />, color: "#FFFFFF", title: "Next.js" },
      {
        icon: <SiTailwindcss size={24} />,
        color: "#06B6D4",
        title: "Tailwind CSS",
      },
      { icon: <SiMui size={24} />, color: "#007BFF", title: "Material UI" },
      { icon: <SiShadcnui size={24} />, color: "#FFFFFF", title: "Shadcn UI" },
      { icon: <FaBootstrap size={24} />, color: "#7952B3", title: "Bootstrap" },
    ],
  },
  {
    heading: "Backend & Databases",
    items: [
      { icon: <FaNodeJs size={24} />, color: "#339933", title: "Node.js" },
      { icon: <SiExpress size={24} />, color: "#FFFFFF", title: "Express" },
      { icon: <SiFastify size={24} />, color: "#009688", title: "Fastify" },
      {
        icon: <BiLogoPostgresql size={24} />,
        color: "#336791",
        title: "PostgreSQL",
      },
      { icon: <DiMongodb size={24} />, color: "#47A248", title: "MongoDB" },
      { icon: <SiMysql size={24} />, color: "#4479A1", title: "MySQL" },
      {
        icon: <DiMsqlServer size={24} />,
        color: "#CC2927",
        title: "SQL Server",
      },
      {
        icon: <SiPrisma size={24} />,
        color: "#5A67D8",
        title: "Prisma ORM",
      },
    ],
  },
  {
    heading: "DevOps & Cloud",
    items: [
      { icon: <FaDocker size={24} />, color: "#2496ED", title: "Docker" },
      {
        icon: <SiGithubactions size={24} />,
        color: "#2088FF",
        title: "CI/CD",
      },
      {
        icon: <FaAws size={24} />,
        color: "#FF9900",
        title: "AWS (Serverless)",
      },
      {
        icon: <SiNginx size={24} />,
        color: "#009900",
        title: "Nginx",
      },
    ],
  },
  {
    heading: "Tools & Design",
    items: [
      { icon: <FaGitAlt size={24} />, color: "#F05032", title: "Git" },
      { icon: <SiPostman size={24} />, color: "#FF6C37", title: "Postman" },
      { icon: <FaFigma size={24} />, color: "#FF4D4D", title: "Figma" },
    ],
  },
  {
    heading: "CS Core Fundamentals",
    items: [
      {
        icon: <FaCubes size={24} />,
        color: "#A855F7",
        title: "OOP",
      },
      {
        icon: <FaProjectDiagram size={24} />,
        color: "#10B981",
        title: "System Design",
      },
      {
        icon: <SiThealgorithms size={24} />,
        color: "#3178C6",
        title: "Data Structures & Algorithms",
      },
    ],
  },
];

export function SkillsSection() {
  const containerRef = useSpotlight<HTMLDivElement>(".spotlight-card");
  const headingRef = useScramble<HTMLHeadingElement>("MY SKILLS");

  return (
    <section id="skills" className="relative min-h-screen bg-[#121315] px-6 py-24 md:px-10 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex w-full select-none flex-col items-center justify-center">
          <div className="projects-name-container">
            <h1
              ref={headingRef}
              className="text-center font-outfit text-[12vw] font-black uppercase leading-none tracking-[-0.05em] text-white sm:text-[13vw] md:text-[14vw]"
            >
              MY SKILLS
            </h1>
          </div>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techs.map((category, idx) => (
            <div
              key={idx}
              className="spotlight-card flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm hover:border-white/20 transition-all duration-300 shadow-xl overflow-hidden"
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f4d1a0]">
                    {category.heading}
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex justify-center">
                      <GlowBox
                        icon={item.icon}
                        color={item.color}
                        title={item.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
