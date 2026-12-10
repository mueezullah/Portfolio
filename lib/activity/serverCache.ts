import { promises as fs } from "fs";
import path from "path";
import { generateFallbackActivity } from "./fallback";
import type {
  ActivityPayload,
  CommitItem,
  GitHubDay,
  GitHubYearData,
  LanguageStat,
  LeetCodeDay,
  MonthRepoSummary,
  PinnedRepo,
  SolvedProblem,
} from "./types";

const CACHE_FILE = path.join(process.cwd(), "public", "data", "activity-cache.json");
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3572A5",
  "C++": "#F34B7D",
  C: "#555555",
  "C#": "#178600",
  Java: "#b07219",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  HTML: "#e34c26",
  Go: "#00ADD8",
  Rust: "#dea584",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
  Dockerfile: "#384d54",
  PHP: "#4F5D95",
  Dart: "#00B4AB",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  Vue: "#41b883",
  Svelte: "#ff3e00",
};

function computeStreaks(days: Array<{ count: number }>) {
  let longest = 0;
  let temp = 0;
  for (const d of days) {
    if (d.count > 0) {
      temp++;
      if (temp > longest) longest = temp;
    } else {
      temp = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue;
    else break;
  }
  return { current, longest };
}

async function fetchWithTimeout(url: string, init: RequestInit = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

async function fetchReadmeTopLangs(username: string): Promise<LanguageStat[] | null> {
  try {
    const url = `https://github-readme-stats-fast.vercel.app/api/top-langs/?username=${encodeURIComponent(
      username
    )}&layout=compact&langs_count=10`;
    const res = await fetchWithTimeout(url, {}, 5000);
    if (!res.ok) return null;
    const svg = await res.text();

    // Parse compact-layout pairs: <circle ... fill="#..." /> followed by <text data-testid="lang-name" ...>Lang 42.15%</text>
    const itemRegex =
      /<circle[^>]*fill="(#[0-9a-fA-F]{3,8})"[^>]*\/?>[\s\S]*?<text[^>]*data-testid="lang-name"[^>]*>([^<]+)<\/text>/g;
    const parsed: LanguageStat[] = [];
    let match: RegExpExecArray | null;

    while ((match = itemRegex.exec(svg)) !== null) {
      const color = match[1];
      const text = match[2].trim();
      const pctMatch = text.match(/^(.*?)\s+(\d+(?:\.\d+)?)%$/);
      if (!pctMatch) continue;
      const name = pctMatch[1].trim();
      const percentage = parseFloat(pctMatch[2]);
      if (name && Number.isFinite(percentage) && percentage > 0) {
        parsed.push({
          name,
          percentage,
          color: LANG_COLORS[name] || color || "#f4d1a0",
        });
      }
    }

    return parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

async function fetchLiveGitHub(
  username: string,
  fallback: ActivityPayload["github"]
): Promise<ActivityPayload["github"] | null> {
  const contribBase = (
    process.env.GITHUB_CONTRIBUTIONS_API_URL ||
    "https://github-contributions-api.jogruber.de/v4"
  ).replace(/\/$/, "");

  const currentYear = new Date().getFullYear();
  const yearKeys = ["last", String(currentYear - 1), String(currentYear - 2)];

  const years: Record<string, GitHubYearData> = {};
  let fetchedAnyYear = false;

  await Promise.all(
    yearKeys.map(async (yKey) => {
      try {
        const res = await fetchWithTimeout(
          `${contribBase}/${encodeURIComponent(username)}?y=${encodeURIComponent(yKey)}`,
          { headers: { Accept: "application/json" } }
        );
        if (!res.ok) return;
        const json = await res.json();
        if (!Array.isArray(json.contributions) || json.contributions.length === 0) return;

        fetchedAnyYear = true;
        const days: GitHubDay[] = json.contributions.map(
          (c: { date: string; count?: number; level?: number }) => ({
            date: c.date,
            count: Number(c.count || 0),
            level: Math.min(4, Math.max(0, Number(c.level || 0))) as 0 | 1 | 2 | 3 | 4,
          })
        );

        const { current, longest } = computeStreaks(days);
        const total =
          yKey === "last"
            ? json.total?.lastYear ?? days.reduce((s, d) => s + d.count, 0)
            : json.total?.[yKey] ?? days.reduce((s, d) => s + d.count, 0);

        years[yKey] = {
          year: yKey,
          label: yKey === "last" ? "Last 12m" : yKey,
          total,
          streak: current,
          longestStreak: longest,
          days,
          monthTopRepos: fallback.years[yKey]?.monthTopRepos || {},
        };
      } catch {
        // Ignore individual year error; fallback fills it
      }
    })
  );

  if (!fetchedAnyYear) return null;

  // Fill any missing year from fallback
  for (const yKey of yearKeys) {
    if (!years[yKey] && fallback.years[yKey]) {
      years[yKey] = fallback.years[yKey];
    }
  }

  // Fetch repos for languages + pinned/top repos
  let pinnedRepos: PinnedRepo[] = fallback.pinnedRepos;
  let languages: LanguageStat[] = fallback.languages;
  const readmeLangs = await fetchReadmeTopLangs(username);
  if (readmeLangs) {
    languages = readmeLangs;
  }

  const ghHeaders: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-activity-sync",
  };
  if (process.env.GITHUB_TOKEN) {
    ghHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const reposUrl = process.env.GITHUB_TOKEN
      ? "https://api.github.com/user/repos?affiliation=owner&sort=updated&per_page=100"
      : `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`;

    const repoRes = await fetchWithTimeout(reposUrl, { headers: ghHeaders });
    if (repoRes.ok) {
      const repos = (await repoRes.json()) as Array<{
        name: string;
        description: string | null;
        language: string | null;
        languages_url: string;
        stargazers_count: number;
        forks_count: number;
        html_url: string;
        fork: boolean;
      }>;
      const ownRepos = repos.filter((r) => !r.fork);
      if (ownRepos.length > 0) {
        const sorted = [...ownRepos].sort(
          (a, b) => b.stargazers_count - a.stargazers_count
        );
        pinnedRepos = sorted.slice(0, 3).map((r) => ({
          name: r.name,
          description: r.description || "Full-stack engineering repository.",
          language: r.language || "TypeScript",
          languageColor: LANG_COLORS[r.language || "TypeScript"] || "#f4d1a0",
          stars: r.stargazers_count,
          forks: r.forks_count,
          url: r.html_url,
        }));

        if (!readmeLangs) {
          // Aggregate actual byte counts per language across all owned repos
          const langBytes: Record<string, number> = {};
          const langResponses = await Promise.allSettled(
            ownRepos.map(async (r) => {
              const res = await fetchWithTimeout(r.languages_url, { headers: ghHeaders });
              if (!res.ok) return null;
              return (await res.json()) as Record<string, number>;
            })
          );

          for (const result of langResponses) {
            if (result.status !== "fulfilled" || !result.value) continue;
            for (const [lang, bytes] of Object.entries(result.value)) {
              if (bytes > 0) {
                langBytes[lang] = (langBytes[lang] || 0) + bytes;
              }
            }
          }

          // Fallback to primary repo language count if /languages endpoint was rate-limited
          if (Object.keys(langBytes).length === 0) {
            for (const r of ownRepos) {
              if (!r.language) continue;
              langBytes[r.language] = (langBytes[r.language] || 0) + 1;
            }
          }

          const topEntries = Object.entries(langBytes)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);
          const topTotal = topEntries.reduce((sum, [, val]) => sum + val, 0);

          if (topTotal > 0) {
            languages = topEntries.map(([name, val]) => ({
              name,
              percentage: Math.round((val / topTotal) * 10000) / 100,
              color: LANG_COLORS[name] || "#f4d1a0",
            }));
          }
        }
      }
    }
  } catch {
    // keep fallback repos/languages
  }

  // Fetch recent public push events to enrich recent days with real commits
  try {
    const eventsRes = await fetchWithTimeout(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=50`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portfolio-activity-sync",
        },
      }
    );
    if (eventsRes.ok) {
      const events = (await eventsRes.json()) as Array<{
        type: string;
        created_at: string;
        repo?: { name: string };
        payload?: { commits?: Array<{ message: string }> };
      }>;
      const commitsByDate = new Map<string, CommitItem[]>();
      const monthRepoMap: Record<string, Record<string, number>> = {};

      for (const ev of events) {
        if (ev.type !== "PushEvent" || !ev.created_at) continue;
        const dateStr = ev.created_at.slice(0, 10);
        const monthKey = dateStr.slice(0, 7);
        const timeStr = ev.created_at.slice(11, 16);
        const repoName = ev.repo?.name?.split("/")[1] || ev.repo?.name || "repo";
        const msgs = ev.payload?.commits || [];

        if (!monthRepoMap[monthKey]) monthRepoMap[monthKey] = {};
        monthRepoMap[monthKey][repoName] =
          (monthRepoMap[monthKey][repoName] || 0) + Math.max(1, msgs.length);

        const existing = commitsByDate.get(dateStr) || [];
        for (const c of msgs.slice(0, 3)) {
          existing.push({
            repo: repoName,
            message: c.message.split("\n")[0],
            time: timeStr,
          });
        }
        commitsByDate.set(dateStr, existing);
      }

      if (years.last) {
        years.last.days = years.last.days.map((d) => {
          const commits = commitsByDate.get(d.date);
          return commits && commits.length > 0 ? { ...d, commits } : d;
        });

        for (const [mKey, repos] of Object.entries(monthRepoMap)) {
          const summary: MonthRepoSummary[] = Object.entries(repos)
            .map(([repo, commits]) => ({ repo, commits }))
            .sort((a, b) => b.commits - a.commits)
            .slice(0, 4);
          years.last.monthTopRepos[mKey] = summary;
        }
      }
    }
  } catch {
    // keep fallback commits
  }

  return {
    username,
    profileUrl: `https://github.com/${username}`,
    availableYears: yearKeys,
    years,
    languages,
    pinnedRepos,
  };
}

async function fetchLiveLeetCode(
  username: string,
  fallback: ActivityPayload["leetcode"]
): Promise<ActivityPayload["leetcode"] | null> {
  const apiUrl =
    process.env.LEETCODE_GRAPHQL_API_URL || "https://leetcode.com/graphql";

  try {
    const res = await fetchWithTimeout(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: "https://leetcode.com",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: JSON.stringify({
        query: `
          query getDeveloperConsole($username: String!) {
            matchedUser(username: $username) {
              username
              profile { ranking }
              badges { displayName }
              submitStatsGlobal {
                acSubmissionNum { difficulty count }
              }
              userCalendar {
                streak
                totalActiveDays
                submissionCalendar
              }
            }
            userContestRanking(username: $username) {
              rating
            }
            recentAcSubmissionList(username: $username, limit: 8) {
              title
              titleSlug
              timestamp
            }
          }
        `,
        variables: { username },
      }),
    });

    if (!res.ok) return null;
    const json = await res.json();
    const user = json?.data?.matchedUser;
    if (!user) return null;

    const stats: Array<{ difficulty: string; count: number }> =
      user.submitStatsGlobal?.acSubmissionNum || [];
    const easy = stats.find((s) => s.difficulty === "Easy")?.count ?? fallback.easy;
    const medium = stats.find((s) => s.difficulty === "Medium")?.count ?? fallback.medium;
    const hard = stats.find((s) => s.difficulty === "Hard")?.count ?? fallback.hard;
    const totalSolved =
      stats.find((s) => s.difficulty === "All")?.count ?? easy + medium + hard;

    const subCalendarRaw = user.userCalendar?.submissionCalendar;
    const subCalendar: Record<string, number> = subCalendarRaw
      ? JSON.parse(subCalendarRaw)
      : {};

    const dateCountMap = new Map<string, number>();
    for (const [ts, count] of Object.entries(subCalendar)) {
      const dateStr = new Date(parseInt(ts, 10) * 1000).toISOString().split("T")[0];
      dateCountMap.set(dateStr, (dateCountMap.get(dateStr) || 0) + count);
    }

    const recentList = (json?.data?.recentAcSubmissionList || []) as Array<{
      title: string;
      titleSlug: string;
      timestamp: string;
    }>;

    const problemsByDate = new Map<string, SolvedProblem[]>();
    const recentSolved: SolvedProblem[] = recentList.map((item) => {
      const dt = new Date(parseInt(item.timestamp, 10) * 1000);
      const dateStr = dt.toISOString().split("T")[0];
      const timeStr = dt.toISOString().slice(11, 16);
      const solved: SolvedProblem = {
        title: item.title,
        slug: item.titleSlug,
        difficulty: "Medium",
        time: timeStr,
      };
      const arr = problemsByDate.get(dateStr) || [];
      arr.push(solved);
      problemsByDate.set(dateStr, arr);
      return { ...solved, time: dateStr };
    });

    const days: LeetCodeDay[] = [];
    const today = new Date();
    for (let i = 370; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const count = dateCountMap.get(dateStr) || 0;
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (count === 1) level = 1;
      else if (count === 2) level = 2;
      else if (count >= 3 && count <= 5) level = 3;
      else if (count > 5) level = 4;

      const problems = problemsByDate.get(dateStr);
      days.push({ date: dateStr, count, level, ...(problems ? { problems } : {}) });
    }

    const badges =
      Array.isArray(user.badges) && user.badges.length > 0
        ? user.badges.slice(0, 4).map((b: { displayName: string }) => ({
            name: b.displayName,
          }))
        : fallback.badges;

    const contestRating = json?.data?.userContestRanking?.rating
      ? Math.round(json.data.userContestRanking.rating)
      : fallback.contestRating;

    return {
      username,
      profileUrl: `https://leetcode.com/u/${username}/`,
      totalSolved,
      easy,
      medium,
      hard,
      streak: user.userCalendar?.streak || fallback.streak,
      longestStreak: Math.max(user.userCalendar?.streak || 0, fallback.longestStreak),
      totalActiveDays: user.userCalendar?.totalActiveDays || fallback.totalActiveDays,
      contestRating,
      ranking: user.profile?.ranking
        ? `#${Number(user.profile.ranking).toLocaleString()}`
        : fallback.ranking,
      badges,
      days,
      recentSolved: recentSolved.length > 0 ? recentSolved : fallback.recentSolved,
    };
  } catch {
    return null;
  }
}

export async function getCachedActivity(forceRefresh = false): Promise<ActivityPayload> {
  // 1. Check disk cache first unless force-refreshing
  if (!forceRefresh) {
    try {
      const raw = await fs.readFile(CACHE_FILE, "utf8");
      const cached = JSON.parse(raw) as ActivityPayload;
      const age = Date.now() - new Date(cached.syncedAt).getTime();
      if (!Number.isNaN(age) && age < ONE_DAY_MS && cached.github && cached.leetcode) {
        return { ...cached, source: "cache" };
      }
    } catch {
      // No cache yet or invalid JSON
    }
  }

  // 2. Refresh once a day on the server
  const fallback = generateFallbackActivity();
  const ghUsername = process.env.GITHUB_USERNAME || "mueezullah";
  const lcUsername = process.env.LEETCODE_USERNAME || "MueezX";

  const [ghLive, lcLive] = await Promise.all([
    fetchLiveGitHub(ghUsername, fallback.github),
    fetchLiveLeetCode(lcUsername, fallback.leetcode),
  ]);

  const payload: ActivityPayload = {
    syncedAt: new Date().toISOString(),
    source: ghLive || lcLive ? "live" : "fallback",
    github: ghLive || fallback.github,
    leetcode: lcLive || fallback.leetcode,
  };

  // 3. Persist back to cached JSON when filesystem is writable
  try {
    await fs.mkdir(path.dirname(CACHE_FILE), { recursive: true });
    await fs.writeFile(CACHE_FILE, JSON.stringify(payload, null, 2), "utf8");
  } catch {
    // Read-only filesystem in some serverless deployments; safe to ignore
  }

  return payload;
}
