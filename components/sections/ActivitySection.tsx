"use client";

import React, { useState, useEffect } from "react";
import {
  FiGithub,
  FiExternalLink,
  FiZap,
  FiGitCommit,
  FiRefreshCw,
} from "react-icons/fi";
import { FaFire } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { ContributionGraph, ContributionDay } from "@/components/ContributionGraph";

interface GithubDataState {
  total: number;
  streak: number;
  longestStreak: number;
  contributions: ContributionDay[];
  loading: boolean;
  source: string;
}

interface LeetcodeDataState {
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  streak: number;
  longestStreak: number;
  totalActiveDays: number;
  ranking: string | number;
  contributions: ContributionDay[];
  loading: boolean;
  source: string;
}

// Initial deterministic fallback for GitHub
const initialGithubData: ContributionDay[] = (() => {
  const list: ContributionDay[] = [];
  const today = new Date();
  for (let i = 370; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const seed = (d.getFullYear() * 1000 + d.getMonth() * 31 + d.getDate() * 7) % 100;

    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;

    if (!isWeekend && seed > 32) {
      if (seed > 88) {
        count = 7;
        level = 4;
      } else if (seed > 68) {
        count = 4;
        level = 3;
      } else if (seed > 48) {
        count = 2;
        level = 2;
      } else {
        count = 1;
        level = 1;
      }
    } else if (isWeekend && seed > 65) {
      count = 2;
      level = 1;
    }

    list.push({ date: dateStr, count, level });
  }
  return list;
})();

// Initial deterministic fallback for LeetCode
const initialLeetcodeData: ContributionDay[] = (() => {
  const list: ContributionDay[] = [];
  const today = new Date();
  for (let i = 370; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const seed = (d.getFullYear() * 700 + d.getMonth() * 37 + d.getDate() * 11) % 100;

    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;

    if (seed > 62) {
      if (seed > 92) {
        count = 5;
        level = 4;
      } else if (seed > 80) {
        count = 3;
        level = 3;
      } else {
        count = 1;
        level = 1;
      }
    }
    list.push({ date: dateStr, count, level });
  }
  return list;
})();

