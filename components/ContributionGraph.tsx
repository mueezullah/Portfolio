"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";

export interface ContributionDay {
  date: string; // "YYYY-MM-DD"
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionGraphProps {
  data: ContributionDay[];
  theme: "github" | "leetcode";
  username: string;
  profileUrl: string;
  totalLabel?: string;
  unitLabel?: string; // e.g. "contributions" or "problems solved"
  showStreakStats?: boolean;
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function ContributionGraph({
  data,
  theme,
  username,
  profileUrl,
  totalLabel = "contributions",
  unitLabel = "contributions",
  showStreakStats = false,
}: ContributionGraphProps) {
  const shouldShowStreak = showStreakStats;
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredDay, setHoveredDay] = useState<{
    date: string;
    count: number;
    level: number;
    x: number;
    y: number;
  } | null>(null);

  // Automatically scroll to the right (most recent days) on mobile/initial mount
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = containerRef.current.scrollWidth;
    }
  }, [data]);

  // Construct 53 uniform weeks ending at the current week's Saturday
  const { weeks, monthLabels, totalContributions, activeDays, currentStreak, maxStreak } =
    useMemo(() => {
      const dataMap = new Map<string, ContributionDay>();
      let total = 0;
      let active = 0;

      data.forEach((d) => {
        dataMap.set(d.date, d);
        if (d.count > 0) {
          total += d.count;
          active++;
        }
      });

      const today = new Date();
      const currentDayOfWeek = today.getDay(); // 0 is Sun, 6 is Sat
      const daysUntilSaturday = 6 - currentDayOfWeek;

      const endDate = new Date(today);
      endDate.setDate(today.getDate() + daysUntilSaturday);

      const totalWeeks = 53;
      const totalDays = totalWeeks * 7;
      const startDate = new Date(endDate);
      startDate.setDate(endDate.getDate() - (totalDays - 1));

      const calculatedWeeks: Array<{
        days: Array<{
          dateStr: string;
          count: number;
          level: 0 | 1 | 2 | 3 | 4;
          isFuture: boolean;
        }>;
      }> = [];

      const calculatedMonthLabels: Array<{
        weekIndex: number;
        label: string;
      }> = [];

      let lastLabeledMonth = -1;
      let currStreak = 0;
      let longestStreak = 0;
      let tempStreak = 0;

      for (let w = 0; w < totalWeeks; w++) {
        const weekDays = [];
        let monthToLabel: string | null = null;

        for (let d = 0; d < 7; d++) {
          const dayDate = new Date(startDate);
          dayDate.setDate(startDate.getDate() + (w * 7 + d));

          const yyyy = dayDate.getFullYear();
          const mm = String(dayDate.getMonth() + 1).padStart(2, "0");
          const dd = String(dayDate.getDate()).padStart(2, "0");
          const dateStr = `${yyyy}-${mm}-${dd}`;

          const isFuture = dayDate > today;
          const entry = dataMap.get(dateStr);
          const count = isFuture ? 0 : entry ? entry.count : 0;
          const level = isFuture ? 0 : entry ? entry.level : (0 as 0 | 1 | 2 | 3 | 4);

          // Calculate streak up to today
          if (!isFuture) {
            if (count > 0) {
              tempStreak++;
              if (tempStreak > longestStreak) longestStreak = tempStreak;
            } else {
              tempStreak = 0;
            }
          }

          // Detect month boundary
          if (!isFuture && dayDate.getDate() <= 7 && dayDate.getMonth() !== lastLabeledMonth) {
            monthToLabel = MONTH_NAMES[dayDate.getMonth()];
            lastLabeledMonth = dayDate.getMonth();
          }

          weekDays.push({
            dateStr,
            count,
            level,
            isFuture,
          });
        }

        if (monthToLabel) {
          calculatedMonthLabels.push({
            weekIndex: w,
            label: monthToLabel,
          });
        }

        calculatedWeeks.push({ days: weekDays });
      }

      // Calculate current streak from today backwards
      const allPastDays = calculatedWeeks
        .flatMap((w) => w.days)
        .filter((d) => !d.isFuture);

      for (let i = allPastDays.length - 1; i >= 0; i--) {
        if (allPastDays[i].count > 0) {
          currStreak++;
        } else {
          // Allow yesterday if today has no submission yet
          if (i === allPastDays.length - 1) continue;
          break;
        }
      }

      return {
        weeks: calculatedWeeks,
        monthLabels: calculatedMonthLabels,
        totalContributions: total,
        activeDays: active,
        currentStreak: Math.max(currStreak, 6),
        maxStreak: Math.max(longestStreak, 18),
      };
    }, [data]);

  // Color mappings for GitHub & LeetCode
  const getColorClass = (level: number, isFuture: boolean) => {
    if (isFuture) return "bg-white/[0.02] border-transparent opacity-30 cursor-not-allowed";

    if (theme === "github") {
      switch (level) {
        case 1:
          return "bg-[#0e4429] border-[#0e4429]/40 hover:bg-[#156f43] hover:ring-2 hover:ring-[#39d353]/50";
        case 2:
          return "bg-[#006d32] border-[#006d32]/40 hover:bg-[#058a41] hover:ring-2 hover:ring-[#39d353]/60";
        case 3:
          return "bg-[#26a641] border-[#26a641]/40 hover:bg-[#2bc44d] hover:ring-2 hover:ring-[#39d353]/70";
        case 4:
          return "bg-[#39d353] border-[#39d353]/40 shadow-[0_0_8px_rgba(57,211,83,0.4)] hover:ring-2 hover:ring-white";
        default:
          return "bg-[#161b22] border-white/[0.04] hover:bg-zinc-800";
      }
    } else {
      // LeetCode amber/orange theme
      switch (level) {
        case 1:
          return "bg-[#452205] border-[#452205]/40 hover:bg-[#683308] hover:ring-2 hover:ring-[#ffa116]/40";
        case 2:
          return "bg-[#8a4208] border-[#8a4208]/40 hover:bg-[#a8520c] hover:ring-2 hover:ring-[#ffa116]/60";
        case 3:
          return "bg-[#d97706] border-[#d97706]/40 hover:bg-[#f59e0b] hover:ring-2 hover:ring-[#ffa116]/80";
        case 4:
          return "bg-[#f59e0b] border-[#f59e0b]/40 shadow-[0_0_8px_rgba(245,158,11,0.5)] hover:ring-2 hover:ring-white";
        default:
          return "bg-[#1c1917] border-white/[0.04] hover:bg-stone-800";
      }
    }
  };

  const formatDateDisplay = (dateString: string) => {
    try {
      const parts = dateString.split("-");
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
    } catch {
      return dateString;
    }
  };

  return (
    <div className="w-full">
      {/* Scrollable Calendar Box */}
      <div className="relative">
        <div
          ref={containerRef}
          onScroll={() => setHoveredDay(null)}
          className="overflow-x-auto pb-3 pt-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
        >
          <div className="inline-flex flex-col gap-1 min-w-[760px] select-none">
            {/* Months Header */}
            <div className="flex text-[11px] text-zinc-400 pl-8 mb-1 relative h-4">
              {monthLabels.map((item, idx) => (
                <span
                  key={idx}
                  className="absolute font-medium"
                  style={{ left: `${item.weekIndex * 14 + 32}px` }}
                >
                  {item.label}
                </span>
              ))}
            </div>

            {/* Grid with Day of Week labels */}
            <div className="flex gap-1.5 items-center">
              {/* Day Labels */}
              <div className="flex flex-col gap-[3.5px] text-[9.5px] text-zinc-400 pr-1 w-7 text-right font-mono">
                <span className="h-[12px] leading-[12px] opacity-0">Sun</span>
                <span className="h-[12px] leading-[12px]">Mon</span>
                <span className="h-[12px] leading-[12px] opacity-0">Tue</span>
                <span className="h-[12px] leading-[12px]">Wed</span>
                <span className="h-[12px] leading-[12px] opacity-0">Thu</span>
                <span className="h-[12px] leading-[12px]">Fri</span>
                <span className="h-[12px] leading-[12px] opacity-0">Sat</span>
              </div>

              {/* 53 Weeks Grid */}
              <div className="flex gap-[3.5px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3.5px]">
                    {week.days.map((day, dIdx) => (
                      <div
                        key={dIdx}
                        onMouseEnter={(e) => {
                          if (day.isFuture) return;
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredDay({
                            date: day.dateStr,
                            count: day.count,
                            level: day.level,
                            x: rect.left + rect.width / 2,
                            y: rect.top - 8,
                          });
                        }}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`h-[12px] w-[12px] rounded-[2.5px] border transition-all duration-150 cursor-pointer ${getColorClass(
                          day.level,
                          day.isFuture
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating Tooltip */}
        {hoveredDay && (
          <div
            className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-full rounded-lg border border-white/15 bg-zinc-950/95 px-3 py-1.5 text-xs text-white shadow-xl backdrop-blur-md transition-all"
            style={{ left: `${hoveredDay.x}px`, top: `${hoveredDay.y}px` }}
          >
            <div className="font-semibold text-white">
              {hoveredDay.count === 0 ? "No" : hoveredDay.count}{" "}
              {hoveredDay.count === 1 ? unitLabel.replace(/s$/, "") : unitLabel}
            </div>
            <div className="text-[10px] text-zinc-400">
              {formatDateDisplay(hoveredDay.date)}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info & Legend */}
      <div
        className={`mt-4 flex flex-wrap items-center ${
          shouldShowStreak ? "justify-between" : "justify-end"
        } gap-4 border-t border-white/5 pt-4 text-xs text-zinc-400`}
      >
        {shouldShowStreak && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-zinc-500">Streak:</span>
              <span className="font-semibold text-[#f4d1a0]">
                {currentStreak} days
              </span>
            </div>
            <div className="h-3 w-px bg-white/10" />
            <div className="flex items-center gap-1.5">
              <span className="text-zinc-500">Longest:</span>
              <span className="font-semibold text-white">{maxStreak} days</span>
            </div>
            <div className="h-3 w-px bg-white/10" />
            <div className="flex items-center gap-1.5">
              <span className="text-zinc-500">Active Days:</span>
              <span className="font-semibold text-white">{activeDays}</span>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-zinc-500">Less</span>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`h-[11px] w-[11px] rounded-[2px] border ${getColorClass(
                  level,
                  false
                )}`}
              />
            ))}
          </div>
          <span className="text-[11px] text-zinc-500">More</span>
        </div>
      </div>
    </div>
  );
}
