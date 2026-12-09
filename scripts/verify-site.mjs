#!/usr/bin/env node
/**
 * Automated post-build invariant & hygiene verifier for Gustavo Costa's portfolio.
 * Runs against ./dist after `npm run build`. Exits 1 on any violation.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC_PRIVACY = path.join(ROOT, 'public', 'privacy.html');
const DIST_PRIVACY = path.join(DIST, 'privacy.html');

let failures = 0;
function pass(msg) {
  console.log(`PASS  ${msg}`);
}
function fail(msg) {
  console.error(`FAIL  ${msg}`);
  failures++;
}

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST)) {
  fail('dist/ directory does not exist. Run `npm run build` first.');
  process.exit(1);
}

// 1. Hard invariant: /privacy.html verbatim match
if (!fs.existsSync(DIST_PRIVACY)) {
  fail('dist/privacy.html is missing!');
} else if (sha256(PUBLIC_PRIVACY) !== sha256(DIST_PRIVACY)) {
  fail('dist/privacy.html differs from public/privacy.html!');
} else {
  const txt = fs.readFileSync(DIST_PRIVACY, 'utf8');
  if (txt.includes('rclone do Gus')) {
    pass(`dist/privacy.html exists and matches verbatim (${sha256(DIST_PRIVACY).slice(0, 12)})`);
  } else {
    fail('dist/privacy.html does not contain expected rclone do Gus policy text');
  }
}

// 2. Public CV PDF, OG card & llms.txt exist
const cvPdf = path.join(DIST, 'Gustavo-Costa-CV-Public.pdf');
const ogCard = path.join(DIST, 'assets', 'og-card-v3.png');
const llmsTxt = path.join(DIST, 'llms.txt');
if (fs.existsSync(cvPdf) && fs.statSync(cvPdf).size > 5000) {
  pass(`Public CV PDF present (${Math.round(fs.statSync(cvPdf).size / 1024)} KB)`);
} else {
  fail('dist/Gustavo-Costa-CV-Public.pdf is missing or too small');
}
if (fs.existsSync(ogCard) && fs.statSync(ogCard).size > 10000) {
  pass(`OG social card present (${Math.round(fs.statSync(ogCard).size / 1024)} KB)`);
} else {
  fail('dist/assets/og-card-v3.png is missing or too small');
}
if (fs.existsSync(llmsTxt) && fs.statSync(llmsTxt).size > 500) {
  pass(`llms.txt present (${fs.statSync(llmsTxt).size} bytes)`);
} else {
  fail('dist/llms.txt is missing or too small');
}

// 3. Scan all generated HTML files
const allFiles = walk(DIST);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
pass(`Scanned ${htmlFiles.length} generated HTML files`);

const PRIVATE_REPOS = [
  'github.com/gusthanks/chaosphere',
  'github.com/gusthanks/will-tintas-ai-system',
  'github.com/gusthanks/will-tintas-tema',
  'github.com/gusthanks/kinokids-app',
  'github.com/gusthanks/kinokids-site',
  'github.com/gusthanks/english4-you-2',
  'github.com/gusthanks/kianor',
];

const FORBIDDEN_META = [
  'no noise on home',
  'placeholder for real',
  'selected script',
  'field note //',
  'atlas bola',
  'hospital para almas',
  'dinho808',
  'luz prima',
  'real-world a1',
  'directions - gusthx',
  'teacherstuff',
];

const PHONE_RE = /(\+?55\s?)?\(?\d{2}\)?\s?9\d{4}[-\s]?\d{4}/g;

let brokenLinks = 0;
let brokenAssets = 0;
let ptEmDashes = 0;
let privateLeaks = 0;
let phoneLeaks = 0;
let metaLeaks = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file);
  const raw = fs.readFileSync(file, 'utf8');
  const lower = raw.toLowerCase();

  // Check private repo URLs
  for (const repo of PRIVATE_REPOS) {
    if (lower.includes(repo)) {
      fail(`Private repo link "${repo}" found in ${rel}`);
      privateLeaks++;
    }
  }

  // Check phone numbers
  if (PHONE_RE.test(raw)) {
    fail(`Phone number pattern found in ${rel}`);
    phoneLeaks++;
  }

  // Check prototype meta strings
  for (const phrase of FORBIDDEN_META) {
    if (lower.includes(phrase)) {
      fail(`Forbidden prototype/excluded phrase "${phrase}" found in ${rel}`);
      metaLeaks++;
    }
  }

  // Check zero em-dashes in PT-BR pages (/pt/* and /aulas/*)
  if (rel.startsWith('pt/') || rel.startsWith('aulas/')) {
    const visible = raw
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '');
    if (visible.includes('\u2014')) {
      fail(`Em-dash (U+2014) found in PT-BR page ${rel}`);
      ptEmDashes++;
    }
  }

  // Check internal hrefs & asset srcs
  const hrefRe = /\b(?:href|src)="([^"]+)"/g;
  let m;
  while ((m = hrefRe.exec(raw)) !== null) {
    const target = m[1];
    if (
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('mailto:') ||
      target.startsWith('#') ||
      target.startsWith('data:')
    ) {
      continue;
    }
    const cleanTarget = target.split('#')[0].split('?')[0];
    if (!cleanTarget) continue;

    let resolved;
    if (cleanTarget.startsWith('/')) {
      resolved = path.join(DIST, cleanTarget);
    } else {
      resolved = path.resolve(path.dirname(file), cleanTarget);
    }

    const exists =
      fs.existsSync(resolved) ||
      fs.existsSync(path.join(resolved, 'index.html'));

    if (!exists) {
      if (cleanTarget.startsWith('/assets/')) {
        fail(`Missing asset "${cleanTarget}" referenced in ${rel}`);
        brokenAssets++;
      } else {
        fail(`Broken internal link "${cleanTarget}" referenced in ${rel}`);
        brokenLinks++;
      }
    }
  }
}

if (privateLeaks === 0) pass('Zero private repository URLs across all pages');
if (phoneLeaks === 0) pass('Zero phone numbers across all HTML pages');
if (metaLeaks === 0) pass('Zero forbidden prototype strings or excluded projects');
if (ptEmDashes === 0) pass('Zero em-dashes (U+2014) across all PT-BR pages (/pt/ and /aulas/)');
if (brokenLinks === 0 && brokenAssets === 0) pass('Zero broken internal links or missing local assets');

// 3b. Verify llms.txt hygiene & JSON-LD structured data on EN/PT homepages
if (fs.existsSync(llmsTxt)) {
  const llmsRaw = fs.readFileSync(llmsTxt, 'utf8');
  const llmsLower = llmsRaw.toLowerCase();
  for (const repo of PRIVATE_REPOS) {
    if (llmsLower.includes(repo)) fail(`Private repo "${repo}" found in dist/llms.txt`);
  }
  if (PHONE_RE.test(llmsRaw)) fail('Phone number pattern found in dist/llms.txt');
}
for (const homeRel of ['index.html', 'pt/index.html']) {
  const homePath = path.join(DIST, homeRel);
  const raw = fs.readFileSync(homePath, 'utf8');
  const m = raw.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  if (!m) {
    fail(`Missing JSON-LD structured data in ${homeRel}`);
    continue;
  }
  try {
    const parsed = JSON.parse(m[1]);
    const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
    const person = nodes.find((n) => n['@type'] === 'Person');
    const profilePage = nodes.find((n) => n['@type'] === 'ProfilePage');
    if (!person || !Array.isArray(person.sameAs) || person.sameAs.length < 5) {
      fail(`Invalid Person JSON-LD or incomplete sameAs in ${homeRel}`);
    } else if (!profilePage) {
      fail(`Missing ProfilePage JSON-LD in ${homeRel}`);
    } else {
      pass(`Valid JSON-LD Person + ProfilePage (${person.sameAs.length} sameAs links) in ${homeRel}`);
    }
  } catch (err) {
    fail(`Malformed JSON-LD in ${homeRel}: ${err.message}`);
  }
}

// 4. Verify live gusthanks.github.io repo was NOT touched
const LIVE_REPO = path.resolve(ROOT, '..', 'gusthanks.github.io');
const livePrivacy = path.join(LIVE_REPO, 'privacy.html');
// Only meaningful for a separate local checkout; skipped when the repo is the live repo itself (CI).
if (LIVE_REPO !== ROOT && fs.existsSync(livePrivacy)) {
  if (sha256(livePrivacy) === sha256(DIST_PRIVACY)) {
    pass('dist/privacy.html matches live ~/Work/gusthanks.github.io/privacy.html byte-for-byte');
  } else {
    fail('dist/privacy.html does not match ~/Work/gusthanks.github.io/privacy.html');
  }
}

if (failures > 0) {
  console.error(`\nFAILED with ${failures} issue(s).`);
  process.exit(1);
}
console.log('\nALL SITE INVARIANTS PASSED.');