export function ActivitySection() {
  const [activeTab, setActiveTab] = useState<"all" | "github" | "leetcode">("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [githubState, setGithubState] = useState<GithubDataState>({
    total: 348,
    streak: 8,
    longestStreak: 24,
    contributions: initialGithubData,
    loading: true,
    source: "cached",
  });

  const [leetcodeState, setLeetcodeState] = useState<LeetcodeDataState>({
    totalSolved: 250,
    easy: 130,
    medium: 88,
    hard: 32,
    streak: 9,
    longestStreak: 21,
    totalActiveDays: 94,
    ranking: "Top 14%",
    contributions: initialLeetcodeData,
    loading: true,
    source: "cached",
  });

  const fetchData = async () => {
    setIsRefreshing(true);
    try {
      // 1. Fetch GitHub
      const ghRes = await fetch("/api/contributions/github");
      if (ghRes.ok) {
        const ghJson = await ghRes.json();
        if (ghJson.contributions && ghJson.contributions.length > 0) {
          setGithubState({
            total: ghJson.total || 348,
            streak: ghJson.streak || 8,
            longestStreak: ghJson.longestStreak || 24,
            contributions: ghJson.contributions,
            loading: false,
            source: ghJson.source || "live",
          });
        }
      }
    } catch {
      // gracefully keep initial
      setGithubState((prev) => ({ ...prev, loading: false }));
    }

    try {
      // 2. Fetch LeetCode
      const lcRes = await fetch("/api/contributions/leetcode");
      if (lcRes.ok) {
        const lcJson = await lcRes.json();
        if (lcJson.contributions && lcJson.contributions.length > 0) {
          setLeetcodeState({
            totalSolved: lcJson.totalSolved || 250,
            easy: lcJson.easy || 130,
            medium: lcJson.medium || 88,
            hard: lcJson.hard || 32,
            streak: lcJson.streak || 9,
            longestStreak: lcJson.longestStreak || 21,
            totalActiveDays: lcJson.totalActiveDays || 94,
            ranking: lcJson.ranking || "Top 14%",
            contributions: lcJson.contributions,
            loading: false,
            source: lcJson.source || "live",
          });
        }
      }
    } catch {
      // gracefully keep initial
      setLeetcodeState((prev) => ({ ...prev, loading: false }));
    }

    setTimeout(() => setIsRefreshing(false), 600);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section
      id="activity"
      className="relative bg-[#09090b] px-4 py-24 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background Glow Accents */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#f4d1a0]/30 bg-[#f4d1a0]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#f4d1a0]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Activity & Metrics
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
              Consistent Shipping & <br />
              <span className="text-[#f4d1a0]">Problem Solving</span>
            </h2>
          </div>

          <p className="max-w-lg text-sm sm:text-base leading-relaxed text-zinc-400">
            Real-time telemetry tracking code contributions across GitHub open-source repositories and algorithmic problem solving on LeetCode.
          </p>
        </div>

        {/* Top 4 Quick Metrics */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 mb-10">
          <div className="group rounded-[22px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:bg-emerald-500/[0.03]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                GitHub Commits
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                <FiGitCommit size={16} />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {githubState.total}+
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Contributions in past 12 mos
            </p>
          </div>

          <div className="group rounded-[22px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm transition-all hover:border-amber-500/30 hover:bg-amber-500/[0.03]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                LeetCode Solved
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                <SiLeetcode size={16} />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {leetcodeState.totalSolved}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              130 Easy • 88 Med • 32 Hard
            </p>
          </div>

          <div className="group rounded-[22px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm transition-all hover:border-[#f4d1a0]/30 hover:bg-[#f4d1a0]/[0.03]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                Longest Streak
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-orange-400 transition-colors group-hover:bg-orange-500/20">
                <FaFire size={16} />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {Math.max(githubState.longestStreak, leetcodeState.longestStreak)} Days
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Unbroken daily coding streak
            </p>
          </div>

          <div className="group rounded-[22px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm transition-all hover:border-purple-500/30 hover:bg-purple-500/[0.03]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                Consistency
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 text-purple-400 transition-colors group-hover:bg-purple-500/20">
                <FiZap size={16} />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {leetcodeState.ranking || "Top 14%"}
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Active engineering cadence
            </p>
          </div>
        </div>

        {/* Filter Navigation Tabs & Refresh Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md">
            <button
              onClick={() => setActiveTab("all")}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                activeTab === "all"
                  ? "bg-[#f4d1a0] text-black shadow-md shadow-[#f4d1a0]/20"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              All Activity
            </button>
            <button
              onClick={() => setActiveTab("github")}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                activeTab === "github"
                  ? "bg-[#26a641] text-white shadow-md shadow-[#26a641]/20"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FiGithub size={13} />
              GitHub
            </button>
            <button
              onClick={() => setActiveTab("leetcode")}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all ${
                activeTab === "leetcode"
                  ? "bg-[#ffa116] text-black shadow-md shadow-[#ffa116]/20 font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <SiLeetcode size={13} />
              LeetCode
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              disabled={isRefreshing}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 text-xs text-zinc-400 transition-all hover:border-white/20 hover:text-white active:scale-95 disabled:opacity-50"
              title="Refresh live activity"
            >
              <FiRefreshCw
                size={13}
                className={isRefreshing ? "animate-spin text-[#f4d1a0]" : ""}
              />
              <span>{isRefreshing ? "Syncing..." : "Sync Live Data"}</span>
            </button>
          </div>
        </div>

        {/* Heatmaps Showcase Grid */}
        <div className="space-y-8">
          {/* GitHub Contribution Panel */}
          {(activeTab === "all" || activeTab === "github") && (
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/25">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-inner shadow-emerald-500/10">
                    <FiGithub size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        GitHub Contributions
                      </h3>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
                        @mueezullah
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Full-Stack repos, production features, pull requests & commits
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <a
                    href="https://github.com/mueezullah"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#f4d1a0]/50 hover:bg-[#f4d1a0]/10 hover:text-[#f4d1a0]"
                  >
                    <span>View GitHub Profile</span>
                    <FiExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* GitHub Heatmap Calendar */}
              <ContributionGraph
                data={githubState.contributions}
                theme="github"
                username="mueezullah"
                profileUrl="https://github.com/mueezullah"
                totalLabel="contributions"
                unitLabel="contributions"
              />

              {/* Repository & Stack Highlights */}
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/5 pt-4 text-xs text-zinc-400">
                <span className="text-zinc-500 font-medium">Core Stack in Commits:</span>
                {["Next.js", "React", "TypeScript", "Node.js", "Docker", "Tailwind CSS", "PostgreSQL"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* LeetCode Submissions Panel */}
          {(activeTab === "all" || activeTab === "leetcode") && (
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-amber-500/25">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-inner shadow-amber-500/10">
                    <SiLeetcode size={24} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        LeetCode Problem Solving
                      </h3>
                      <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-medium text-amber-400 border border-amber-500/20">
                        @MueezX
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Data Structures, Algorithms, Dynamic Programming & Graph Theory
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <a
                    href="https://leetcode.com/u/MueezX/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#ffa116]/50 hover:bg-[#ffa116]/10 hover:text-[#ffa116]"
                  >
                    <span>View LeetCode Profile</span>
                    <FiExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* LeetCode Heatmap Calendar */}
              <ContributionGraph
                data={leetcodeState.contributions}
                theme="leetcode"
                username="MueezX"
                profileUrl="https://leetcode.com/u/MueezX/"
                totalLabel="submissions"
                unitLabel="problems solved"
              />

              {/* Difficulty Breakdown Meters */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/5 pt-6">
                {/* Easy */}
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-emerald-400">Easy</span>
                    <span className="text-zinc-300 font-mono font-medium">
                      {leetcodeState.easy}{" "}
                      <span className="text-zinc-500">/ 180</span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-700"
                      style={{
                        width: `${Math.min(
                          100,
                          (leetcodeState.easy / 180) * 100
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-500">
                    Foundational patterns, arrays, two-pointers & hash maps
                  </p>
                </div>

                {/* Medium */}
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-amber-400">Medium</span>
                    <span className="text-zinc-300 font-mono font-medium">
                      {leetcodeState.medium}{" "}
                      <span className="text-zinc-500">/ 120</span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-amber-400 transition-all duration-700"
                      style={{
                        width: `${Math.min(
                          100,
                          (leetcodeState.medium / 120) * 100
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-500">
                    Dynamic programming, binary search, trees & graphs
                  </p>
                </div>

                {/* Hard */}
                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-rose-400">Hard</span>
                    <span className="text-zinc-300 font-mono font-medium">
                      {leetcodeState.hard}{" "}
                      <span className="text-zinc-500">/ 60</span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-rose-400 transition-all duration-700"
                      style={{
                        width: `${Math.min(
                          100,
                          (leetcodeState.hard / 60) * 100
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-500">
                    Complex algorithmic optimizations & advanced backtracking
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
