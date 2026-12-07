"use client";

import React from "react";
import { FiX, FiGitCommit, FiExternalLink, FiFolder } from "react-icons/fi";
import type { GitHubDay, LeetCodeDay, MonthRepoSummary } from "@/lib/activity/types";

interface DayDetailPanelProps {
  mode: "github" | "leetcode";
  selectedGitHubDay: GitHubDay | null;
  selectedLeetCodeDay: LeetCodeDay | null;
  monthTopRepos?: Record<string, MonthRepoSummary[]>;
  onClose: () => void;
}

const DIFFICULTY_BADGE: Record<string, string> = {
  Easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  Medium: "border-[#f4d1a0]/35 bg-[#f4d1a0]/10 text-[#f4d1a0]",
  Hard: "border-rose-500/30 bg-rose-500/10 text-rose-400",
};

function formatHeadingDate(dateStr: string) {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const d = new Date(
    parseInt(parts[0], 10),
    parseInt(parts[1], 10) - 1,
    parseInt(parts[2], 10)
  );
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function DayDetailPanel({
  mode,
  selectedGitHubDay,
  selectedLeetCodeDay,
  monthTopRepos = {},
  onClose,
}: DayDetailPanelProps) {
  const day = mode === "github" ? selectedGitHubDay : selectedLeetCodeDay;
  if (!day) return null;

  const monthKey = day.date.slice(0, 7);
  const topRepos = monthTopRepos[monthKey] || [];

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between border-b border-white/10 pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#f4d1a0]">
            {mode === "github" ? "GitHub Day Log" : "LeetCode Day Log"}
          </p>
          <h4 className="mt-1 text-sm font-semibold text-white">
            {formatHeadingDate(day.date)}
          </h4>
          <p className="mt-0.5 text-xs text-zinc-400">
            {day.count} {mode === "github" ? "contributions" : "submissions"}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close day details"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition hover:border-white/25 hover:text-white"
        >
          <FiX size={14} />
        </button>
      </div>

      <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto pr-1">
        {mode === "github" && selectedGitHubDay ? (
          selectedGitHubDay.commits && selectedGitHubDay.commits.length > 0 ? (
            selectedGitHubDay.commits.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/8 bg-white/[0.03] p-3"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#f4d1a0]">
                    <FiGitCommit size={12} />
                    {c.repo}
                  </span>
                  <span className="font-mono text-zinc-500">{c.time}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  {c.message}
                </p>
              </div>
            ))
          ) : (
            <div className="space-y-3">
              <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-xs text-zinc-400">
                {selectedGitHubDay.count > 0
                  ? `${selectedGitHubDay.count} contributions recorded. Detailed commit logs are archived for older dates.`
                  : "No contributions recorded on this day."}
              </div>
              {topRepos.length > 0 && (
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Top Repos That Month
                  </p>
                  <div className="space-y-1.5">
                    {topRepos.map((r) => (
                      <div
                        key={r.repo}
                        className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-xs"
                      >
                        <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                          <FiFolder size={12} className="text-[#f4d1a0]" />
                          {r.repo}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {r.commits} commits
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        ) : mode === "leetcode" && selectedLeetCodeDay ? (
          selectedLeetCodeDay.problems && selectedLeetCodeDay.problems.length > 0 ? (
            selectedLeetCodeDay.problems.map((p, idx) => (
              <a
                key={`${p.slug}-${idx}`}
                href={`https://leetcode.com/problems/${p.slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-white/8 bg-white/[0.03] p-3 transition hover:border-[#f4d1a0]/35 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-white group-hover:text-[#f4d1a0] transition-colors">
                    {p.title}
                  </span>
                  <FiExternalLink size={12} className="shrink-0 text-zinc-500 group-hover:text-[#f4d1a0]" />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      DIFFICULTY_BADGE[p.difficulty]
                    }`}
                  >
                    {p.difficulty}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">{p.time}</span>
                </div>
              </a>
            ))
          ) : (
            <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-xs text-zinc-400">
              {selectedLeetCodeDay.count > 0
                ? `${selectedLeetCodeDay.count} submission${selectedLeetCodeDay.count === 1 ? "" : "s"} recorded on this day.`
                : "No submissions recorded on this day."}
            </div>
          )
        ) : null}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop side panel */}
      <aside className="hidden md:flex md:w-72 lg:w-80 shrink-0 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
        {content}
      </aside>

      {/* Mobile bottom sheet */}
      <div className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-xs md:hidden" onClick={onClose}>
        <div
          className="w-full max-h-[75vh] overflow-y-auto rounded-t-[24px] border-t border-white/15 bg-[#121315] p-5 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
          {content}
        </div>
      </div>
    </>
  );
}
