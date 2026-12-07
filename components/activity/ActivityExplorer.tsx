"use client";

import React, { useMemo, useState } from "react";
import { FiArrowLeft, FiGitCommit, FiExternalLink } from "react-icons/fi";
import type { ActivityPayload } from "@/lib/activity/types";

interface ActivityExplorerProps {
  data: ActivityPayload;
  activeTab: "github" | "leetcode";
  selectedYear: string;
  onClose: () => void;
}

export function ActivityExplorer({
  data,
  activeTab,
  selectedYear,
  onClose,
}: ActivityExplorerProps) {
  const [monthFilter, setMonthFilter] = useState<string>("all");
  const [repoFilter, setRepoFilter] = useState<string>("all");
  const [langFilter, setLangFilter] = useState<string>("all");

  const yearData =
    data.github.years[selectedYear] || data.github.years[data.github.availableYears[0]];

  const months = useMemo(() => {
    const sourceDays = activeTab === "github" ? yearData.days : data.leetcode.days;
    const set = new Set<string>();
    sourceDays.forEach((d) => set.add(d.date.slice(0, 7)));
    return Array.from(set).sort().reverse();
  }, [activeTab, yearData.days, data.leetcode.days]);

  const repos = useMemo(() => {
    const set = new Set<string>();
    data.github.pinnedRepos.forEach((r) => set.add(r.name));
    yearData.days.forEach((d) => d.commits?.forEach((c) => set.add(c.repo)));
    Object.values(yearData.monthTopRepos).forEach((list) =>
      list.forEach((r) => set.add(r.repo))
    );
    return Array.from(set);
  }, [data.github.pinnedRepos, yearData]);

  const languages = useMemo(
    () => data.github.languages.map((l) => l.name),
    [data.github.languages]
  );

  const filteredGitHubDays = useMemo(() => {
    return yearData.days
      .filter((d) => d.count > 0)
      .filter((d) => (monthFilter === "all" ? true : d.date.startsWith(monthFilter)))
      .filter((d) => {
        if (repoFilter === "all" && langFilter === "all") return true;
        const commits = d.commits || [];
        if (commits.length > 0) {
          return commits.some(
            (c) =>
              (repoFilter === "all" || c.repo === repoFilter) &&
              (langFilter === "all" || c.language === langFilter)
          );
        }
        const monthRepos = yearData.monthTopRepos[d.date.slice(0, 7)] || [];
        return monthRepos.some(
          (r) =>
            (repoFilter === "all" || r.repo === repoFilter) &&
            (langFilter === "all" || r.language === langFilter)
        );
      })
      .slice()
      .reverse()
      .slice(0, 40);
  }, [yearData, monthFilter, repoFilter, langFilter]);

  const filteredLeetCodeDays = useMemo(() => {
    return data.leetcode.days
      .filter((d) => d.count > 0)
      .filter((d) => (monthFilter === "all" ? true : d.date.startsWith(monthFilter)))
      .slice()
      .reverse()
      .slice(0, 40);
  }, [data.leetcode.days, monthFilter]);

  return (
    <div className="flex h-full flex-col gap-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-[#f4d1a0]/50 hover:text-[#f4d1a0]"
          >
            <FiArrowLeft size={14} />
            Back
          </button>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#f4d1a0]">
              Activity Explorer
            </p>
            <h3 className="text-lg font-semibold text-white">
              {activeTab === "github"
                ? `GitHub (${yearData.label})`
                : "LeetCode Submissions"}
            </h3>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            aria-label="Filter by month"
            className="rounded-full border border-white/15 bg-[#121315] px-3 py-1.5 text-xs text-white outline-none focus:border-[#f4d1a0]"
          >
            <option value="all">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          {activeTab === "github" && (
            <>
              <select
                value={repoFilter}
                onChange={(e) => setRepoFilter(e.target.value)}
                aria-label="Filter by repository"
                className="rounded-full border border-white/15 bg-[#121315] px-3 py-1.5 text-xs text-white outline-none focus:border-[#f4d1a0]"
              >
                <option value="all">All Repos</option>
                {repos.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                aria-label="Filter by language"
                className="rounded-full border border-white/15 bg-[#121315] px-3 py-1.5 text-xs text-white outline-none focus:border-[#f4d1a0]"
              >
                <option value="all">All Languages</option>
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto pr-1 md:grid-cols-2 lg:grid-cols-3">
        {activeTab === "github"
          ? filteredGitHubDays.map((d) => (
              <div
                key={d.date}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#f4d1a0]">
                    {d.date}
                  </span>
                  <span className="rounded-full bg-[#f4d1a0]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#f4d1a0]">
                    {d.count} commits
                  </span>
                </div>
                <div className="mt-3 space-y-1.5">
                  {d.commits && d.commits.length > 0 ? (
                    d.commits.map((c, idx) => (
                      <div key={idx} className="text-xs text-zinc-300">
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                          <FiGitCommit size={11} />
                          {c.repo}
                        </span>
                        <p className="truncate text-zinc-300">{c.message}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-zinc-400">
                      Active day across{" "}
                      {(yearData.monthTopRepos[d.date.slice(0, 7)] || [])
                        .slice(0, 2)
                        .map((r) => r.repo)
                        .join(", ") || "repositories"}
                      .
                    </p>
                  )}
                </div>
              </div>
            ))
          : filteredLeetCodeDays.map((d) => (
              <div
                key={d.date}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#f4d1a0]">
                    {d.date}
                  </span>
                  <span className="rounded-full bg-[#f4d1a0]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#f4d1a0]">
                    {d.count} solved
                  </span>
                </div>
                <div className="mt-3 space-y-1.5">
                  {d.problems && d.problems.length > 0 ? (
                    d.problems.map((p, idx) => (
                      <a
                        key={idx}
                        href={`https://leetcode.com/problems/${p.slug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between text-xs text-zinc-300 hover:text-[#f4d1a0]"
                      >
                        <span className="truncate">{p.title}</span>
                        <FiExternalLink size={11} className="shrink-0" />
                      </a>
                    ))
                  ) : (
                    <p className="text-xs text-zinc-400">
                      {d.count} accepted submissions.
                    </p>
                  )}
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
