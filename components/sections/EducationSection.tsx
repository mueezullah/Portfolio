import { FiCalendar, FiAward } from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

const educationItems = [
  {
    degree: "B.S Computer Science",
    institution: "Qurtuba University of Science & Information Technology",
    grade: "CGPA 3.93",
    period: "Oct 2022 – Nov 2026",
    type: "University",
    current: false,
  },
  {
    degree: "FSc Pre-Engineering",
    institution: "Qurtuba College",
    grade: "Grade A",
    period: "Mar 2019 – Mar 2021",
    type: "College",
    current: false,
  },
  {
    degree: "Science",
    institution: "ST Helen's School",
    grade: "Grade A",
    period: "Mar 2017 – Mar 2019",
    type: "School",
    current: false,
  },
];

const achievements = [
  {
    title: "84.6 Percentile – HEC National Testing",
    description:
      "Secured 84.6 percentile nationwide among final-year CS graduates, certified for core technical competency by the Higher Education Commission (HEC).",
    date: "Apr 2026",
    icon: "🏆",
  },
  {
    title: "500+ DSA Problems Solved",
    description:
      "Solved 500+ Data Structures & Algorithms problems, covering all topics from multiple brute to optimized approaches.",
    date: "Ongoing",
    icon: "💡",
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative px-6 py-10 md:px-10 md:py-12 scroll-mt-24"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 md:mb-10 flex w-full select-none flex-col items-center justify-center">
          <div className="projects-name-container w-full overflow-hidden">
            <h2
              aria-label="Education & Achievements"
              className="whitespace-nowrap text-center font-outfit text-[5.2vw] font-black uppercase leading-none tracking-[-0.05em] text-white lg:text-[clamp(2.6rem,5.2vw,5rem)]"
            >
              <span
                aria-hidden="true"
                className="inline-block"
              >
                Education
              </span>{" "}
              <span
                aria-hidden="true"
                className="inline-block"
              >
                &amp;
              </span>{" "}
              <span
                aria-hidden="true"
                className="inline-block"
              >
                Achievements
              </span>
            </h2>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          {/* Education Cards Column */}
          <div>
            <div className="mb-8 flex items-center gap-2">
              <HiOutlineAcademicCap size={18} className="text-[#f4d1a0]" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f4d1a0]">
                Education
              </h3>
            </div>

            <div className="space-y-4">
              {educationItems.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-[20px] border border-white/10 bg-[#282828] p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-[#303030]"
                >
                  {item.current && (
                    <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Current
                    </span>
                  )}

                  <div className="mb-3 flex items-center gap-1.5 text-xs text-zinc-400">
                    <FiCalendar size={11} />
                    <span>{item.period}</span>
                    <span className="ml-1 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                      {item.type}
                    </span>
                  </div>

                  <h4 className="mb-1 text-lg font-semibold text-white">
                    {item.degree}
                  </h4>
                  <p className="mb-2 text-sm font-medium text-zinc-300">
                    {item.institution}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <FiAward size={12} className="text-[#f4d1a0]" />
                    <span className="text-xs font-semibold text-[#f4d1a0]">
                      {item.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div>
            <div className="mb-8 flex items-center gap-2">
              <FiAward size={18} className="text-[#f4d1a0]" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f4d1a0]">
                Achievements
              </h3>
            </div>

            <div className="space-y-4">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-[#282828] p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-[#303030]"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <span className="text-3xl">{item.icon}</span>
                    <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <FiCalendar size={11} />
                      {item.date}
                    </span>
                  </div>
                  <h4 className="mb-2 text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-6 text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}

              {/* Stats card */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "3.93", label: "CGPA", suffix: "" },
                  { value: "84.6", label: "HEC Percentile", suffix: "%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[20px] border border-white/10 bg-[#282828] p-5 text-center transition-all hover:border-[#f4d1a0]/20 hover:bg-[#303030]"
                  >
                    <div className="text-3xl font-black tracking-[-0.04em] text-white flex items-baseline justify-center">
                      {stat.value}
                      {stat.suffix && (
                        <span className="text-xl text-[#f4d1a0] ml-0.5">
                          {stat.suffix}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
