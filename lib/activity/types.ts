export interface CommitItem {
  repo: string;
  message: string;
  time: string;
  language?: string;
}

export interface GitHubDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  commits?: CommitItem[];
}

export interface MonthRepoSummary {
  repo: string;
  commits: number;
  language?: string;
}

export interface GitHubYearData {
  year: string; // "last" | "2025" | "2024" etc.
  label: string;
  total: number;
  streak: number;
  longestStreak: number;
  days: GitHubDay[];
  monthTopRepos: Record<string, MonthRepoSummary[]>; // key: "YYYY-MM"
}

export interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

export interface PinnedRepo {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface SolvedProblem {
  title: string;
  slug: string;
  difficulty: Difficulty;
  time: string;
}

export interface LeetCodeDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  problems?: SolvedProblem[];
}

export interface LeetCodeBadge {
  name: string;
  subtitle?: string;
}

export interface ActivityPayload {
  syncedAt: string;
  source: "live" | "cache" | "fallback";
  github: {
    username: string;
    profileUrl: string;
    availableYears: string[];
    years: Record<string, GitHubYearData>;
    languages: LanguageStat[];
    pinnedRepos: PinnedRepo[];
  };
  leetcode: {
    username: string;
    profileUrl: string;
    totalSolved: number;
    easy: number;
    medium: number;
    hard: number;
    streak: number;
    longestStreak: number;
    totalActiveDays: number;
    contestRating: number | null;
    ranking: string;
    badges: LeetCodeBadge[];
    days: LeetCodeDay[];
    recentSolved: SolvedProblem[];
  };
}
