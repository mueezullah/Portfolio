"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface HeatmapCellData {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface HeatmapGridProps<T extends HeatmapCellData> {
  days: T[];
  unitLabel: string;
  replayNonce: number;
  onReplayCounter?: (count: number | null) => void;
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

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[#161b22] border-white/[0.05] [data-theme='light']:bg-black/[0.06]",
  1: "bg-[#0e4429] border-[#0e4429]/60",
  2: "bg-[#006d32] border-[#006d32]/60",
  3: "bg-[#26a641] border-[#26a641]/60",
  4: "bg-[#39d353] border-[#39d353]/70 shadow-[0_0_8px_rgba(57,211,83,0.4)]",
};

function formatDateDisplay(dateStr: string): string {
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

function HeatmapGridInner<T extends HeatmapCellData>({
  days,
  unitLabel,
  replayNonce,
  onReplayCounter,
}: HeatmapGridProps<T>) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const activeWaveCells = useRef<HTMLButtonElement[]>([]);

  const [tooltip, setTooltip] = useState<{
    date: string;
    count: number;
    x: number;
    y: number;
  } | null>(null);

  // Build 53-week x 7-day matrix
  const { weeks, monthLabels, orderedDays } = useMemo(() => {
    const map = new Map<string, T>();
    for (const d of days) map.set(d.date, d);

    const lastEntry = days[days.length - 1];
    const anchor = lastEntry ? new Date(`${lastEntry.date}T00:00:00`) : new Date();
    const today = new Date();
    const daysUntilSat = 6 - anchor.getDay();
    const endDate = new Date(anchor);
    endDate.setDate(anchor.getDate() + daysUntilSat);

    const totalWeeks = 53;
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate() - (totalWeeks * 7 - 1));

    const calcWeeks: Array<
      Array<{
        w: number;
        d: number;
        dateStr: string;
        count: number;
        level: 0 | 1 | 2 | 3 | 4;
        isFuture: boolean;
        raw: T | null;
      }>
    > = [];
    const calcMonths: Array<{ weekIndex: number; label: string }> = [];
    const flatOrdered: Array<{ dateStr: string; count: number }> = [];
    let lastMonth = -1;

    for (let w = 0; w < totalWeeks; w++) {
      const col: (typeof calcWeeks)[number] = [];
      let monthLabel: string | null = null;

      for (let d = 0; d < 7; d++) {
        const dt = new Date(startDate);
        dt.setDate(startDate.getDate() + w * 7 + d);
        const yyyy = dt.getFullYear();
        const mm = String(dt.getMonth() + 1).padStart(2, "0");
        const dd = String(dt.getDate()).padStart(2, "0");
        const dateStr = `${yyyy}-${mm}-${dd}`;
        const isFuture = dt > today;
        const entry = map.get(dateStr) || null;
        const count = isFuture ? 0 : entry?.count ?? 0;
        const level = isFuture ? 0 : entry?.level ?? 0;

        if (!isFuture && dt.getDate() <= 7 && dt.getMonth() !== lastMonth) {
          monthLabel = MONTH_NAMES[dt.getMonth()];
          lastMonth = dt.getMonth();
        }

        if (!isFuture) {
          flatOrdered.push({ dateStr, count });
        }

        col.push({ w, d, dateStr, count, level, isFuture, raw: entry });
      }

      if (monthLabel) calcMonths.push({ weekIndex: w, label: monthLabel });
      calcWeeks.push(col);
    }

    return { weeks: calcWeeks, monthLabels: calcMonths, orderedDays: flatOrdered };
  }, [days]);

  // Auto-scroll horizontally to the latest week on mobile
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [days]);

  // Entrance animation only when in view
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Replay animation in date order with running counter
  useEffect(() => {
    if (replayNonce === 0) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      const total = orderedDays.reduce((s, d) => s + d.count, 0);
      onReplayCounter?.(total);
      const t = setTimeout(() => onReplayCounter?.(null), 1200);
      return () => clearTimeout(t);
    }

    // Hide all non-future cells briefly, then reveal sequentially
    orderedDays.forEach((d) => {
      const btn = cellRefs.current.get(d.dateStr);
      if (btn) {
        btn.style.opacity = "0.08";
        btn.style.transform = "scale(0.6)";
      }
    });

    let rafId = 0;
    const start = performance.now();
    const duration = 1500;
    let lastRevealed = 0;
    let runningSum = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      const targetIdx = Math.min(
        orderedDays.length,
        Math.max(lastRevealed, Math.floor(progress * orderedDays.length))
      );

      for (let i = lastRevealed; i < targetIdx; i++) {
        const item = orderedDays[i];
        if (!item) continue;
        runningSum += item.count;
        const btn = cellRefs.current.get(item.dateStr);
        if (btn) {
          btn.style.opacity = "";
          btn.style.transform = "";
        }
      }
      lastRevealed = targetIdx;
      onReplayCounter?.(runningSum);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        onReplayCounter?.(null);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      orderedDays.forEach((d) => {
        const btn = cellRefs.current.get(d.dateStr);
        if (btn) {
          btn.style.opacity = "";
          btn.style.transform = "";
        }
      });
      onReplayCounter?.(null);
    };
  }, [replayNonce, orderedDays, onReplayCounter]);

  const clearWave = useCallback(() => {
    for (const cell of activeWaveCells.current) {
      cell.style.transform = "";
      cell.style.zIndex = "";
    }
    activeWaveCells.current = [];
  }, []);

  // Dock-style wave hover via CSS transforms (no React state per frame)
  const applyWave = useCallback(
    (centerW: number, centerD: number) => {
      if (
        typeof window !== "undefined" &&
        (window.matchMedia("(pointer: coarse)").matches ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      ) {
        return;
      }

      clearWave();
      const nextActive: HTMLButtonElement[] = [];

      for (let dw = -2; dw <= 2; dw++) {
        for (let dd = -2; dd <= 2; dd++) {
          const wIdx = centerW + dw;
          const dIdx = centerD + dd;
          const cellData = weeks[wIdx]?.[dIdx];
          if (!cellData || cellData.isFuture) continue;

          const dist = Math.hypot(dw, dd);
          if (dist > 2.2) continue;

          const scale = 1 + Math.max(0, 1 - dist / 2.3) * 0.42;
          const btn = cellRefs.current.get(cellData.dateStr);
          if (btn) {
            btn.style.transform = `scale(${scale.toFixed(3)})`;
            btn.style.zIndex = dist === 0 ? "20" : "10";
            nextActive.push(btn);
          }
        }
      }

      activeWaveCells.current = nextActive;
    },
    [clearWave, weeks]
  );

  return (
    <div ref={gridRef} className="relative w-full">
      <div
        ref={scrollRef}
        onScroll={() => setTooltip(null)}
        onMouseLeave={() => {
          clearWave();
          setTooltip(null);
        }}
        className="overflow-x-auto pb-2 pt-2"
      >
        <div className="inline-flex min-w-[740px] flex-col gap-1 select-none">
          {/* Month labels */}
          <div className="relative mb-1 flex h-4 pl-8 text-[11px] font-mono text-zinc-500">
            {monthLabels.map((m, idx) => (
              <span
                key={`${m.label}-${idx}`}
                className="absolute"
                style={{ left: `${m.weekIndex * 14 + 32}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Day labels */}
            <div className="flex w-7 flex-col gap-[3.5px] pr-1 text-right font-mono text-[9.5px] text-zinc-500">
              <span className="h-[11.5px] opacity-0">Sun</span>
              <span className="h-[11.5px] leading-[11.5px]">Mon</span>
              <span className="h-[11.5px] opacity-0">Tue</span>
              <span className="h-[11.5px] leading-[11.5px]">Wed</span>
              <span className="h-[11.5px] opacity-0">Thu</span>
              <span className="h-[11.5px] leading-[11.5px]">Fri</span>
              <span className="h-[11.5px] opacity-0">Sat</span>
            </div>

            {/* Cells */}
            <div className="flex gap-[3px]">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((day) => (
                      <button
                        key={day.dateStr}
                        type="button"
                        ref={(el) => {
                          if (el) cellRefs.current.set(day.dateStr, el);
                          else cellRefs.current.delete(day.dateStr);
                        }}
                        disabled={day.isFuture}
                        aria-label={`${day.count} ${unitLabel} on ${day.dateStr}`}
                        onMouseEnter={(e) => {
                          if (day.isFuture) return;
                          applyWave(day.w, day.d);
                          const gridRect = gridRef.current?.getBoundingClientRect();
                          if (!gridRect) return;
                          setTooltip({
                            date: day.dateStr,
                            count: day.count,
                            x: e.clientX - gridRect.left + 12,
                            y: e.clientY - gridRect.top - 12,
                          });
                        }}
                        onMouseMove={(e) => {
                          if (day.isFuture) return;
                          const gridRect = gridRef.current?.getBoundingClientRect();
                          if (!gridRect) return;
                          setTooltip((prev) =>
                            prev && prev.date === day.dateStr
                              ? {
                                  ...prev,
                                  x: e.clientX - gridRect.left + 12,
                                  y: e.clientY - gridRect.top - 12,
                                }
                              : {
                                  date: day.dateStr,
                                  count: day.count,
                                  x: e.clientX - gridRect.left + 12,
                                  y: e.clientY - gridRect.top - 12,
                                }
                          );
                        }}
                        className={`relative h-[11.5px] w-[11.5px] rounded-[2.5px] border transition-[transform,opacity,box-shadow] duration-150 will-change-transform ${
                          day.isFuture
                            ? "cursor-default border-transparent bg-white/[0.02] opacity-25"
                            : `cursor-default ${LEVEL_CLASSES[day.level]}`
                        }`}
                      />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hover tooltip */}
      {tooltip && (
        <div
          className="pointer-events-none absolute z-50 -translate-y-full whitespace-nowrap rounded-xl border border-white/15 bg-zinc-950/95 px-3 py-1.5 text-xs text-white shadow-xl backdrop-blur-md"
          style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
        >
          <div className="font-semibold text-[#39d353]">
            {tooltip.count === 0 ? "No" : tooltip.count}{" "}
            {tooltip.count === 1 ? unitLabel.replace(/s$/, "") : unitLabel}
          </div>
          <div className="font-mono text-[10px] text-zinc-400">
            {formatDateDisplay(tooltip.date)}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-3 flex items-center justify-end text-[11px] text-zinc-500">
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className={`inline-block h-[10px] w-[10px] rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

export const HeatmapGrid = React.memo(HeatmapGridInner) as typeof HeatmapGridInner;
