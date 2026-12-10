"use client";

import React from "react";
import { RollingNumber } from "@/lib/animations";

interface DifficultyRingProps {
  total: number;
  easy: number;
  medium: number;
  hard: number;
}

export function DifficultyRing({ total, easy, medium, hard }: DifficultyRingProps) {
  const sum = Math.max(1, easy + medium + hard);
  const size = 128;
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const easyLen = (easy / sum) * circumference;
  const medLen = (medium / sum) * circumference;
  const hardLen = (hard / sum) * circumference;

  return (
    <div className="grid h-fit w-full max-w-[360px] self-start justify-self-start grid-cols-[112px_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:gap-4 sm:p-4">
      <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={`Solved problems by difficulty: ${easy} easy, ${medium} medium, ${hard} hard`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#34d399"
            strokeWidth={stroke}
            strokeDasharray={`${easyLen} ${circumference}`}
            strokeDashoffset={0}
            strokeLinecap="round"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#f4d1a0"
            strokeWidth={stroke}
            strokeDasharray={`${medLen} ${circumference}`}
            strokeDashoffset={-easyLen}
            strokeLinecap="round"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#fb7185"
            strokeWidth={stroke}
            strokeDasharray={`${hardLen} ${circumference}`}
            strokeDashoffset={-(easyLen + medLen)}
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="text-xl font-bold tracking-tight text-white">
            <RollingNumber value={total} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Solved
          </span>
        </div>
      </div>

      <div className="grid min-w-0 justify-items-end gap-2">
        <DifficultyStat label="Easy" value={easy} color="text-emerald-400" />
        <DifficultyStat label="Medium" value={medium} color="text-amber-400" />
        <DifficultyStat label="Hard" value={hard} color="text-rose-400" />
      </div>
    </div>
  );
}

function DifficultyStat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex w-full max-w-[160px] min-w-0 flex-col items-center rounded-xl border border-white/[0.04] bg-white/[0.06] px-3 py-2 text-center">
      <span className={`text-[11px] font-semibold sm:text-xs ${color}`}>{label}</span>
      <span className="mt-0.5 whitespace-nowrap text-sm font-bold text-white">
        {value}
        <span className="ml-1 text-[10px] font-medium text-zinc-400">
          solved
        </span>
      </span>
    </div>
  );
}
