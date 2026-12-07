"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import {
  FiGithub,
  FiMaximize2,
  FiPlay,
  FiStar,
  FiGitBranch,
  FiExternalLink,
  FiAward,
} from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { RollingNumber, useScramble } from "@/lib/animations";
import { generateFallbackActivity } from "@/lib/activity/fallback";
import type { ActivityPayload, GitHubDay, LeetCodeDay } from "@/lib/activity/types";
import { HeatmapGrid } from "@/components/activity/HeatmapGrid";
import { DayDetailPanel } from "@/components/activity/DayDetailPanel";
import { DifficultyRing } from "@/components/activity/DifficultyRing";
import { ActivityExplorer } from "@/components/activity/ActivityExplorer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Flip);
}

const DIFFICULTY_PILL: Record<string, string> = {
  Easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  Medium: "border-[#f4d1a0]/35 bg-[#f4d1a0]/10 text-[#f4d1a0]",
  Hard: "border-rose-500/30 bg-rose-500/10 text-rose-400",
};

function formatSyncedAgo(iso: string): string {
  const diffMs = Math.max(0, Date.now() - new Date(iso).getTime());
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Synced just now";
  if (mins < 60) return `Synced ${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `Synced ${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `Synced ${days}d ago`;
}

export function ActivitySection() {
  const [data, setData] = useState<ActivityPayload>(() => generateFallbackActivity());
  const [activeTab, setActiveTab] = useState<"github" | "leetcode">("github");
  const [selectedYear, setSelectedYear] = useState<string>("last");
  const [replayNonce, setReplayNonce] = useState(0);
  const [replayCount, setReplayCount] = useState<number | null>(null);
  const [selectedGitHubDay, setSelectedGitHubDay] = useState<GitHubDay | null>(null);
  const [selectedLeetCodeDay, setSelectedLeetCodeDay] = useState<LeetCodeDay | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const tabContentRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useScramble<HTMLHeadingElement>("Developer Console");

  // Fetch cached JSON from server endpoint (never calls GitHub/LeetCode from browser)
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/activity");
        if (res.ok) {
          const json = (await res.json()) as ActivityPayload;
          if (active && json?.github && json?.leetcode) {
            setData(json);
            return;
          }
        }
      } catch {
        // fallback to static cached JSON
      }

      try {
        const staticRes = await fetch("/data/activity-cache.json");
        if (staticRes.ok) {
          const json = (await staticRes.json()) as ActivityPayload;
          if (active && json?.github && json?.leetcode) {
            setData(json);
          }
        }
      } catch {
        // keep deterministic fallback
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Shared-element tab morph (fade + subtle scale, no slide-in)
  useEffect(() => {
    const el = tabContentRef.current;
    if (!el || isExpanded) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.985 },
      { opacity: 1, scale: 1, duration: 0.28, ease: "power2.out", clearProps: "transform" }
    );
  }, [activeTab, isExpanded]);

  // GSAP Flip expand / collapse for Activity Explorer
  const toggleExpand = useCallback(
    (next: boolean) => {
      const card = cardRef.current;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!card || reduced) {
        setIsExpanded(next);
        return;
      }

      const state = Flip.getState(card);
      setIsExpanded(next);

      requestAnimationFrame(() => {
        Flip.from(state, {
          duration: 0.45,
          ease: "power3.inOut",
          absolute: true,
          nested: true,
        });
      });
    },
    []
  );

  // Close expanded view on Escape
  useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggleExpand(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isExpanded, toggleExpand]);

  const currentYearData = useMemo(() => {
    return (
      data.github.years[selectedYear] ||
      data.github.years[data.github.availableYears[0]]
    );
  }, [data.github, selectedYear]);

  const syncedLabel = useMemo(() => formatSyncedAgo(data.syncedAt), [data.syncedAt]);

  const handleTabSwitch = (tab: "github" | "leetcode") => {
    if (tab === activeTab) return;
    setSelectedGitHubDay(null);
    setSelectedLeetCodeDay(null);
    setReplayCount(null);
    setActiveTab(tab);
  };

  return (
    <section
      id="activity"
      className="relative px-4 pt-16 pb-14 sm:px-6 sm:pt-20 sm:pb-16 md:px-10 lg:px-16 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex w-full select-none flex-col items-center justify-center">
          <div className="projects-name-container w-full overflow-hidden">
            <h2
              ref={headingRef}
              className="whitespace-nowrap text-center font-outfit text-[7.2vw] font-black uppercase leading-none tracking-[-0.05em] text-white sm:text-[7.4vw] lg:text-[clamp(3.6rem,7.2vw,6.2rem)]"
            >
              Developer Console
            </h2>
          </div>
        </div>

        {/* Main Developer Console Card (GSAP Flip target) */}
        <div
          ref={cardRef}
          className={`developer-console-card overflow-hidden border border-white/10 bg-[#121315]/90 backdrop-blur-xl transition-colors duration-300 hover:border-white/20 ${
            isExpanded
              ? "fixed inset-3 sm:inset-6 z-50 rounded-[28px] p-5 sm:p-8 shadow-2xl flex flex-col"
              : "relative rounded-[28px] p-5 sm:p-7 md:p-8"
          }`}
        >
          {isExpanded ? (
            <ActivityExplorer
              data={data}
              activeTab={activeTab}
              selectedYear={selectedYear}
              onClose={() => toggleExpand(false)}
            />
          ) : (
            <div className="relative z-10 flex flex-col gap-6">
              {/* Top Console Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                {/* Shared-element Tab Switcher */}
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                  <button
                    type="button"
                    onClick={() => handleTabSwitch("github")}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                      activeTab === "github"
                        ? "bg-[#f4d1a0] text-[#1D1D1D] shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <FiGithub size={13} />
                    GitHub
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabSwitch("leetcode")}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200 ${
                      activeTab === "leetcode"
                        ? "bg-[#f4d1a0] text-[#1D1D1D] shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <SiLeetcode size={13} />
                    LeetCode
                  </button>
                </div>

                {/* Synced status + Expand */}
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{syncedLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(true)}
                    aria-label="Expand Activity Explorer"
                    title="Open Activity Explorer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-[#f4d1a0]/50 hover:text-[#f4d1a0]"
                  >
                    <FiMaximize2 size={14} />
                  </button>
                </div>
              </div>

              {/* Tab Body (fade + subtle scale morph) */}
              <div ref={tabContentRef}>
                {activeTab === "github" ? (
                  <div className="space-y-6">
                    {/* GitHub Controls Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-zinc-400">
                          @{data.github.username}
                        </span>
                        <a
                          href={data.github.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#f4d1a0] hover:underline"
                        >
                          Profile <FiExternalLink size={11} />
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {/* Year Switcher (last 3 years) */}
                        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-0.5">
                          {data.github.availableYears.map((yKey) => {
                            const yr = data.github.years[yKey];
                            return (
                              <button
                                key={yKey}
                                type="button"
                                onClick={() => {
                                  setSelectedYear(yKey);
                                  setSelectedGitHubDay(null);
                                }}
                                className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                                  selectedYear === yKey
                                    ? "bg-white/15 text-white"
                                    : "text-zinc-400 hover:text-white"
                                }`}
                              >
                                {yr?.label || yKey}
                              </button>
                            );
                          })}
                        </div>

                        {/* Replay Button */}
                        <button
                          type="button"
                          onClick={() => setReplayNonce((n) => n + 1)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#f4d1a0]/30 bg-[#f4d1a0]/10 px-3 py-1 text-xs font-medium text-[#f4d1a0] transition hover:bg-[#f4d1a0]/20"
                        >
                          <FiPlay size={11} />
                          {replayCount !== null ? `${replayCount}` : "Replay"}
                        </button>
                      </div>
                    </div>

                    {/* Heatmap + Side Panel */}
                    <div className="flex flex-col gap-5 md:flex-row md:items-start">
                      <div className="min-w-0 flex-1">
                        <HeatmapGrid
                          days={currentYearData.days}
                          unitLabel="contributions"
                          selectedDate={selectedGitHubDay?.date || null}
                          onSelectDay={(day) => setSelectedGitHubDay(day)}
                          replayNonce={replayNonce}
                          onReplayCounter={setReplayCount}
                        />
                      </div>

                      {selectedGitHubDay && (
                        <DayDetailPanel
                          mode="github"
                          selectedGitHubDay={selectedGitHubDay}
                          selectedLeetCodeDay={null}
                          monthTopRepos={currentYearData.monthTopRepos}
                          onClose={() => setSelectedGitHubDay(null)}
                        />
                      )}
                    </div>

                    {/* Stat Row + Top Languages Segmented Bar */}
                    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                          Total Contributions
                        </p>
                        <div className="mt-1 text-2xl font-bold text-white">
                          <RollingNumber value={currentYearData.total} />
                        </div>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                          Longest Streak
                        </p>
                        <div className="mt-1 flex items-baseline gap-1 text-2xl font-bold text-white">
                          <RollingNumber value={currentYearData.longestStreak} />
                          <span className="text-xs font-normal text-zinc-400">days</span>
                        </div>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                          Current Streak
                        </p>
                        <div className="mt-1 flex items-baseline gap-1 text-2xl font-bold text-[#f4d1a0]">
                          <RollingNumber value={currentYearData.streak} />
                          <span className="text-xs font-normal text-zinc-400">days</span>
                        </div>
                      </div>

                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                          Top Languages
                        </p>
                        <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                          {data.github.languages.map((lang) => (
                            <div
                              key={lang.name}
                              title={`${lang.name} ${lang.percentage}%`}
                              style={{
                                width: `${lang.percentage}%`,
                                backgroundColor: lang.color,
                              }}
                            />
                          ))}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                          {data.github.languages.slice(0, 3).map((lang) => (
                            <span
                              key={lang.name}
                              className="inline-flex items-center gap-1 text-[10px] text-zinc-400"
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: lang.color }}
                              />
                              {lang.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pinned Repos */}
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                        Pinned Repositories
                      </p>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        {data.github.pinnedRepos.map((repo) => (
                          <a
                            key={repo.name}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-[#f4d1a0]/35 hover:bg-white/[0.04]"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="truncate text-sm font-semibold text-white group-hover:text-[#f4d1a0] transition-colors">
                                  {repo.name}
                                </h4>
                                <FiExternalLink
                                  size={12}
                                  className="shrink-0 text-zinc-500 group-hover:text-[#f4d1a0]"
                                />
                              </div>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                                {repo.description}
                              </p>
                            </div>
                            <div className="mt-3 flex items-center gap-4 text-[11px] text-zinc-400">
                              <span className="inline-flex items-center gap-1.5">
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: repo.languageColor }}
                                />
                                {repo.language}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <FiStar size={11} /> {repo.stars}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <FiGitBranch size={11} /> {repo.forks}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* LeetCode Header Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-zinc-400">
                          @{data.leetcode.username}
                        </span>
                        <a
                          href={data.leetcode.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#f4d1a0] hover:underline"
                        >
                          Profile <FiExternalLink size={11} />
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {data.leetcode.contestRating && (
                          <span className="rounded-full border border-[#f4d1a0]/30 bg-[#f4d1a0]/10 px-3 py-1 font-mono text-[11px] text-[#f4d1a0]">
                            Rating {data.leetcode.contestRating}
                          </span>
                        )}
                        {data.leetcode.badges.map((b) => (
                          <span
                            key={b.name}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-300"
                          >
                            <FiAward size={11} className="text-[#f4d1a0]" />
                            {b.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Heatmap + Side Panel */}
                    <div className="flex flex-col gap-5 md:flex-row md:items-start">
                      <div className="min-w-0 flex-1">
                        <HeatmapGrid
                          days={data.leetcode.days}
                          unitLabel="submissions"
                          selectedDate={selectedLeetCodeDay?.date || null}
                          onSelectDay={(day) => setSelectedLeetCodeDay(day)}
                          replayNonce={0}
                        />
                      </div>

                      {selectedLeetCodeDay && (
                        <DayDetailPanel
                          mode="leetcode"
                          selectedGitHubDay={null}
                          selectedLeetCodeDay={selectedLeetCodeDay}
                          onClose={() => setSelectedLeetCodeDay(null)}
                        />
                      )}
                    </div>

                    {/* Difficulty Ring + Recent Solved List */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
                      <div className="lg:col-span-2">
                        <DifficultyRing
                          total={data.leetcode.totalSolved}
                          easy={data.leetcode.easy}
                          medium={data.leetcode.medium}
                          hard={data.leetcode.hard}
                        />
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 lg:col-span-3">
                        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                          Recent Solved
                        </p>
                        <div className="space-y-2">
                          {data.leetcode.recentSolved.slice(0, 5).map((p, idx) => (
                            <a
                              key={`${p.slug}-${idx}`}
                              href={`https://leetcode.com/problems/${p.slug}/`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2 text-xs transition hover:border-[#f4d1a0]/35 hover:bg-white/[0.04]"
                            >
                              <span className="truncate font-medium text-white group-hover:text-[#f4d1a0] transition-colors">
                                {p.title}
                              </span>
                              <div className="flex shrink-0 items-center gap-2.5">
                                <span
                                  className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                                    DIFFICULTY_PILL[p.difficulty]
                                  }`}
                                >
                                  {p.difficulty}
                                </span>
                                <span className="font-mono text-[10px] text-zinc-500">
                                  {p.time}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
