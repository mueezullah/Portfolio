"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const portraitImage =
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLHeadingElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTL = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=220%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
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
            width: "100vw",
            height: "100vh",
            top: "50%",
            left: "50%",
            xPercent: -50,
            yPercent: -50,
            scale: 1,
            borderRadius: 0,
            opacity: 1,
            ease: "power3.inOut",
          },
          0,
        )
        .to(
          ".hero-corner",
          {
            opacity: 1,
            duration: 1,
            ease: "power3.inOut",
          },
          0,
        );

      gsap.to(titleRef.current, {
        opacity: 0.18,
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 20%",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(subtitleRef.current, {
        opacity: 0.18,
        y: 16,
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 20%",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex h-screen items-end justify-center overflow-hidden bg-[#0a0a0a]"
    >
      <div className="container relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="hero-content pb-[10vh] text-center sm:pb-[12vh]">
          <h1
            ref={titleRef}
            className="text-[3rem] font-bold leading-[0.95] tracking-[-0.08em] text-white sm:text-[4.5rem] md:text-[7rem] lg:text-[11vw]"
          >
            Mueez Ullah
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
          alt="Portrait"
          className="h-full w-full scale-[1.05] object-cover object-top"
        />

        <div className="pointer-events-none mt-10 mb-10 absolute inset-0 z-20 m-auto max-w-7xl py-3 text-white sm:py-5 md:py-5">
          <div className="hero-corner absolute left-[3%] top-[10%] max-w-[160px] opacity-0 sm:top-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              About Me
            </h3>
            <p className="mt-2 text-[0.7rem] leading-5 text-zinc-200 sm:text-sm sm:leading-6 md:mt-4 md:text-base md:leading-7">
              Full-Stack Developer & CS student at Qurtuba University. CGPA 3.89.
            </p>
          </div>

          <div className="hero-corner absolute bottom-[10%] left-[3%] max-w-[160px] opacity-0 sm:bottom-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              What I Do
            </h3>
            <p className="mt-2 text-[0.7rem] leading-5 text-zinc-200 sm:text-sm sm:leading-6 md:mt-4 md:text-base md:leading-7">
              Full-Stack Web Dev / UI/UX Design / Cloud & DevOps / DSA
            </p>
          </div>

          <div className="hero-corner absolute right-[3%] top-[10%] max-w-[160px] text-left opacity-0 sm:top-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-right text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              Contact Me
            </h3>
            <div className="mt-2 space-y-1 text-right text-[0.68rem] leading-5 text-zinc-200 sm:mt-3 sm:space-y-2 sm:text-sm sm:leading-6 md:mt-4 md:text-base md:leading-7">
              <p>Peshawar, Pakistan</p>
              <p>mueezullahip8@gmail.com</p>
              <p>Ezitech Intern</p>
            </div>
          </div>

          <div className="hero-corner absolute bottom-[10%] right-[3%] max-w-[160px] text-left opacity-0 sm:bottom-[3%] sm:max-w-[220px] md:max-w-[260px]">
            <h3 className="text-right text-[1.1rem] font-semibold leading-none tracking-[-0.04em] text-white sm:text-[1.5rem] md:text-[2rem]">
              Find Me On
            </h3>
            <div className="mt-2 flex justify-end gap-2 sm:mt-3 sm:gap-3 md:mt-4">
              {[
                {
                  label: "GH",
                  href: "https://github.com/mueezullah",
                  title: "GitHub",
                },
                {
                  label: "in",
                  href: "https://linkedin.com/in/mueezullah",
                  title: "LinkedIn",
                },
                {
                  label: "@",
                  href: "mailto:mueezullah@gmail.com",
                  title: "Email",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  title={item.title}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[0.65rem] font-bold text-[#111214] transition-all duration-200 hover:bg-[#f4d1a0] hover:scale-110 sm:h-9 sm:w-9 sm:text-xs md:h-11 md:w-11 md:text-sm"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

