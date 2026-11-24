"use client";

import { useVelocityMarquee } from "@/lib/animations";

const stats = [
  { text: "100+ Projects" },
  { text: "50+ Happy Clients" },
  { text: "Full Stack Expert" },
  { text: "CGPA 3.89" },
  { text: "500+ DSA Solved" },
];

export function MarqueeSection() {
  const velocityWrapRef = useVelocityMarquee<HTMLDivElement>();

  // Create multiple seamless copies for uninterrupted infinite loop
  const repeatedStats = Array(4)
    .fill(null)
    .flatMap(() => stats);

  return (
    <section
      id="marquee"
      className="relative overflow-hidden bg-[#09090b] py-14 sm:py-20 select-none"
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
          animation: marqueeScroll 35s linear infinite;
          will-change: transform;
        }
        
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Top subtle border line with blurred/faded ends */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f4d1a0]/35 to-transparent" />

      {/* Bottom subtle border line with blurred/faded ends */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f4d1a0]/35 to-transparent" />

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[600px] rounded-full bg-[#f4d1a0]/4 blur-[130px]" />

      {/* Container aligned with Portfolio's standard width (max-w-7xl + responsive padding) */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          {/* Left edge blur & fade overlay */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-20 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-transparent" />

          {/* Right edge blur & fade overlay */}
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-20 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#09090b] via-[#09090b]/85 to-transparent" />

          {/* Scrolling Ticker Track with Velocity-Reactive Skew */}
          <div ref={velocityWrapRef} className="will-change-transform">
            <div className="marquee-track flex items-center gap-10 sm:gap-14 md:gap-18 whitespace-nowrap py-3">
              {repeatedStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="group flex items-center gap-6 sm:gap-8 md:gap-10 shrink-0 cursor-default"
                >
                  <img
                    src="/star.png"
                    alt="Star icon"
                    className="h-8 w-8 sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 object-contain opacity-90 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-45"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(88%) sepia(18%) saturate(920%) hue-rotate(345deg) brightness(102%) contrast(92%)",
                    }}
                  />
                  <h3
                    className="font-outfit text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white transition-all duration-300 group-hover:text-[#f4d1a0] group-hover:tracking-normal"
                  >
                    {stat.text}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
