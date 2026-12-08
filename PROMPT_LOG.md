# Prompt log

Append-only record of how humans directed the AI on this project. Linked from [AGENTS.md](AGENTS.md).

## Entry format

Add new entries at the **bottom**. Do not edit or delete prior entries.

```markdown
### YYYY-MM-DD — short title

- **Prompt / direction:** what was asked
- **Decisions:** what was locked
- **Outcome:** what changed in the repo (files / behavior)
```

---

### 2026-12-08 — Project spec design interview

- **Prompt / direction:** Define project details via structured Q&A, then update `AGENTS.md` into a full agent-facing spec (not app scaffold yet).
- **Decisions:**
  - Framework: Next.js (App Router), TypeScript, Tailwind CSS, npm
  - Docs: full project spec in `AGENTS.md`; separate linked `PROMPT_LOG.md`
  - Blocks: `hero`, `pricing`, `features`, `cta`
  - Unknown type: visible fallback; keep rendering
  - Tests: Vitest + React Testing Library
  - Docker: multi-stage Dockerfile + Compose (prod app on port 3000)
  - Product: Nova Dynamics — B2B SaaS / ops platform
  - Demo `data/data.json`: known blocks plus one unknown block (e.g. `slider`)
- **Outcome:** Rewrote `AGENTS.md`; created this `PROMPT_LOG.md`. App code deferred until implementation is requested.

### 2026-12-08 — Project foundation scaffold

- **Prompt / direction:** Generate the foundation of the project, Docker configuration, docker-compose file, and project structure (per approved plan).
- **Decisions:**
  - Scaffold Next.js App Router + TypeScript + Tailwind (npm) at repo root
  - Structural stubs only for Hero / Pricing / Features / Cta / UnknownComponent / PageBuilder
  - Minimal `data/data.json` with four known blocks plus unknown `slider`
  - Vitest + RTL deps/config and `npm test` script; full PageBuilder suite deferred
  - Multi-stage production `Dockerfile` + `docker-compose.yml` on port 3000 (`output: "standalone"`)
  - Polished marketing UI deferred
- **Outcome:** Restored project `AGENTS.md` (kept Next.js agent rule blocks); added `app/`, `components/`, `data/data.json`, `public/hero-placeholder.svg`, `vitest.config.ts`, `vitest.setup.ts`, `Dockerfile`, `docker-compose.yml`, `.dockerignore`, and README run/deploy notes.

### 2026-12-08 — Polished marketing UI

- **Prompt / direction:** Replace structural stubs in Hero / Features / Pricing / Cta / UnknownComponent with a coherent Nova Dynamics B2B SaaS landing design; keep data contract and registry; enrich copy/images only if needed.
- **Decisions:**
  - Visual system: “Control-room clarity” (ink / mist / teal / gold); Syne + Source Sans 3
  - Full-bleed brand-first hero; divider Features; interactive Pricing panels; atmospheric Cta; signal Unknown fallback
  - CSS-only motion (hero rise, feature settle, CTA press) with reduced-motion respect
  - No extra registered block types; four known blocks + unknown `slider` retained
- **Outcome:** Updated `app/layout.tsx`, `app/globals.css`, all five section components, `public/hero-placeholder.svg`, light `data/data.json` copy polish, and `PageBuilder` main rhythm class.

### 2026-12-08 — PageBuilder unit tests

- **Prompt / direction:** Add a Vitest + React Testing Library suite for PageBuilder covering known blocks from sample data, unknown type non-crash, visible unknown-type messaging (with type string), and known blocks after an unknown block still rendering.
- **Decisions:**
  - Colocate suite as `components/PageBuilder.test.tsx`
  - Use real `data/data.json` fixture plus a minimal slider-only case for the non-crash assertion
  - Assert via section `data-testid` hooks and `Unknown component type: slider` text
- **Outcome:** Added `components/PageBuilder.test.tsx` covering the four required behaviors.
