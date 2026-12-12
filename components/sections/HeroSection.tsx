"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { attachHeadingHoverEffect } from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const portraitImage = "/Mueez.jpeg";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLHeadingElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    const letters = Array.from(
      title.querySelectorAll<HTMLElement>(".hero-name-letter")
    );
    return attachHeadingHoverEffect(title, letters);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    const runway = document.querySelector("[data-hero-runway]") as HTMLElement | null;
    const heroWrapper = heroEl?.closest("[data-fixed-hero]") as HTMLElement | null;
    if (!heroEl || !runway) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const getExpandedWidth = () => {
          const pad = window.innerWidth >= 768 ? 140 : 64;
          return `${Math.min(window.innerWidth - pad, 1120)}px`;
        };

        const heroTL = gsap.timeline({
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        heroTL
          .to(
            ".hero-content",
            {
              opacity: 0,
              y: -90,
              duration: 1,
              ease: "power3.inOut",
            },
            0,
          )
          .to(
            imageWrapRef.current,
            {
              width: getExpandedWidth,
              height: "82vh",
              top: "50%",
              left: "50%",
              xPercent: -50,
              yPercent: -50,
              scale: 1,
              borderRadius: 24,
              opacity: 1,
              duration: 1.2,
              ease: "power3.inOut",
            },
            0,
          )
          .to(
            ".hero-corner",
            {
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
            },
            0.5,
          )
          .to(
            imageWrapRef.current,
            {
              scale: 0.3,
              top: "15%",
              opacity: 0,
              borderRadius: 28,
              duration: 1.6,
              ease: "power2.inOut",
            },
            1.2,
          );
      });

      const syncHeroVisibility = (covered: boolean) => {
        if (!heroWrapper) return;
        heroWrapper.style.visibility = covered ? "hidden" : "visible";
        heroWrapper.style.pointerEvents = covered ? "none" : "auto";
      };

      ScrollTrigger.create({
        trigger: runway,
        start: "bottom -150px",
        end: "bottom -150px",
        onEnter: () => syncHeroVisibility(true),
        onLeaveBack: () => syncHeroVisibility(false),
        onRefresh: (self) => {
          const rect = runway.getBoundingClientRect();
          syncHeroVisibility(rect.bottom <= -150 || self.progress >= 1);
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative z-10 isolate flex h-screen w-full items-end justify-center overflow-hidden bg-transparent"
    >
      <div className="container pointer-events-none relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="hero-content pb-[10vh] text-center sm:pb-[12vh]">
          <h1
            ref={titleRef}
            aria-label="Mueez Ullah"
            className="pointer-events-auto text-[3rem] font-bold leading-[0.95] tracking-[-0.08em] text-white sm:text-[4.5rem] md:text-[7rem] lg:text-[11vw]"
          >
            {"Mueez Ullah".split(" ").map((word, wordIndex) => (
              <Fragment key={`${word}-${wordIndex}`}>
                {wordIndex > 0 && " "}
                <span className="inline-block">
                  {Array.from(word).map((letter, letterIndex) => (
                    <span
                      key={letterIndex}
                      aria-hidden="true"
                      className="hero-name-letter inline-block"
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </h1>
          <h2
            ref={subtitleRef}
            className="mt-2 text-[1.15rem] font-normal leading-[1.1] text-[#f4d1a0] sm:text-[1.8rem] md:text-[2.5rem] lg:text-[3.5rem]"
            style={{ fontFamily: '"Monoton", sans-serif' }}
          >
            Software Engineer
          </h2>
        </div>
      </div>

      <div
        ref={imageWrapRef}
        className="hero-img-wrap absolute left-1/2 top-[56%] z-10 h-[58vh] w-[78vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[32px] shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:h-[62vh] sm:w-[52vw] md:h-[68vh] md:w-[32vw]"
      >
        <img
          src={portraitImage}
          alt="Mueez Ullah"
        
          className="h-full w-full scale-[1.05] object-cover object-top"
        />

        <div className="pointer-events-none mt-8 mb-8 absolute inset-0 z-20 m-auto max-w-7xl py-3 text-white sm:py-5 md:py-5">
          <div className="hero-corner absolute left-[3%] top-[10%] max-w-[160px] opacity-0 sm:top-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              About Me
            </h3>
            <div className="mt-2 space-y-1 text-[0.7rem] leading-5 text-zinc-200 sm:text-sm sm:leading-6 md:mt-4 md:text-base md:leading-7">
              <p>I&apos;m Mueez Ullah</p>
              <p>BSCS | CGPA (3.93)</p>
              <p>Lahore/Islamabad, Pakistan</p>
            </div>
          </div>

          <div className="hero-corner absolute bottom-[10%] left-[3%] max-w-[160px] opacity-0 sm:bottom-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              What I Do
            </h3>
            <p className="mt-2 text-[0.7rem] leading-5 text-zinc-200 sm:text-sm sm:leading-6 md:mt-4 md:text-base md:leading-7">
              Software Engineering / Full-Stack Development / Frontend &amp; Backend Systems / Cloud &amp; DevOps
            </p>
          </div>

          <div className="hero-corner absolute right-[3%] top-[10%] max-w-[160px] text-left opacity-0 sm:top-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-right text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              Contact Me
            </h3>
            <div className="mt-2 space-y-1 text-right text-[0.68rem] leading-5 text-zinc-200 sm:mt-3 sm:space-y-2 sm:text-sm sm:leading-6 md:mt-4 md:text-base md:leading-7">
              <p>mueezz.ullah@gmail.com</p>
              <p>+92 319 215 8819</p>
            </div>
          </div>

          <div className="hero-corner absolute bottom-[10%] right-[3%] max-w-[160px] text-left opacity-0 sm:bottom-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-right text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              Find Me On
            </h3>
            <div className="mt-2 flex flex-wrap justify-end gap-2 sm:mt-3 sm:gap-2.5 md:mt-4">
              {[
                {
                  label: "GitHub",
                  Icon: FiGithub,
                  href: "https://github.com/mueezullah",
                  title: "GitHub — github.com/mueezullah",
                },
                {
                  label: "LinkedIn",
                  Icon: FiLinkedin,
                  href: "https://linkedin.com/in/mueezullah",
                  title: "LinkedIn — linkedin.com/in/mueezullah",
                },
              ].map(({ label, Icon, href, title }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={title}
                  className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[0.65rem] font-bold text-[#111214] transition-all duration-200 hover:bg-[#f4d1a0] hover:scale-105 sm:px-3 sm:py-2 sm:text-xs md:px-3.5 md:py-2 md:text-sm"
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

