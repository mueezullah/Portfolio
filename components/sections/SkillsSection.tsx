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
} from "react-icons/si";
import { TbBrandNextjs, TbBrandCpp } from "react-icons/tb";
import { GlowBox } from "@/components/GlowBox";

const techs = [
  {
    heading: "Languages & Tools",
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
      { icon: <FaGitAlt size={24} />, color: "#F05032", title: "Git" },
      { icon: <FaFigma size={24} />, color: "#FF4D4D", title: "Figma" },
      { icon: <SiPostman size={24} />, color: "#FF6C37", title: "Postman" },
      {
        icon: <BiLogoPostgresql size={24} />,
        color: "#336791",
        title: "PostgreSQL",
      },
      { icon: <DiMongodb size={24} />, color: "#47A248", title: "MongoDB" },
    ],
  },
  {
    heading: "Libraries & Frameworks",
    items: [
      { icon: <FaReact size={24} />, color: "#61DAFB", title: "React" },
      { icon: <TbBrandNextjs size={24} />, color: "#FFFFFF", title: "Next.js" },
      { icon: <FaNodeJs size={24} />, color: "#339933", title: "Node.js" },
      { icon: <SiExpress size={24} />, color: "#FFFFFF", title: "Express" },
      { icon: <SiFastify size={24} />, color: "#009688", title: "Fastify" },
      { icon: <FaBootstrap size={24} />, color: "#7952B3", title: "Bootstrap" },
      {
        icon: <SiTailwindcss size={24} />,
        color: "#06B6D4",
        title: "Tailwind CSS",
      },
      { icon: <SiMui size={24} />, color: "#007BFF", title: "Material UI" },
      { icon: <SiShadcnui size={24} />, color: "#FFFFFF", title: "Shadcn UI" },
    ],
  },
  {
    heading: "CS Core Fundamentals",
    items: [
      {
        icon: <SiThealgorithms size={24} />,
        color: "#3178C6",
        title: "Data Structures & Algorithms",
      },
      { icon: <SiMysql size={24} />, color: "#4479A1", title: "MySQL" },
      {
        icon: <DiMsqlServer size={24} />,
        color: "#CC2927",
        title: "SQL Server",
      },
    ],
  },
];

export function SkillsSection() {
  return (
    <section className="relative min-h-screen bg-[#121315] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-20">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.32em] text-[#f4d1a0]">
            Skills
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.06em] text-white md:text-6xl">
            Technologies & Tools
          </h2>
        </div>

        <div className="space-y-20">
          {techs.map((category, idx) => (
            <div key={idx} className="space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
                  {category.heading}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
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
          ))}
        </div>
      </div>
    </section>
  );
}
