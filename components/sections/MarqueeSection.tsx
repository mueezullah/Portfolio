"use client";

import { useVelocityMarquee } from "@/lib/animations";
import { SiGreensock } from "react-icons/si";

function NextJsWordmark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 394 80"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M262 0h68.5v12.7h-27.2v66.6h-13.6V12.7H262V0ZM149 0v12.7H94v20.4h44.3v12.6H94v21h55v12.6H80.5V0h68.7zm34.3 0h-17.8l63.8 79.4h17.9l-32-39.7 32-39.6h-17.9l-23 28.6-23-28.6zm18.3 56.7-9-11-27.1 33.7h17.8l18.3-22.7z"
      />
      <path
        fill="currentColor"
        d="M81 79.3 17 0H0v79.3h13.6V17l50.2 62.3H81Zm252.6-.4c-1 0-1.8-.4-2.5-1s-1.1-1.6-1.1-2.6.3-1.8 1-2.5 1.6-1 2.6-1 1.8.3 2.5 1a3.4 3.4 0 0 1 .6 4.3 3.7 3.7 0 0 1-3 1.8zm23.2-33.5h6v23.3c0 2.1-.4 4-1.3 5.5a9.1 9.1 0 0 1-3.8 3.5c-1.6.8-3.5 1.3-5.7 1.3-2 0-3.7-.4-5.3-1s-2.8-1.8-3.7-3.2c-.9-1.3-1.4-3-1.4-5h6c.1.8.3 1.6.7 2.2s1 1.2 1.6 1.5c.7.4 1.5.5 2.4.5 1 0 1.8-.2 2.4-.6a4 4 0 0 0 1.6-1.8c.3-.8.5-1.8.5-3V45.5zm30.9 9.1a4.4 4.4 0 0 0-2-3.3 7.5 7.5 0 0 0-4.3-1.1c-1.3 0-2.4.2-3.3.5-.9.4-1.6 1-2 1.6a3.5 3.5 0 0 0-.3 4c.3.5.7.9 1.3 1.2l1.8 1 2 .5 3.2.8c1.3.3 2.5.7 3.7 1.2a13 13 0 0 1 3.2 1.8 8.1 8.1 0 0 1 3 6.5c0 2-.5 3.7-1.5 5.1a10 10 0 0 1-4.4 3.5c-1.8.8-4.1 1.2-6.8 1.2-2.6 0-4.9-.4-6.8-1.2-2-.8-3.4-2-4.5-3.5a10 10 0 0 1-1.7-5.6h6a5 5 0 0 0 3.5 4.6c1 .4 2.2.6 3.4.6 1.3 0 2.5-.2 3.5-.6 1-.4 1.8-1 2.4-1.7a4 4 0 0 0 .8-2.4c0-.9-.2-1.6-.7-2.2a11 11 0 0 0-2.1-1.4l-3.2-1-3.8-1c-2.8-.7-5-1.7-6.6-3.2a7.2 7.2 0 0 1-2.4-5.7 8 8 0 0 1 1.7-5 10 10 0 0 1 4.3-3.5c2-.8 4-1.2 6.4-1.2 2.3 0 4.4.4 6.2 1.2 1.8.8 3.2 2 4.3 3.4 1 1.4 1.5 3 1.5 5h-5.8z"
      />
    </svg>
  );
}

function ReactLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-11.5 -10.23174 23 20.46348"
      className={className}
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="2.05" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

function TypeScriptLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 2h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm10.6 9.8H11V10H6.2v1.8H8.6v7.4h2.1v-7.4h2.9v-1.8zm3.7 7.6c1.9 0 3.2-.9 3.2-2.6 0-1.4-.8-2.1-2.5-2.7l-.7-.2c-.9-.3-1.3-.6-1.3-1.1 0-.5.5-.9 1.2-.9.7 0 1.2.3 1.5.9l1.6-.9c-.6-1.1-1.7-1.7-3.1-1.7-1.9 0-3.2 1-3.2 2.6 0 1.4.8 2.1 2.4 2.7l.7.2c.9.3 1.3.6 1.3 1.2 0 .6-.6 1-1.4 1-1 0-1.6-.4-2-1.2l-1.6.9c.7 1.3 1.9 2 3.9 2z" />
    </svg>
  );
}

function TailwindLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 54 33"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
      />
    </svg>
  );
}

function Css3Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.192 3.143h15.615l-1.42 16.034-6.404 1.812-6.369-1.813L4.192 3.143zM16.9 6.424l-9.8-.002.158 1.949 7.529.002-.189 2.02H9.66l.179 1.913h4.597l-.272 2.62-2.164.598-2.197-.603-.141-1.569H7.71l.215 2.867 4.075 1.326 4.051-1.325.849-9.796z" />
    </svg>
  );
}

const tools = [
  { name: "NEXT.js", Icon: NextJsWordmark, color: "#FFFFFF", wordmarkOnly: true },
  { name: "React", Icon: ReactLogo, color: "#61DAFB" },
  { name: "TypeScript", Icon: TypeScriptLogo, color: "#3178C6" },
  { name: "Tailwind CSS", Icon: TailwindLogo, color: "#06B6D4" },
  { name: "GSAP", Icon: SiGreensock, color: "#88CE02" },
  { name: "CSS3", Icon: Css3Logo, color: "#1572B6" },
];

export function MarqueeSection() {
  const velocityWrapRef = useVelocityMarquee<HTMLDivElement>();

  // Create multiple seamless copies for uninterrupted infinite loop
  const repeatedTools = Array(4)
    .fill(null)
    .flatMap(() => tools);

  return (
    <section
      id="marquee"
      className="pointer-events-none relative overflow-hidden py-4 sm:py-6 select-none"
    >
      <style>{`
        @keyframes marqueeScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 120s linear infinite;
          will-change: transform;
        }
      `}</style>

      {/* Top subtle border line with blurred/faded ends */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f4d1a0]/35 to-transparent" />

      {/* Container aligned with Portfolio's standard width (max-w-7xl + responsive padding) */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f4d1a0]/80">
          Build on tools
        </p>

        <div
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          {/* Scrolling Ticker Track with Velocity-Reactive Skew */}
          <div ref={velocityWrapRef} className="will-change-transform">
            <div className="marquee-track flex items-center gap-8 sm:gap-12 md:gap-14 whitespace-nowrap py-6">
              {repeatedTools.map(({ name, Icon, wordmarkOnly }, idx) => (
                <div
                  key={`${name}-${idx}`}
                  aria-label={name}
                  className="flex shrink-0 items-center gap-4 sm:gap-5 md:gap-6 text-white/70"
                >
                  <img
                    src="/star.png"
                    alt="Star icon"
                    className="h-5 w-5 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-9 lg:w-9 object-contain opacity-90"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(88%) sepia(18%) saturate(920%) hue-rotate(345deg) brightness(102%) contrast(92%)",
                    }}
                  />
                  <div className="flex items-center gap-2.5 text-white/55">
                    {wordmarkOnly ? (
                      <Icon className="h-4 w-auto sm:h-5 md:h-[22px]" />
                    ) : (
                      <>
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
                        <span className="font-outfit text-lg sm:text-xl md:text-2xl font-medium tracking-tight">
                          {name}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
