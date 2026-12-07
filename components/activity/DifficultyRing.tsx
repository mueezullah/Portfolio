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
    <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
      <div className="relative flex h-[128px] w-[128px] shrink-0 items-center justify-center">
        <svg width={size} height={size} className="-rotate-90">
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
          <div className="text-2xl font-bold tracking-tight text-white">
            <RollingNumber value={total} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Solved
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Easy
          </span>
          <span className="font-mono font-semibold text-white">{easy}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#f4d1a0]" />
            Medium
          </span>
          <span className="font-mono font-semibold text-white">{medium}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            Hard
          </span>
          <span className="font-mono font-semibold text-white">{hard}</span>
        </div>
      </div>
    </div>
  );
}
