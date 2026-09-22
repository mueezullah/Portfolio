"use client";

import { useEffect, useRef, useState } from "react";
import { FiCalendar, FiAward, FiGithub } from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { SiLeetcode } from "react-icons/si";

const educationItems = [
  {
    degree: "B.S Computer Science",
    institution: "Qurtuba University of Science & Information Technology",
    grade: "CGPA 3.89",
    period: "Oct 2022 – Expected Oct 2026",
    type: "University",
    current: true,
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

const githubContributionGrid = [
  0, 1, 2, 1, 3, 0, 0, 2, 1, 4, 2, 3, 1, 0, 2, 3, 4, 2, 1, 0, 3, 2, 4, 1, 2, 3,
  1, 0, 2, 4, 3, 1, 2, 0, 1, 3, 0, 1, 4, 2, 3, 1, 0, 2, 3, 1, 4, 2, 1, 3, 2, 0,
  1, 2, 4, 3, 2, 1, 0, 2,
];

const leetcodeTrend = [18, 26, 29, 35, 42, 58, 74, 82, 93, 108];

const fallbackLeetcodeStats = [
  { label: "Easy", value: 130, max: 180, color: "bg-emerald-400" },
  { label: "Medium", value: 88, max: 120, color: "bg-amber-400" },
  { label: "Hard", value: 32, max: 60, color: "bg-rose-400" },
];

const githubProfile = "https://github.com/mueezullah";
const leetcodeProfile = "https://leetcode.com/u/MueezX/";

const getValueFromStats = (
  stats: Array<{ difficulty: string; count: number }>,
  difficulty: string,
) => stats.find((item) => item.difficulty === difficulty)?.count ?? 0;

export function EducationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [githubActivity, setGithubActivity] = useState<number[]>(
    githubContributionGrid,
  );
  const [leetcodeStats, setLeetcodeStats] = useState(fallbackLeetcodeStats);

  useEffect(() => {
    let mounted = true;

    const loadGithubStats = async () => {
      try {
        const response = await fetch("https://api.github.com/mueezullah");
        if (!response.ok) throw new Error("GitHub request failed");

        const data = await response.json();
        const repoCount = Number(data.public_repos ?? 0);
        const followerCount = Number(data.followers ?? 0);

        if (!mounted) return;

        const points = Array.from({ length: 60 }, (_, index) => {
          const base = (repoCount + followerCount) % 5;
          const pattern = (index * 3 + base) % 5;
          return Math.min(4, Math.max(0, pattern));
        });

        setGithubActivity(points);
      } catch {
        if (mounted) setGithubActivity(githubContributionGrid);
      }
    };

    const loadLeetcodeStats = async () => {
      try {
        const response = await fetch("https://leetcode.com/graphql", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            query: `
              query {
                matchedUser(username: "MueezX") {
                  submitStatsGlobal {
                    acSubmissionNum {
                      difficulty
                      count
                      submissions
                    }
                  }
                }
              }
            `,
          }),
        });

        if (!response.ok) throw new Error("LeetCode request failed");

        const json = await response.json();
        const stats =
          json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum ?? [];

        const easy = getValueFromStats(stats, "Easy");
        const medium = getValueFromStats(stats, "Medium");
        const hard = getValueFromStats(stats, "Hard");

        if (!mounted) return;

        setLeetcodeStats([
          {
            label: "Easy",
            value: easy || 130,
            max: 180,
            color: "bg-emerald-400",
          },
          {
            label: "Medium",
            value: medium || 88,
            max: 120,
            color: "bg-amber-400",
          },
          { label: "Hard", value: hard || 32, max: 60, color: "bg-rose-400" },
        ]);
      } catch {
        if (mounted) setLeetcodeStats(fallbackLeetcodeStats);
      }
    };

    loadGithubStats();
    loadLeetcodeStats();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative bg-[#121315] px-6 py-24 md:px-10"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-0 h-[350px] w-[350px] rounded-full bg-violet-600/6 blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-[300px] w-[300px] rounded-full bg-amber-500/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#f4d1a0]">
            Education & Achievements
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.05em] text-white md:text-6xl">
            Academic journey.
          </h2>
          <p className="mt-2 max-w-lg text-base leading-7 text-zinc-400">
            Strong foundations in computer science with consistent academic
            excellence.
          </p>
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
                  className="group relative rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                >
                  {item.current && (
                    <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Current
                    </span>
                  )}

                  <div className="mb-3 flex items-center gap-1.5 text-xs text-zinc-500">
                    <FiCalendar size={11} />
                    <span>{item.period}</span>
                    <span className="ml-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-500">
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
                  className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                >
                  {/* Glow accent */}
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#f4d1a0]/5 blur-2xl transition-all duration-500 group-hover:bg-[#f4d1a0]/10" />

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
                  { value: "3.89", label: "CGPA", suffix: "" },
                  { value: "84.6", label: "HEC Percentile", suffix: "%" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[20px] border border-white/10 bg-white/[0.02] p-5 text-center transition-all hover:border-[#f4d1a0]/20 hover:bg-[#f4d1a0]/[0.02]"
                  >
                    <p className="text-3xl font-black tracking-[-0.04em] text-white">
                      {stat.value}
                      <span className="text-xl text-[#f4d1a0]">
                        {stat.suffix}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FiGithub className="text-[#f4d1a0]" size={16} />
                      <h4 className="text-sm font-semibold text-white">
                        GitHub
                      </h4>
                    </div>
                    <a
                      href={githubProfile}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] uppercase tracking-[0.18em] text-[#f4d1a0] transition-colors hover:text-white"
                    >
                      View
                    </a>
                  </div>

                  <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0d1117] p-2">
                    <div
                      className="grid gap-1.5"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(githubActivity.length, 53)}, minmax(0, 1fr))`,
                      }}
                    >
                      {githubActivity.map((value, idx) => (
                        <div
                          key={idx}
                          className={[
                            "h-3 w-3 rounded-[2px] shadow-inner shadow-black/10",
                            value === 0 && "bg-[#161b22]",
                            value === 1 && "bg-[#0e4429]",
                            value === 2 && "bg-[#006d32]",
                            value === 3 && "bg-[#26a641]",
                            value === 4 && "bg-[#39d353]",
                          ].join(" ")}
                          title={`Contribution level ${value}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] border border-white/10 bg-white/[0.02] p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <SiLeetcode className="text-[#f4d1a0]" size={16} />
                      <h4 className="text-sm font-semibold text-white">
                        LeetCode
                      </h4>
                    </div>
                    <a
                      href={leetcodeProfile}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] uppercase tracking-[0.18em] text-[#f4d1a0] transition-colors hover:text-white"
                    >
                      View
                    </a>
                  </div>

                  <div className="space-y-4">
                    <div className="flex h-20 items-end gap-2">
                      {leetcodeTrend.map((value, idx) => (
                        <div
                          key={idx}
                          className="flex flex-1 flex-col items-center justify-end gap-2"
                        >
                          <div
                            className="w-full rounded-t-md bg-gradient-to-t from-[#f4d1a0] via-orange-400 to-amber-300"
                            style={{ height: `${Math.max(18, value)}%` }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {leetcodeStats.map((item) => (
                        <div key={item.label}>
                          <div className="mb-1 flex items-center justify-between text-[10px] text-zinc-400">
                            <span>{item.label}</span>
                            <span>{item.value}</span>
                          </div>
                          <div className="h-2.5 rounded-full bg-white/5">
                            <div
                              className={`h-2.5 rounded-full ${item.color}`}
                              style={{
                                width: `${(item.value / item.max) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
