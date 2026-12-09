#!/usr/bin/env node
/**
 * ascii-blend.mjs
 *
 * Local implementation of the Adam Barta ASCII "Plus lighter" technique:
 *   1. Crop & resize source image to target dimensions (read-only on source).
 *   2. Sample original RGB pixels across a monospace cell grid, apply a
 *      brightness map (+ optional spatial sky/edge mask), and render colored
 *      ASCII glyphs in their original photo colors on a pure #000000 canvas.
 *   3. Composite the ASCII layer over the original image using additive
 *      "Plus lighter" blending (-compose Plus), so black (#000000) adds 0
 *      and masked bright regions shimmer with luminous typographic signal.
 *
 * Requirements: Node.js + ImageMagick 7 (`magick`). Zero npm dependencies.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DEFAULT_FONTS = [
  "/usr/share/fonts/TTF/JetBrainsMonoNerdFont-Bold.ttf",
  "/usr/share/fonts/ttf-ia-writer/iAWriterMonoS-Bold.ttf",
  "/usr/share/fonts/noto/NotoSansMono-Bold.ttf",
  "/usr/share/fonts/liberation/LiberationMono-Bold.ttf",
];

function printHelp() {
  console.log(`Usage:
  node ascii-blend.mjs --input <image> [options]

Options:
  --input <path>        Source image path (required, never modified)
  --out-dir <dir>       Output directory (default: ./out)
  --name <basename>     Output filename stem (default: derived from input)
  --width <px>          Target width in px (default: 1440)
  --height <px>         Optional exact crop height in px (default: preserve aspect)
  --gravity <pos>       ImageMagick crop gravity (default: Center)
  --cell <px>           Monospace cell width in px (default: 9)
  --aspect <ratio>      Cell height/width ratio (default: 1.45)
  --chars <string>      Density ramp from low to high brightness (default: "·:+x10#")
  --min-luma <0..1>     Brightness map floor; darker pixels stay pure black (default: 0.42)
  --max-luma <0..1>     Brightness map ceiling (default: 1.0)
  --gamma <num>         Brightness curve exponent (default: 1.05)
  --intensity <num>     ASCII glyph color brightness multiplier (default: 1.12)
  --sat <num>           ASCII glyph color saturation boost (default: 1.15)
  --strength <0..1>     Plus lighter composite opacity/gain (default: 0.72)
  --base-dim <0.5..1>   Optional base brightness scale before Plus lighter to prevent white clipping (default: 1.0)
  --bloom <px>          Optional subtle additive bloom sigma on ASCII layer (default: 0)
  --mask <mode>         Spatial mask: none | sky | top | vignette (default: none)
  --invert              Invert brightness map (place ASCII in shadows instead of highlights)
  --font <path>         Path to TTF monospace font (auto-detected if omitted)
  --format <fmt>        Output format for base/blended: webp | png | both (default: webp)
  --quality <1..100>    WebP/PNG compression quality (default: 88)
  --help                Show this message
`);
}

function parseArgs(argv) {
  const opts = {
    input: "",
    outDir: "./out",
    name: "",
    width: 1440,
    height: 0,
    gravity: "Center",
    cell: 9,
    aspect: 1.45,
    chars: "·:+x10#",
    minLuma: 0.42,
    maxLuma: 1.0,
    gamma: 1.05,
    intensity: 1.12,
    sat: 1.15,
    strength: 0.72,
    baseDim: 1.0,
    bloom: 0,
    mask: "none",
    invert: false,
    font: "",
    format: "webp",
    quality: 88,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else if (arg === "--invert") {
      opts.invert = true;
    } else if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const val = argv[++i];
      if (val === undefined) {
        throw new Error(`Missing value for --${key}`);
      }
      switch (key) {
        case "input": opts.input = val; break;
        case "out-dir": opts.outDir = val; break;
        case "name": opts.name = val; break;
        case "width": opts.width = parseInt(val, 10); break;
        case "height": opts.height = parseInt(val, 10); break;
        case "gravity": opts.gravity = val; break;
        case "cell": opts.cell = parseFloat(val); break;
        case "aspect": opts.aspect = parseFloat(val); break;
        case "chars": opts.chars = val; break;
        case "min-luma": opts.minLuma = parseFloat(val); break;
        case "max-luma": opts.maxLuma = parseFloat(val); break;
        case "gamma": opts.gamma = parseFloat(val); break;
        case "intensity": opts.intensity = parseFloat(val); break;
        case "sat": opts.sat = parseFloat(val); break;
        case "strength": opts.strength = parseFloat(val); break;
        case "base-dim": opts.baseDim = parseFloat(val); break;
        case "bloom": opts.bloom = parseFloat(val); break;
        case "mask": opts.mask = val; break;
        case "font": opts.font = val; break;
        case "format": opts.format = val; break;
        case "quality": opts.quality = parseInt(val, 10); break;
        default:
          throw new Error(`Unknown option: --${key}`);
      }
    } else {
      throw new Error(`Unexpected positional argument: ${arg}`);
    }
  }
  return opts;
}

function validateOpts(opts) {
  if (!opts.input) throw new Error("--input is required. Run with --help for usage.");
  if (!fs.existsSync(opts.input)) throw new Error(`Input file not found: ${opts.input}`);
  if (!Number.isFinite(opts.width) || opts.width < 64 || opts.width > 8000) {
    throw new Error(`Invalid --width: ${opts.width} (must be 64..8000)`);
  }
  if (opts.height !== 0 && (!Number.isFinite(opts.height) || opts.height < 64 || opts.height > 8000)) {
    throw new Error(`Invalid --height: ${opts.height} (must be 0 or 64..8000)`);
  }
  if (!Number.isFinite(opts.cell) || opts.cell < 3 || opts.cell > 80) {
    throw new Error(`Invalid --cell: ${opts.cell} (must be 3..80)`);
  }
  if (!opts.chars || [...opts.chars].length < 1) {
    throw new Error("--chars must contain at least 1 character");
  }
  if (opts.minLuma < 0 || opts.minLuma > 1 || opts.maxLuma <= opts.minLuma || opts.maxLuma > 1) {
    throw new Error(`Invalid luma range: min=${opts.minLuma}, max=${opts.maxLuma}`);
  }
  if (opts.strength < 0 || opts.strength > 1.5) {
    throw new Error(`Invalid --strength: ${opts.strength}`);
  }
  if (!Number.isFinite(opts.baseDim) || opts.baseDim < 0.4 || opts.baseDim > 1.0) {
    throw new Error(`Invalid --base-dim: ${opts.baseDim} (must be 0.4..1.0)`);
  }
  if (!["none", "sky", "top", "vignette"].includes(opts.mask)) {
    throw new Error(`Invalid --mask: ${opts.mask} (expected none | sky | top | vignette)`);
  }
  if (!["webp", "png", "both"].includes(opts.format)) {
    throw new Error(`Invalid --format: ${opts.format} (expected webp | png | both)`);
  }
}

function resolveFont(requested) {
  if (requested) {
    if (!fs.existsSync(requested)) throw new Error(`Font file not found: ${requested}`);
    return requested;
  }
  for (const candidate of DEFAULT_FONTS) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return "";
}

function escapeXml(ch) {
  if (ch === "&") return "&amp;";
  if (ch === "<") return "&lt;";
  if (ch === ">") return "&gt;";
  if (ch === '"') return "&quot;";
  if (ch === "'") return "&apos;";
  return ch;
}

function clampByte(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function boostColor(r, g, b, sat, intensity) {
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const nr = (luma + (r - luma) * sat) * intensity;
  const ng = (luma + (g - luma) * sat) * intensity;
  const nb = (luma + (b - luma) * sat) * intensity;
  return [clampByte(nr), clampByte(ng), clampByte(nb)];
}

function spatialWeight(mode, nx, ny) {
  // nx, ny in [0..1]
  if (mode === "none") return 1.0;
  if (mode === "top") {
    // Full ASCII at top, softly fading to 0 by y=0.72
    if (ny >= 0.72) return 0;
    return Math.pow(1 - ny / 0.72, 0.85);
  }
  if (mode === "sky") {
    // Strong in upper 60%, organic smooth horizon dissolve around 55%-78%
    const horizon = 0.68 + 0.05 * Math.sin(nx * Math.PI * 2.2) - 0.04 * nx;
    if (ny >= horizon + 0.14) return 0;
    if (ny <= horizon - 0.22) return 1;
    const t = (horizon + 0.14 - ny) / 0.36;
    return t * t * (3 - 2 * t);
  }
  if (mode === "vignette") {
    const dx = (nx - 0.5) * 2;
    const dy = (ny - 0.5) * 2;
    const dist = Math.min(1, Math.hypot(dx, dy));
    return Math.pow(dist, 0.9);
  }
  return 1.0;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  validateOpts(opts);
  const fontPath = resolveFont(opts.font);

  fs.mkdirSync(opts.outDir, { recursive: true });
  const stem = opts.name || path.basename(opts.input, path.extname(opts.input))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const basePng = path.join(opts.outDir, `${stem}-base.tmp.png`);
  const asciiSvg = path.join(opts.outDir, `${stem}-ascii.tmp.svg`);
  const asciiPng = path.join(opts.outDir, `${stem}-ascii-layer.png`);
  const blendedPng = path.join(opts.outDir, `${stem}-plus-lighter.png`);
  const blendedWebp = path.join(opts.outDir, `${stem}-plus-lighter.webp`);
  const baseWebp = path.join(opts.outDir, `${stem}-base.webp`);
  const baseOutPng = path.join(opts.outDir, `${stem}-base.png`);

  // Step 1: Resize/crop source image (read-only on original)
  const resizeArgs = [opts.input, "-auto-orient", "-colorspace", "sRGB"];
  if (opts.height > 0) {
    resizeArgs.push(
      "-resize", `${opts.width}x${opts.height}^`,
      "-gravity", opts.gravity,
      "-extent", `${opts.width}x${opts.height}`
    );
  } else {
    resizeArgs.push("-resize", `${opts.width}x`);
  }
  resizeArgs.push("-strip", basePng);
  execFileSync("magick", resizeArgs, { stdio: "pipe" });

  // Read exact resulting dimensions
  const dimOut = execFileSync("magick", ["identify", "-format", "%w %h", basePng], {
    encoding: "utf8",
  }).trim();
  const [W, H] = dimOut.split(/\s+/).map((n) => parseInt(n, 10));

  const cellW = opts.cell;
  const cellH = Math.max(4, Math.round(opts.cell * opts.aspect));
  const cols = Math.max(8, Math.floor(W / cellW));
  const rows = Math.max(4, Math.floor(H / cellH));
  const actualCellW = W / cols;
  const actualCellH = H / rows;

  // Step 2: Sample down to exact cell grid (raw RGB bytes)
  const rgbBuf = execFileSync(
    "magick",
    [basePng, "-filter", "Box", "-resize", `${cols}x${rows}!`, "-depth", "8", "rgb:-"],
    { maxBuffer: cols * rows * 3 + 65536 }
  );

  const chars = [...opts.chars];
  const fontSize = (actualCellH * 0.92).toFixed(2);
  const fontFamily = fontPath
    ? (fontPath.includes("JetBrains") ? "JetBrainsMono Nerd Font" : "iA Writer Mono S")
    : "monospace";

  const svgParts = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
    `<rect width="${W}" height="${H}" fill="#000000"/>`,
    `<g font-family="'${fontFamily}', monospace" font-weight="700" font-size="${fontSize}" text-anchor="middle" dominant-baseline="central">`,
  ];

  let activeCells = 0;
  for (let row = 0; row < rows; row++) {
    const ny = (row + 0.5) / rows;
    const cy = ((row + 0.5) * actualCellH).toFixed(2);
    for (let col = 0; col < cols; col++) {
      const idx = (row * cols + col) * 3;
      const r = rgbBuf[idx];
      const g = rgbBuf[idx + 1];
      const b = rgbBuf[idx + 2];

      let luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      if (opts.invert) luma = 1 - luma;

      const nx = (col + 0.5) / cols;
      const sw = spatialWeight(opts.mask, nx, ny);
      if (sw <= 0.01) continue;

      // Brightness map gate: pixels below floor remain pure black (#000000)
      const mappedRaw = (luma - opts.minLuma) / (opts.maxLuma - opts.minLuma);
      if (mappedRaw <= 0) continue;

      const clamped = Math.min(1, mappedRaw);
      const density = Math.pow(clamped, opts.gamma) * sw;
      if (density < 0.03) continue;

      const charIdx = Math.min(chars.length - 1, Math.floor(density * chars.length));
      const ch = chars[charIdx];
      if (ch === " ") continue;

      const [br, bg, bb] = boostColor(r, g, b, opts.sat, opts.intensity * (0.55 + 0.45 * density));
      const hex = `#${br.toString(16).padStart(2, "0")}${bg.toString(16).padStart(2, "0")}${bb.toString(16).padStart(2, "0")}`;
      const cx = ((col + 0.5) * actualCellW).toFixed(2);
      svgParts.push(`<text x="${cx}" y="${cy}" fill="${hex}">${escapeXml(ch)}</text>`);
      activeCells++;
    }
  }

  svgParts.push(`</g></svg>`);
  fs.writeFileSync(asciiSvg, svgParts.join("\n"), "utf8");

  // Rasterize SVG to pure black-background ASCII PNG
  execFileSync("magick", [asciiSvg, "-background", "#000000", "-alpha", "off", asciiPng], {
    stdio: "pipe",
  });

  // Step 3: Exact "Plus lighter" additive composite (-compose Plus)
  // Optionally apply subtle additive bloom to the ASCII layer before compositing
  const compositeArgs = opts.baseDim < 1.0
    ? ["(", basePng, "-evaluate", "Multiply", String(opts.baseDim), ")"]
    : [basePng];
  if (opts.bloom > 0) {
    compositeArgs.push(
      "(",
      asciiPng,
      "(", "+clone", "-blur", `0x${opts.bloom}`, "-evaluate", "Multiply", "0.45", ")",
      "-compose", "Plus", "-composite",
      "-evaluate", "Multiply", String(opts.strength),
      ")"
    );
  } else {
    compositeArgs.push(
      "(",
      asciiPng,
      "-evaluate", "Multiply", String(opts.strength),
      ")"
    );
  }
  compositeArgs.push("-compose", "Plus", "-composite");

  if (opts.format === "png" || opts.format === "both") {
    execFileSync("magick", [...compositeArgs, blendedPng], { stdio: "pipe" });
    fs.copyFileSync(basePng, baseOutPng);
  }
  if (opts.format === "webp" || opts.format === "both") {
    execFileSync(
      "magick",
      [...compositeArgs, "-quality", String(opts.quality), blendedWebp],
      { stdio: "pipe" }
    );
    execFileSync(
      "magick",
      [basePng, "-quality", String(opts.quality), baseWebp],
      { stdio: "pipe" }
    );
  }

  // Clean up only our temporary intermediates
  fs.unlinkSync(basePng);
  fs.unlinkSync(asciiSvg);

  const summary = {
    source: opts.input,
    dimensions: `${W}x${H}`,
    grid: `${cols}x${rows}`,
    activeCells,
    coveragePct: Number(((activeCells / (cols * rows)) * 100).toFixed(1)),
    font: fontFamily,
    outputs: {
      asciiLayer: asciiPng,
      ...(opts.format !== "png" ? { baseWebp, blendedWebp } : {}),
      ...(opts.format !== "webp" ? { basePng: baseOutPng, blendedPng } : {}),
    },
  };
  console.log(JSON.stringify(summary, null, 2));
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
