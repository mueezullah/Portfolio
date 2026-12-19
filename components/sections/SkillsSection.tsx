"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { attachInteractiveHeadingEffects } from "@/lib/animations";
import { MOTION } from "@/lib/animations/tokens";
import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { DiMongodb } from "react-icons/di";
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
      // { icon: <SiFastify size={24} />, color: "#FFFFFF", title: "Fastify" },
      {
        icon: <BiLogoPostgresql size={24} />,
        color: "#336791",
        title: "PostgreSQL",
      },
      { icon: <DiMongodb size={24} />, color: "#47A248", title: "MongoDB" },
      { icon: <SiMysql size={24} />, color: "#4479A1", title: "MySQL" },
      // {
      //   icon: <DiMsqlServer size={24} />,
      //   color: "#CC2927",
      //   title: "SQL Server",
      // },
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingWrapRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = headingWrapRef.current;
    const grid = gridRef.current;
    if (!wrap) return;

    const heading = wrap.querySelector<HTMLElement>("h1");
    if (!heading) return;

    const headingLetters = Array.from(
      heading.querySelectorAll<HTMLElement>(".skills-letter")
    );
    const cleanupHeadingEffects = attachInteractiveHeadingEffects(
      heading,
      headingLetters
    );

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const accentRule = wrap.querySelector<HTMLElement>(".skills-accent-rule");
      const cards = grid ? grid.querySelectorAll<HTMLElement>(".skill-card") : [];

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (accentRule) gsap.set(accentRule, { scaleX: 1, opacity: 1 });
        if (cards.length) {
          gsap.set(cards, { y: 0, scale: 1, rotateX: 0, opacity: 1 });
          gsap.set(grid!.querySelectorAll(".skill-tile"), { scale: 1, y: 0, opacity: 1 });
          gsap.set(grid!.querySelectorAll(".skill-card-divider"), { scaleX: 1 });
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        if (accentRule) {
          tl.fromTo(
            accentRule,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: MOTION.duration.fast,
              ease: MOTION.ease.out,
            },
            "-=0.45"
          );
        }

        if (grid && cards.length) {
          const cardsTl = gsap.timeline({
            scrollTrigger: {
              trigger: grid,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          });

          cardsTl.fromTo(
            cards,
            { y: 42, scale: 0.94, rotateX: 8, opacity: 0 },
            {
              y: 0,
              scale: 1,
              rotateX: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            }
          );

          cardsTl.fromTo(
            grid.querySelectorAll<HTMLElement>(".skill-card-heading"),
            { x: -16, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.08,
              ease: "power2.out",
            },
            0.1
          );

          cardsTl.fromTo(
            grid.querySelectorAll<HTMLElement>(".skill-card-divider"),
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
            },
            "-=0.45"
          );

          cardsTl.fromTo(
            grid.querySelectorAll<HTMLElement>(".skill-tile"),
            { scale: 0.65, y: 16, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: { amount: 0.35, from: "start" },
              ease: "back.out(1.6)",
              clearProps: "transform",
            },
            0.08
          );

          // Gentle staggered ambient float on skill tiles
          const floatNodes = grid.querySelectorAll<HTMLElement>(".skill-tile-float");
          if (floatNodes.length) {
            gsap.to(floatNodes, {
              y: -4,
              duration: 2.4,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              stagger: {
                each: 0.14,
                from: "start",
              },
            });
          }
        }

      });
    }, sectionRef);

    return () => {
      cleanupHeadingEffects();
      ctx.revert();
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -3.5;
    const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;

    card.style.setProperty("--mx", `${x.toFixed(0)}px`);
    card.style.setProperty("--my", `${y.toFixed(0)}px`);
    card.style.setProperty("--spot-opacity", "1");
    card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty("--spot-opacity", "0");
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative px-6 py-10 md:px-10 md:py-12 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <div
          ref={headingWrapRef}
          className="mb-8 md:mb-10 flex w-full select-none flex-col items-center justify-center"
        >
          <div className="projects-name-container flex flex-col items-center">
            <h1
              aria-label="SKILLS"
              className="section-heading-size flex justify-center overflow-hidden text-center font-outfit font-black uppercase leading-none tracking-[-0.05em] text-white"
              style={{ perspective: "600px" }}
            >
              {"SKILLS".split("").map((char, idx) => (
                <span key={idx} className="inline-block overflow-hidden">
                  <span
                    aria-hidden="true"
                    className="skills-letter inline-block will-change-transform"
                  >
                    {char}
                  </span>
                </span>
              ))}
            </h1>
            <div
              aria-hidden="true"
              className="skills-accent-rule mt-3 h-[2px] w-24 origin-center rounded-full bg-gradient-to-r from-transparent via-[#f4d1a0]/70 to-transparent will-change-transform sm:w-32"
            />
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: "900px" }}
        >
          {techs.map((category, idx) => (
            <div
              key={idx}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="skill-card relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.02] p-6 shadow-xl backdrop-blur-sm transition-[border-color,transform] duration-300 ease-out hover:border-white/25 will-change-transform"
            >
              {/* Cursor-reactive radial spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: "var(--spot-opacity, 0)",
                  background:
                    "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(244, 209, 160, 0.1), transparent 70%)",
                }}
              />

              <div className="relative z-10">
                <div className="mb-6 pb-4">
                  <h3 className="skill-card-heading text-sm font-semibold uppercase tracking-[0.2em] text-[#f4d1a0]">
                    {category.heading}
                  </h3>
                  <div className="skill-card-divider mt-4 h-px w-full origin-left bg-white/10" />
                </div>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="skill-tile flex justify-center">
                      <div className="skill-tile-float will-change-transform">
                        <GlowBox
                          icon={item.icon}
                          color={item.color}
                          title={item.title}
                        />
                      </div>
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
