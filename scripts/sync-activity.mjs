/**
 * Build-time / daily cron script to sync GitHub & LeetCode activity into
 * public/data/activity-cache.json.
 * Usage: node scripts/sync-activity.mjs
 */
import { writeFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const OUT_FILE = path.join(process.cwd(), "public", "data", "activity-cache.json");
const GH_USER = process.env.GITHUB_USERNAME || "mueezullah";
const LC_USER = process.env.LEETCODE_USERNAME || "MueezX";

async function main() {
  let existing = null;
  try {
    existing = JSON.parse(await readFile(OUT_FILE, "utf8"));
  } catch {
    // ignore
  }

  const contribUrl =
    process.env.GITHUB_CONTRIBUTIONS_API_URL ||
    "https://github-contributions-api.jogruber.de/v4";

  try {
    const res = await fetch(`${contribUrl}/${encodeURIComponent(GH_USER)}?y=last`);
    if (res.ok) {
      const gh = await res.json();
      if (existing && Array.isArray(gh.contributions)) {
        existing.syncedAt = new Date().toISOString();
        existing.source = "live";
        existing.github.years.last.days = gh.contributions.map((c) => ({
          date: c.date,
          count: Number(c.count || 0),
          level: Math.min(4, Math.max(0, Number(c.level || 0))),
        }));
        existing.github.years.last.total =
          gh.total?.lastYear ??
          existing.github.years.last.days.reduce((s, d) => s + d.count, 0);
      }
    }
  } catch (err) {
    console.warn("[sync-activity] GitHub sync skipped:", err?.message || err);
  }

  if (existing) {
    await mkdir(path.dirname(OUT_FILE), { recursive: true });
    await writeFile(OUT_FILE, JSON.stringify(existing, null, 2), "utf8");
    console.log(`[sync-activity] Updated ${OUT_FILE} (LC=${LC_USER}, GH=${GH_USER})`);
  } else {
    console.log("[sync-activity] No existing cache file; run via Next.js /api/activity to initialize.");
  }
}

main();
