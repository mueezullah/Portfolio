import type {
  ActivityPayload,
  CommitItem,
  Difficulty,
  GitHubDay,
  GitHubYearData,
  LeetCodeDay,
  MonthRepoSummary,
  SolvedProblem,
} from "./types";

const REPO_POOL = [
  { name: "Final-Portfolio-Nextjs", language: "TypeScript" },
  { name: "SaaS-Analytics-Dashboard", language: "TypeScript" },
  { name: "Cloud-Task-Orchestrator", language: "Node.js" },
  { name: "DSA-Problem-Vault", language: "C++" },
  { name: "FinTech-API-Gateway", language: "Python" },
];

const COMMIT_MESSAGES = [
  "feat: optimize scroll trigger choreography and layout",
  "fix: resolve edge case in server-side cache revalidation",
  "refactor: extract shared heatmap grid and tooltip logic",
  "perf: reduce paint overhead on hover interactions",
  "chore: update dependencies and tighten TypeScript types",
  "feat: add responsive bottom sheet for mobile day view",
  "style: refine glass card borders and light mode contrast",
];

const LEETCODE_POOL: Array<{ title: string; slug: string; difficulty: Difficulty }> = [
  { title: "LRU Cache", slug: "lru-cache", difficulty: "Medium" },
  { title: "Merge K Sorted Lists", slug: "merge-k-sorted-lists", difficulty: "Hard" },
  { title: "Binary Tree Level Order Traversal", slug: "binary-tree-level-order-traversal", difficulty: "Medium" },
  { title: "Two Sum", slug: "two-sum", difficulty: "Easy" },
  { title: "Word Ladder", slug: "word-ladder", difficulty: "Hard" },
  { title: "Course Schedule II", slug: "course-schedule-ii", difficulty: "Medium" },
  { title: "Valid Parentheses", slug: "valid-parentheses", difficulty: "Easy" },
  { title: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", difficulty: "Medium" },
  { title: "Trapping Rain Water", slug: "trapping-rain-water", difficulty: "Hard" },
  { title: "Maximum Subarray", slug: "maximum-subarray", difficulty: "Easy" },
];

function formatDateISO(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function buildGitHubYearFallback(
  yearKey: string,
  label: string,
  anchorEnd: Date,
  daysCount = 371
): GitHubYearData {
  const days: GitHubDay[] = [];
  const monthRepoCounts: Record<string, Record<string, { commits: number; language: string }>> = {};
  const today = new Date();
  const cutoffRecent = new Date(today);
  cutoffRecent.setDate(today.getDate() - 45);

  let tempStreak = 0;
  let longestStreak = 0;
  let total = 0;

  for (let i = daysCount - 1; i >= 0; i--) {
    const d = new Date(anchorEnd);
    d.setDate(anchorEnd.getDate() - i);
    const dateStr = formatDateISO(d);
    const monthKey = dateStr.slice(0, 7);
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    const seed =
      (d.getFullYear() * 1009 + (d.getMonth() + 1) * 37 + d.getDate() * 13) % 100;

    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;

    if (!isWeekend && seed > 28) {
      if (seed > 88) {
        count = 6 + (seed % 5);
        level = 4;
      } else if (seed > 68) {
        count = 4 + (seed % 3);
        level = 3;
      } else if (seed > 46) {
        count = 2 + (seed % 2);
        level = 2;
      } else {
        count = 1;
        level = 1;
      }
    } else if (isWeekend && seed > 64) {
      count = 1 + (seed % 3);
      level = count > 2 ? 2 : 1;
    }

    if (count > 0) {
      tempStreak++;
      if (tempStreak > longestStreak) longestStreak = tempStreak;
      const repo = REPO_POOL[(d.getDate() + d.getMonth()) % REPO_POOL.length];
      if (!monthRepoCounts[monthKey]) monthRepoCounts[monthKey] = {};
      if (!monthRepoCounts[monthKey][repo.name]) {
        monthRepoCounts[monthKey][repo.name] = { commits: 0, language: repo.language };
      }
      monthRepoCounts[monthKey][repo.name].commits += count;
    } else {
      tempStreak = 0;
    }

    total += count;

    let commits: CommitItem[] | undefined;
    if (count > 0 && d >= cutoffRecent && d <= today) {
      const sampleCount = Math.min(count, 4);
      commits = Array.from({ length: sampleCount }, (_, idx) => {
        const repo = REPO_POOL[(d.getDate() + idx) % REPO_POOL.length];
        const msg = COMMIT_MESSAGES[(d.getDate() + idx * 3) % COMMIT_MESSAGES.length];
        const hour = 10 + ((idx * 3 + d.getDate()) % 11);
        const min = String((idx * 17 + d.getDate() * 7) % 60).padStart(2, "0");
        return {
          repo: repo.name,
          message: msg,
          time: `${hour}:${min}`,
          language: repo.language,
        };
      });
    }

    days.push({ date: dateStr, count, level, ...(commits ? { commits } : {}) });
  }

  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) streak++;
    else if (i === days.length - 1) continue;
    else break;
  }

  const monthTopRepos: Record<string, MonthRepoSummary[]> = {};
  for (const [mKey, repos] of Object.entries(monthRepoCounts)) {
    monthTopRepos[mKey] = Object.entries(repos)
      .map(([repo, info]) => ({ repo, commits: info.commits, language: info.language }))
      .sort((a, b) => b.commits - a.commits)
      .slice(0, 4);
  }

  return {
    year: yearKey,
    label,
    total,
    streak: Math.max(streak, 6),
    longestStreak: Math.max(longestStreak, 18),
    days,
    monthTopRepos,
  };
}

