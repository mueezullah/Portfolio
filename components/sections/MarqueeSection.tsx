"use client";

const stats = [
  { text: "100+ Projects" },
  { text: "50+ Happy Clients" },
  { text: "Full Stack Expert" },
];

export function MarqueeSection() {
  // Create multiple copies for seamless loop
  const repeatedStats = Array(3)
    .fill(null)
    .flatMap(() => stats);

  return (
    <section
      id="marquee"
      className="relative overflow-hidden bg-[#0a0a0a] py-12"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');
        
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-${100 / 3}%);
          }
        }
        
        .marquee-content {
          animation: scroll 30s linear infinite;
        }
        
        .marquee-content:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden">
          <div className="marquee-content flex items-center gap-12 whitespace-nowrap">
            {repeatedStats.map((stat, idx) => (
              <div key={idx} className="group flex items-center gap-6 shrink-0">
                <img
                  src="/star.png"
                  alt="Star"
                  className="h-12 w-12 object-contain transition-all duration-300 group-hover:scale-110"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
                <h3
                  className="text-4xl font-bold text-white transition-all duration-300 group-hover:text-[#f4d1a0] group-hover:tracking-wider"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {stat.text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
