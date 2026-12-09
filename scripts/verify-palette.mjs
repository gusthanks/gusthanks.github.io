#!/usr/bin/env node
/**
 * verify-palette.mjs
 * Computes exact WCAG 2.1 contrast ratios for every color pair in the design system.
 * Exits non-zero if any body/UI pair fails its required threshold.
 */

function hexToRgb(hex) {
  const clean = hex.replace(/^#/, "");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuma(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(fg, bg) {
  const l1 = relLuma(fg);
  const l2 = relLuma(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const PAIRS = [
  // Base dark canvas + GUSTHX Bitter Lemon (#CBD21E)
  { name: "Canvas: Cultured white ink on Obsidian", fg: "#F6F6F6", bg: "#0B0B0A", min: 7.0 },
  { name: "Canvas: Secondary ink on Obsidian", fg: "#B8B2A6", bg: "#0B0B0A", min: 4.5 },
  { name: "Canvas: Muted ink on Obsidian", fg: "#948E82", bg: "#0B0B0A", min: 4.5 },
  { name: "Canvas: GUSTHX Bitter Lemon accent on Obsidian", fg: "#CBD21E", bg: "#0B0B0A", min: 7.0 },
  { name: "Canvas: Vampire Black ink on Bitter Lemon CTA", fg: "#060606", bg: "#CBD21E", min: 7.0 },
  { name: "Surface: Cultured white ink on Surface", fg: "#F6F6F6", bg: "#151513", min: 7.0 },
  { name: "Surface: Secondary ink on Surface", fg: "#B8B2A6", bg: "#151513", min: 4.5 },
  { name: "Surface: Muted ink on Surface", fg: "#999386", bg: "#151513", min: 4.5 },

  // 02 Software — GUSTHX Orioles Orange (#FF5714)
  { name: "02 Software: Vampire Black ink on Orioles Orange", fg: "#060606", bg: "#FF5714", min: 4.5 },
  { name: "02 Software: Deep ink body on Orioles Orange", fg: "#180802", bg: "#FF5714", min: 4.5 },
  { name: "02 Software: Solid CTA (Obsidian bg / Chalk fg)", fg: "#F6F6F6", bg: "#060606", min: 7.0 },

  // 01 AI at Work — GUSTHX Bitter Lemon (#CBD21E) + Dark Green (#00241B)
  { name: "01 AI at Work: Vampire Black ink on Bitter Lemon", fg: "#060606", bg: "#CBD21E", min: 7.0 },
  { name: "01 AI at Work: Deep ink body on Bitter Lemon", fg: "#141608", bg: "#CBD21E", min: 7.0 },
  { name: "Fleet Arch: Cultured White on GUSTHX Dark Green", fg: "#F6F6F6", bg: "#00241B", min: 7.0 },
  { name: "Fleet Arch: Bitter Lemon on GUSTHX Dark Green", fg: "#CBD21E", bg: "#00241B", min: 7.0 },

  // 03 Edge & KINOKIDS — GUSTHX Deep Cerise (#DF2F84)
  { name: "03 3D & Sound: Vampire Black ink on Deep Cerise", fg: "#060606", bg: "#DF2F84", min: 4.5 },
  { name: "03 3D & Sound: Deep ink body on Deep Cerise", fg: "#14040C", bg: "#DF2F84", min: 4.5 },

  // 04 Index / Archive & Off-the-clock — GUSTHX Zinnwaldite Brown (#2E1B16)
  { name: "04 Archive: Cultured white ink on Zinnwaldite Brown", fg: "#F6F6F6", bg: "#2E1B16", min: 7.0 },
  { name: "04 Archive: Warm body ink on Zinnwaldite Brown", fg: "#E2D8D0", bg: "#2E1B16", min: 7.0 },
  { name: "04 Archive: Bitter Lemon label on Zinnwaldite Brown", fg: "#CBD21E", bg: "#2E1B16", min: 7.0 },

  // Editorial Sticky / Colophon Card (Valley Cream)
  { name: "Studio Card: Obsidian ink on Warm Paper", fg: "#141310", bg: "#F4E8BA", min: 7.0 },
];

let failed = 0;
console.log("WCAG 2.1 CONTRAST AUDIT");
console.log("=".repeat(76));
for (const p of PAIRS) {
  const ratio = contrast(p.fg, p.bg);
  const pass = ratio >= p.min;
  if (!pass) failed++;
  const grade = ratio >= 7.0 ? "AAA" : ratio >= 4.5 ? "AA " : "FAIL";
  console.log(
    `${pass ? "PASS" : "FAIL"} [${grade}] ${ratio.toFixed(2).padStart(5)}:1  ${p.fg} on ${p.bg}  | ${p.name}`
  );
}
console.log("=".repeat(76));
if (failed > 0) {
  console.error(`${failed} contrast pair(s) FAILED.`);
  process.exit(1);
}
console.log(`All ${PAIRS.length} palette pairs PASSED WCAG requirements.`);
