# Gustavo Costa (`@gusthx`) — Portfolio

Static bilingual (EN / PT-BR) portfolio built with [Astro](https://astro.build) following a spec-driven workflow.

> **Honesty line:** I designed the visual system, wrote the specifications and acceptance criteria, and curated every asset. AI coding agents (Claude Code, Codex, Google Antigravity) wrote the implementation under my review and testing.

## Highlights
- **Filing Cabinet UI** on an Obsidian Studio base (`#0B0B0A`) with flat editorial folder colors verified to 26/26 WCAG 2.1 AA/AAA contrast pairs.
- **Local ASCII `Plus lighter` pipeline** (`scripts/ascii-blend.mjs`) blending brightness-mapped monospaced glyphs over original artwork and photography.
- **Bilingual EN / PT-BR routes** (`/` and `/pt/`), 8 detailed case studies, `/open-source`, `/design` lightbox gallery, `/about` timeline, `/sound`, dedicated `/aulas` PT-BR tutoring landing page with static 4-question intake, and `/cv` public PDF (no phone number).
- **Automated guardrails** (`npm run verify`) protecting `/privacy.html`, internal links, private-repo redaction, and PT-BR copy hygiene.

## Local commands
```bash
npm install
npm run dev      # local preview at http://127.0.0.1:4321
npm run build    # static output in ./dist
npm run verify   # run all automated invariants against ./dist
```