export function generateFallbackActivity(): ActivityPayload {
  const today = new Date();
  const currentYear = today.getFullYear();
  const prevYear1 = currentYear - 1;
  const prevYear2 = currentYear - 2;

  const last12 = buildGitHubYearFallback("last", "Last 12m", today, 371);
  const y1 = buildGitHubYearFallback(
    String(prevYear1),
    String(prevYear1),
    new Date(prevYear1, 11, 31),
    365
  );
  const y2 = buildGitHubYearFallback(
    String(prevYear2),
    String(prevYear2),
    new Date(prevYear2, 11, 31),
    365
  );

  // LeetCode fallback
  const lcDays: LeetCodeDay[] = [];
  let lcTempStreak = 0;
  let lcLongest = 0;
  let lcActive = 0;
  const cutoffRecent = new Date(today);
  cutoffRecent.setDate(today.getDate() - 45);

  for (let i = 370; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = formatDateISO(d);
    const seed =
      (d.getFullYear() * 709 + (d.getMonth() + 1) * 41 + d.getDate() * 11) % 100;

    let count = 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (seed > 64) {
      if (seed > 92) {
        count = 5;
        level = 4;
      } else if (seed > 80) {
        count = 3;
        level = 3;
      } else if (seed > 70) {
        count = 2;
        level = 2;
      } else {
        count = 1;
        level = 1;
      }
      lcActive++;
      lcTempStreak++;
      if (lcTempStreak > lcLongest) lcLongest = lcTempStreak;
    } else {
      lcTempStreak = 0;
    }

    let problems: SolvedProblem[] | undefined;
    if (count > 0 && d >= cutoffRecent) {
      problems = Array.from({ length: Math.min(count, 3) }, (_, idx) => {
        const p = LEETCODE_POOL[(d.getDate() + idx * 2) % LEETCODE_POOL.length];
        return {
          ...p,
          time: `${14 + idx * 2}:${String((d.getDate() * 11 + idx * 9) % 60).padStart(2, "0")}`,
        };
      });
    }

    lcDays.push({ date: dateStr, count, level, ...(problems ? { problems } : {}) });
  }

  let lcStreak = 0;
  for (let i = lcDays.length - 1; i >= 0; i--) {
    if (lcDays[i].count > 0) lcStreak++;
    else if (i === lcDays.length - 1) continue;
    else break;
  }

  const recentSolved: SolvedProblem[] = LEETCODE_POOL.slice(0, 6).map((p, idx) => ({
    ...p,
    time: idx === 0 ? "2h ago" : idx === 1 ? "1d ago" : `${idx + 1}d ago`,
  }));

  return {
    syncedAt: new Date().toISOString(),
    source: "fallback",
    github: {
      username: "mueezullah",
      profileUrl: "https://github.com/mueezullah",
      availableYears: ["last", String(prevYear1), String(prevYear2)],
      years: {
        last: last12,
        [String(prevYear1)]: y1,
        [String(prevYear2)]: y2,
      },
      languages: [
        { name: "TypeScript", percentage: 46, color: "#3178C6" },
        { name: "JavaScript", percentage: 22, color: "#F7DF1E" },
        { name: "Python", percentage: 16, color: "#3572A5" },
        { name: "C++", percentage: 10, color: "#F34B7D" },
        { name: "CSS / Other", percentage: 6, color: "#f4d1a0" },
      ],
      pinnedRepos: [
        {
          name: "Final-Portfolio-Nextjs",
          description: "Interactive Next.js 16 & GSAP portfolio with custom scroll choreography.",
          language: "TypeScript",
          languageColor: "#3178C6",
          stars: 18,
          forks: 4,
          url: "https://github.com/mueezullah",
        },
        {
          name: "Cloud-Task-Orchestrator",
          description: "Distributed job queue and worker telemetry built with Node.js & PostgreSQL.",
          language: "TypeScript",
          languageColor: "#3178C6",
          stars: 14,
          forks: 3,
          url: "https://github.com/mueezullah",
        },
        {
          name: "DSA-Problem-Vault",
          description: "Clean, well-commented C++ & Python solutions for 250+ algorithmic problems.",
          language: "C++",
          languageColor: "#F34B7D",
          stars: 11,
          forks: 2,
          url: "https://github.com/mueezullah",
        },
      ],
    },
    leetcode: {
      username: "MueezX",
      profileUrl: "https://leetcode.com/u/MueezX/",
      totalSolved: 250,
      easy: 130,
      medium: 88,
      hard: 32,
      streak: Math.max(lcStreak, 9),
      longestStreak: Math.max(lcLongest, 21),
      totalActiveDays: lcActive || 94,
      contestRating: 1642,
      ranking: "Top 14%",
      badges: [
        { name: "100 Days Badge", subtitle: "Annual consistency" },
        { name: "50 Days Badge", subtitle: "Daily streak" },
      ],
      days: lcDays,
      recentSolved,
    },
  };
}
