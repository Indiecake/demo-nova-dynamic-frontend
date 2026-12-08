# Nova Dynamics — Dynamic Page Renderer

Agent-facing project specification. Follow this document unless a later human instruction overrides it. Record AI direction history in [PROMPT_LOG.md](PROMPT_LOG.md).

## Goal

Build a **Dynamic Page Renderer** for a Nova Dynamics marketing page (B2B SaaS / ops platform). A hardcoded JSON file mimics a Headless CMS response. A `PageBuilder` maps each block `type` to a React component and renders the page without crashing on unknown types.

## Stack & tooling

| Concern | Choice |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Package manager | npm |
| Unit tests | Vitest + React Testing Library |
| Deploy | Multi-stage `Dockerfile` + `docker-compose.yml` |
| App port | 3000 |

## Architecture

```text
data/data.json  →  PageBuilder (registry)  →  section components
                              ↓
                     unknown type → visible fallback UI
```

1. Load hardcoded CMS-like data from [`data/data.json`](data/data.json).
2. `PageBuilder` iterates the block array in order.
3. Known `type` values resolve via a component registry.
4. Unknown `type` values render a visible fallback and **do not** stop the rest of the page.

## Required components

| Block `type` | Component | Role |
| --- | --- | --- |
| `hero` | `Hero` | Brand-forward first viewport |
| `pricing` | `Pricing` | Plan tiers |
| `features` | `Features` | Product capabilities |
| `cta` | `Cta` | Closing call to action |
| *(any other)* | `UnknownComponent` (fallback) | Visible “unknown type” message; keep rendering |

Do not register extra block types beyond the four known ones for this demo.

## Data contract

`data/data.json` is an array of objects:

```json
[
  { "type": "hero", "props": { } },
  { "type": "pricing", "props": { } }
]
```

### Shared shape

- `type` (string, required) — registry key
- `props` (object, required) — props passed to the matched component

### Required props by known type

**`hero`**

- `brand` (string) — product/company name (must be hero-level, not nav-only)
- `headline` (string)
- `subheadline` (string)
- `ctaLabel` (string)
- `ctaHref` (string)
- `imageSrc` (string) — full-bleed hero visual
- `imageAlt` (string)

**`pricing`**

- `title` (string)
- `subtitle` (string)
- `plans` (array of `{ name, price, description, features: string[], ctaLabel, ctaHref, highlighted?: boolean }`)

**`features`**

- `title` (string)
- `subtitle` (string)
- `items` (array of `{ title, description }`)

**`cta`**

- `title` (string)
- `subtitle` (string)
- `ctaLabel` (string)
- `ctaHref` (string)

### Demo data requirements

- Include all four known blocks with Nova Dynamics B2B SaaS / ops copy.
- Include **one unknown block** (e.g. `{ "type": "slider", "props": { ... } }`) so the live app shows the fallback.
- Order should read as a coherent landing page (hero first; unknown block may sit between known sections).

## PageBuilder behavior

- Iterate blocks in array order.
- Render the registered component for known types with `props`.
- For unknown types: render a visible fallback that includes the unknown `type` string (e.g. “Unknown component type: slider”).
- Never throw or blank the whole page because of an unknown type.
- Use a stable `key` per item (index is acceptable for this static demo).

## Tests

- Tooling: Vitest + React Testing Library.
- Required coverage for `PageBuilder`:
  - Renders known block types from sample data.
  - Given an unknown `type` (e.g. `slider`), the suite **does not crash**.
  - The UI shows visible unknown-type messaging.
  - Known blocks after an unknown block still render.

## Docker

- Multi-stage production `Dockerfile` (install → build → run).
- `docker-compose.yml` builds/runs the production image.
- Map host port **3000** → container port **3000**.

## Prompt log

- Append-only history of how humans directed the AI: [PROMPT_LOG.md](PROMPT_LOG.md).
- When you complete meaningful AI-directed work, append an entry there (do not rewrite past entries).

## Out of scope

- Real Headless CMS, API, or content admin
- Auth, payments, analytics backends
- Extra registered block types beyond hero / pricing / features / cta
- Dev-only Compose hot-reload service (prod Compose only unless later specified)

## Original brief

> Build a Dynamic Page Renderer using Next.js/Vue/React (App Router).
>
> 1. Create a hardcoded `data.json` that mimics a Headless CMS response (`[{ type, props }, ...]`).
> 2. Build a `PageBuilder` that iterates the array and renders the correct component.
> 3. Use AI to generate a unit test suite for unknown component types (app must not crash).
> 4. Deploy with Dockerfile / Docker Compose.
> 5. Provide a prompt log showing how the AI was directed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
