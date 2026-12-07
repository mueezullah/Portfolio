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

const techs = [
  {
    heading: "Languages",
    items: [
      { icon: <FaHtml5 size={24} />, color: "#ff0000", title: "HTML5333" },
      { icon: <FaCss3Alt size={24} />, color: "#004AE1", title: "CSS3" },
      { icon: <FaJs size={24} />, color: "#E8D44D", title: "JavaScript" },
      {
        icon: <BiLogoTypescript size={24} />,
        color: "#0076C6",
        title: "TypeScript",
      },
      { icon: <TbBrandCpp size={24} />, color: "#017CC7", title: "C++" },
      { icon: <FaPython size={24} />, color: "#F7CA3F", title: "Python" },
      { icon: <FaJava size={24} />, color: "#DF6B00", title: "Java" },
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
      { icon: <SiMui size={24} />, color: "#007FFF", title: "Material UI" },
      { icon: <SiShadcnui size={24} />, color: "#FFFFFF", title: "Shadcn UI" },
      { icon: <FaBootstrap size={24} />, color: "#7952B3", title: "Bootstrap" },
    ],
  },
  {
    heading: "Backend & Databases",
    items: [
      { icon: <FaNodeJs size={24} />, color: "#339933", title: "Node.js" },
      { icon: <SiExpress size={24} />, color: "#FFFFFF", title: "Express" },
      { icon: <SiFastify size={24} />, color: "#FFFFFF", title: "Fastify" },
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
        color: "#009639",
        title: "Nginx",
      },
    ],
  },
  {
    heading: "Tools & Design",
    items: [
      { icon: <FaGitAlt size={24} />, color: "#F05032", title: "Git" },
      { icon: <SiPostman size={24} />, color: "#FF6C37", title: "Postman" },
      { icon: <FaFigma size={24} />, color: "#F24E1E", title: "Figma" },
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
  return (
    <section id="skills" className="relative min-h-screen px-6 pt-12 pb-24 sm:pb-32 md:px-10 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex w-full select-none flex-col items-center justify-center">
          <div className="projects-name-container">
            <h1
              className="text-center font-outfit text-[12vw] font-black uppercase leading-none tracking-[-0.05em] text-white sm:text-[13vw] md:text-[14vw]"
            >
              SKILLS
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {techs.map((category, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm hover:border-white/20 transition-all duration-300 shadow-xl overflow-hidden"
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
