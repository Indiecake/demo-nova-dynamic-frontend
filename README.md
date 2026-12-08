# Nova Dynamics — Dynamic Page Renderer

Next.js (App Router) demo that renders a marketing page from CMS-like JSON via a `PageBuilder` component registry.

## Stack

- Next.js + TypeScript + Tailwind CSS
- Vitest + React Testing Library
- Docker multi-stage production image

## Local development

```bash
npm install
npm run dev
```

App: [http://localhost:3000](http://localhost:3000)

```bash
npm test
npm run build
npm start
```

## Docker

Production image via Compose (host **3000** → container **3000**):

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

## Project layout

```text
app/                 # App Router entry (layout, page, globals)
components/          # PageBuilder + section stubs + unknown fallback
data/data.json       # Hardcoded CMS-like blocks (includes unknown `slider`)
Dockerfile           # Multi-stage production build
docker-compose.yml   # Prod service on port 3000
```

See [AGENTS.md](AGENTS.md) for the full agent-facing spec and [PROMPT_LOG.md](PROMPT_LOG.md) for AI direction history.
