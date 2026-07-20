# FitIQ — AI Fitness Coach

A dark-themed AI fitness web app with two user flows:

- **Chat Coach** — conversational GPT-powered interface that gathers muscles, equipment, level, and goal, then returns a workout.
- **Session Generator** — form-first interface with chip selectors, exercise count stepper, and superset toggle.

This is a pnpm monorepo with a React frontend and an Express backend.

---

## Quick start from the zip file

### 1. Extract the zip

```bash
unzip fitiq-project.zip -d fitiq
cd fitiq
```

### 2. Install pnpm

This project uses pnpm workspaces. If you don't have pnpm installed:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

Or install it directly:

```bash
npm install -g pnpm
```

### 3. Install dependencies

```bash
pnpm install
```

This installs all workspace dependencies across the monorepo.

---

## Required environment variables

Create a `.env` file in the project root (or export the variables manually). The minimum required keys are:

```env
# Used by the OpenAI SDK to call the NVIDIA LLM endpoint
OPENAI_API_KEY=your-nvidia-api-key-or-openai-key

# Used for signed sessions/cookies
SESSION_SECRET=any-random-long-string

# Optional: only needed if you add a RapidAPI integration later
RAPIDAPI_KEY=your-rapidapi-key
```

> **Note:** FitIQ is currently configured to use the NVIDIA API (`meta/llama-3.1-8b-instruct`) through the OpenAI SDK. You can switch to a different provider by editing `artifacts/api-server/src/lib/openai.ts`.

---

## Run the app in development

You need to start both the backend and the frontend. They must run at the same time.

### Start the backend

```bash
pnpm --filter @workspace/api-server run dev
```

The backend reads the port from the `PORT` environment variable and defaults to `8080` if not set.

### Start the frontend

In a second terminal:

```bash
cd /home/runner/workspace
pnpm --filter @workspace/fitiq run dev
```

The frontend reads the port from `PORT` and the API base path from `BASE_PATH`. If you are using Replit, these are already configured in the artifact workflow. On your own machine, set them before running:

```bash
PORT=3000 BASE_PATH=/ pnpm --filter @workspace/fitiq run dev
```

Then open the frontend URL in your browser. If you are running locally, the backend API is expected to be available at the same host under the `BASE_PATH` prefix (e.g., `http://localhost:3000/api` when `BASE_PATH=/api`).

---

## Build for production

### Backend

```bash
pnpm --filter @workspace/api-server run build
```

Output is written to `artifacts/api-server/dist/`. To run the production build:

```bash
pnpm --filter @workspace/api-server run start
```

### Frontend

```bash
PORT=20237 BASE_PATH=/ pnpm --filter @workspace/fitiq run build
```

Output is written to `artifacts/fitiq/dist/public/`. To preview the production build locally:

```bash
PORT=20237 BASE_PATH=/ pnpm --filter @workspace/fitiq run serve
```

> `PORT` and `BASE_PATH` are required at build time because they are embedded into the bundle.

---

## Project structure

```text
fitiq/
├── artifacts/
│   ├── fitiq/               # React frontend (Vite + Tailwind + Radix UI)
│   ├── api-server/          # Express backend (TypeScript + esbuild)
│   └── mockup-sandbox/      # Component preview server (used by the canvas)
├── docs/                    # Teammate docs: Lean Canvas, PPT outline, screenshots
├── exports/                 # Zip file of the project
├── package.json             # Root workspace config
├── pnpm-workspace.yaml      # pnpm workspace definition
└── README.md                # This file
```

---

## Key packages and scripts

| Workspace | Dev script | Build script | Start script |
|-----------|------------|--------------|--------------|
| `@workspace/fitiq` | `pnpm run dev` | `pnpm run build` | `pnpm run serve` |
| `@workspace/api-server` | `pnpm run dev` | `pnpm run build` | `pnpm run start` |

---

## How it works

- The frontend makes API calls to `BASE_PATH` (default `/api`).
- The backend exposes routes for chat, session generation, and exercise images.
- The backend uses OpenAI/NVIDIA to generate or enhance workout plans, and a curated exercise database with fuzzy fallback to the `yuhonas/free-exercise-db` dataset for exercise GIFs.

---

## Deploy

If you are using Replit, open the **Publishing** pane and click **Publish**. Make sure the following secrets are set in the production environment:

- `OPENAI_API_KEY`
- `SESSION_SECRET`

The frontend artifact's production build step already injects `PORT` and `BASE_PATH` so the bundle is built correctly.

---

## Troubleshooting

### `vite.config.ts` throws about missing `PORT` or `BASE_PATH`

Set them before building or running the frontend:

```bash
export PORT=20237
export BASE_PATH=/
```

### `pnpm install` fails with workspace errors

Make sure you are running `pnpm install` from the project root, not from inside an artifact.

### Backend fails to connect to the LLM

Check that `OPENAI_API_KEY` is exported and valid. The backend uses the NVIDIA API endpoint by default. If you want to use OpenAI directly, change the `baseURL` in `artifacts/api-server/src/lib/openai.ts`.
# FITIQ-PROJECT
# FITIQ-PROJECT
