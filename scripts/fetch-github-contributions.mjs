#!/usr/bin/env node
/**
 * Fetches public GitHub contribution calendar for @gusthanks (no API token required)
 * and writes a compact static JSON snapshot to src/data/github-contributions.json.
 *
 * Safe for static builds & daily GitHub Actions cron:
 * - Zero secrets required
 * - Preserves existing snapshot if offline or if GitHub HTML format changes
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'github-contributions.json');
const USERNAME = 'gusthanks';
const URL = `https://github.com/users/${USERNAME}/contributions`;

async function main() {
  let html;
  try {
    const res = await fetch(URL, {
      headers: {
        'User-Agent': 'gusthanks-portfolio-builder/1.0',
        'Accept': 'text/html',
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    html = await res.text();
  } catch (err) {
    if (fs.existsSync(OUT_FILE)) {
      console.warn(`WARN  Could not reach GitHub (${err.message}); keeping existing snapshot.`);
      return;
    }
    throw err;
  }

  // 1. Parse tooltip counts keyed by cell id (e.g. "contribution-day-component-3-42")
  const countById = new Map();
  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let m;
  while ((m = tipRegex.exec(html)) !== null) {
    const cellId = m[1];
    const text = m[2].trim();
    if (/^No contributions/i.test(text)) {
      countById.set(cellId, 0);
    } else {
      const numMatch = text.match(/^([\d,]+)\s+contribution/i);
      if (numMatch) {
        countById.set(cellId, parseInt(numMatch[1].replace(/,/g, ''), 10));
      }
    }
  }

  // 2. Parse calendar day cells
  const cellRegex = /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g;
  const days = [];
  while ((m = cellRegex.exec(html)) !== null) {
    const tag = m[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="([0-4])"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    if (!dateMatch || !levelMatch || !idMatch) continue;

    const id = idMatch[1];
    const coords = id.match(/contribution-day-component-(\d+)-(\d+)/);
    const weekday = coords ? parseInt(coords[1], 10) : 0;
    const week = coords ? parseInt(coords[2], 10) : 0;
    const count = countById.has(id) ? countById.get(id) : 0;

    days.push({
      date: dateMatch[1],
      count,
      level: parseInt(levelMatch[1], 10),
      week,
      weekday,
    });
  }

  if (days.length < 300) {
    if (fs.existsSync(OUT_FILE)) {
      console.warn(`WARN  Parsed only ${days.length} days; keeping existing snapshot.`);
      return;
    }
    throw new Error(`Unexpected GitHub HTML structure (${days.length} days parsed)`);
  }

  // Sort chronologically
  days.sort((a, b) => a.date.localeCompare(b.date));

  // Compute real stats
  let total = 0;
  let activeDays = 0;
  let maxCount = 0;
  let busiestDate = days[0].date;
  let longestStreak = 0;
  let runningStreak = 0;
  let weeks = 0;

  for (const d of days) {
    if (d.week + 1 > weeks) weeks = d.week + 1;
    total += d.count;
    if (d.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      if (runningStreak > longestStreak) longestStreak = runningStreak;
      if (d.count > maxCount) {
        maxCount = d.count;
        busiestDate = d.date;
      }
    } else {
      runningStreak = 0;
    }
  }

  // Current streak (from latest day backwards, allowing today to still be 0)
  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  const payload = {
    username: USERNAME,
    updatedAt: new Date().toISOString().slice(0, 10),
    rangeStart: days[0].date,
    rangeEnd: days[days.length - 1].date,
    weeks,
    stats: {
      total,
      activeDays,
      maxCount,
      busiestDate,
      longestStreak,
      currentStreak,
    },
    // Compact tuple format: [date, count, level, week, weekday]
    days: days.map((d) => [d.date, d.count, d.level, d.week, d.weekday]),
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload) + '\n', 'utf8');
  console.log(
    `OK    Saved ${days.length} days for @${USERNAME}: ${total} contributions, ${activeDays} active days, peak ${maxCount} (${busiestDate}), longest streak ${longestStreak}d`
  );
}

main().catch((err) => {
  console.error(`FAIL  ${err.message}`);
  process.exit(1);
});
