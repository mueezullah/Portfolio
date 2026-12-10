"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import {
  FiGithub,
  FiLinkedin,
  FiPlay,
  FiRefreshCw,
} from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { RollingNumber } from "@/lib/animations";
import { generateFallbackActivity } from "@/lib/activity/fallback";
import type { ActivityPayload } from "@/lib/activity/types";
import { HeatmapGrid } from "@/components/activity/HeatmapGrid";

export function ActivitySection() {
  const [data, setData] = useState<ActivityPayload>(() => generateFallbackActivity());
  const [activeTab, setActiveTab] = useState<"github" | "leetcode">("github");
  const [selectedYear, setSelectedYear] = useState<string>("last");
  const [replayNonce, setReplayNonce] = useState(0);
  const [replayCount, setReplayCount] = useState<number | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const tabContentRef = useRef<HTMLDivElement | null>(null);

  const loadActivity = useCallback(async (forceRefresh = false) => {
    try {
      const res = await fetch(
        forceRefresh ? "/api/activity?refresh=1" : "/api/activity",
        { cache: forceRefresh ? "no-store" : "default" }
      );
      if (res.ok) {
        const json = (await res.json()) as ActivityPayload;
        if (json?.github && json?.leetcode) {
          setData(json);
          return;
        }
      }
    } catch {
      // fallback to static cached JSON
    }

    if (forceRefresh) return;

    try {
      const staticRes = await fetch("/data/activity-cache.json");
      if (staticRes.ok) {
        const json = (await staticRes.json()) as ActivityPayload;
        if (json?.github && json?.leetcode) {
          setData(json);
        }
      }
    } catch {
      // keep deterministic fallback
    }
  }, []);

  // Fetch cached JSON from server endpoint on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/activity", { cache: "default" });
        if (res.ok) {
          const json = (await res.json()) as ActivityPayload;
          if (!cancelled && json?.github && json?.leetcode) {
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
          if (!cancelled && json?.github && json?.leetcode) {
            setData(json);
          }
        }
      } catch {
        // keep deterministic fallback
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleRefresh = useCallback(async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      await loadActivity(true);
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing, loadActivity]);

  // Shared-element tab morph (fade + subtle scale, no slide-in)
  useEffect(() => {
    const el = tabContentRef.current;
    if (!el) return;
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
  }, [activeTab]);

  const currentYearData = useMemo(() => {
    return (
      data.github.years[selectedYear] ||
      data.github.years[data.github.availableYears[0]]
    );
  }, [data.github, selectedYear]);

  const handleTabSwitch = (tab: "github" | "leetcode") => {
    if (tab === activeTab) return;
    setReplayNonce(0);
    setReplayCount(null);
    setActiveTab(tab);
  };

  return (
    <section
      id="activity"
      className="relative px-4 py-10 sm:px-6 md:px-10 md:py-12 lg:px-16 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 md:mb-10 flex w-full select-none flex-col items-center justify-center">
          <div className="projects-name-container w-full overflow-hidden">
            <h2
              className="whitespace-nowrap text-center font-outfit text-[7.4vw] font-black uppercase leading-none tracking-[-0.05em] text-white lg:text-[clamp(3.5rem,7.2vw,6.8rem)]"
            >
              Developer Console
            </h2>
          </div>
        </div>

        {/* Main Developer Console Card */}
        <div className="developer-console-card relative overflow-hidden rounded-[28px] border border-white/10 bg-[#121315]/90 p-5 backdrop-blur-xl transition-colors duration-300 hover:border-white/20 sm:p-7 md:p-8">
          <div className="relative z-10 flex flex-col gap-5">
            {/* Platform Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div
                className="inline-flex items-center gap-1 rounded-xl border px-2 py-1.5 backdrop-blur-md transition-all duration-300"
                style={{
                  borderColor: "rgba(255,255,255,0.1)",
                  backgroundColor: "rgba(15,15,15,0.75)",
                }}
              >
                <button
                  type="button"
                  onClick={() => handleTabSwitch("github")}
                  aria-pressed={activeTab === "github"}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-bold tracking-[-0.01em] transition-all duration-300 cursor-pointer ${
                    activeTab === "github"
                      ? "bg-[#f4d1a0] text-[#1D1D1D]"
                      : "text-zinc-300 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <FiGithub size={14} />
                  GitHub
                </button>
                <button
                  type="button"
                  onClick={() => handleTabSwitch("leetcode")}
                  aria-pressed={activeTab === "leetcode"}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-bold tracking-[-0.01em] transition-all duration-300 cursor-pointer ${
                    activeTab === "leetcode"
                      ? "bg-[#f4d1a0] text-[#1D1D1D]"
                      : "text-zinc-300 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <SiLeetcode size={14} />
                  LeetCode
                </button>
              </div>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={isRefreshing}
                aria-label="Refresh GitHub and LeetCode activity"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-[#f4d1a0]/45 hover:text-[#f4d1a0] disabled:opacity-60 cursor-pointer"
              >
                <FiRefreshCw
                  size={12}
                  className={isRefreshing ? "animate-spin text-[#f4d1a0]" : ""}
                />
                <span>{isRefreshing ? "Refreshing..." : "Refresh"}</span>
              </button>
            </div>

            {/* Profile + Heatmap */}
            <div className="space-y-5">
              <div className="grid items-center gap-5 md:grid-cols-[minmax(220px,0.78fr)_minmax(0,1.22fr)] lg:grid-cols-[260px_minmax(0,1fr)]">
                <aside
                  aria-label="Selected activity profile"
                  className="flex h-full flex-col gap-5 bg-transparent p-1"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border border-white/15 bg-white/5">
                      <Image
                        src="/Mueez.jpeg"
                        alt="Mueez Ullah"
                        width={224}
                        height={224}
                        className="h-full w-full object-cover object-top scale-[1.7] origin-[50%_14%]"
                      />
                    </div>

                    <h3 className="mt-4 font-outfit text-xl font-bold tracking-tight text-white">
                      Mueez Ullah
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-xs text-zinc-400">
                      @{activeTab === "github" ? data.github.username : data.leetcode.username}
                    </p>
                    <p className="mt-3 text-sm text-zinc-300">I Only Code ;)</p>
                  </div>

                  <div className="flex flex-col items-center gap-2.5 border-t border-white/10 pt-4 text-sm">
                    <a
                      href={data.github.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-zinc-300 transition hover:text-[#f4d1a0]"
                    >
                      <FiGithub size={15} className="shrink-0 text-zinc-400" />
                      <span className="truncate">{data.github.username}</span>
                    </a>
                    <a
                      href="https://linkedin.com/in/mueezullah"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-zinc-300 transition hover:text-[#f4d1a0]"
                    >
                      <FiLinkedin size={15} className="shrink-0 text-zinc-400" />
                      <span className="truncate">mueezullah</span>
                    </a>
                    <a
                      href={data.leetcode.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-zinc-300 transition hover:text-[#f4d1a0]"
                    >
                      <SiLeetcode size={15} className="shrink-0 text-zinc-400" />
                      <span className="truncate">{data.leetcode.username}</span>
                    </a>
                  </div>
                </aside>

                <div ref={tabContentRef} className="grid min-w-0 content-center gap-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
                    <div className="mb-4 flex min-h-[34px] flex-wrap items-center justify-between gap-3">
                      <p className="text-sm text-zinc-400">
                        <span className="font-outfit text-lg font-bold text-white">
                          <RollingNumber
                            value={
                              activeTab === "github"
                                ? currentYearData.total
                                : data.leetcode.totalSolved
                            }
                          />
                        </span>{" "}
                        {activeTab === "github" ? "Contributions" : "Problems solved"}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        {activeTab === "github" && (
                          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-0.5">
                            {data.github.availableYears.map((yKey) => {
                              const yr = data.github.years[yKey];
                              return (
                                <button
                                  key={yKey}
                                  type="button"
                                  onClick={() => setSelectedYear(yKey)}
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
                        )}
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

                    <div className="mx-auto w-fit max-w-full min-w-0">
                      <HeatmapGrid
                        days={
                          activeTab === "github"
                            ? currentYearData.days
                            : data.leetcode.days
                        }
                        unitLabel={
                          activeTab === "github" ? "contributions" : "submissions"
                        }
                        replayNonce={replayNonce}
                        onReplayCounter={setReplayCount}
                      />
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
