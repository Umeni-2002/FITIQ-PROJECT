# FitIQ — Project Document

> A concise, shareable reference for teammates, investors, and stakeholders.  
> Use this document as source material for your Pitch Deck, Lean Canvas, and product walkthroughs.

---

## 1. Executive Summary

**FitIQ** is a dark-themed, AI-powered fitness web app that builds personalized workout sessions in seconds. It combines a conversational **Chat Coach** with a form-based **Session Generator** so users can create workouts the way they prefer: by talking or by clicking.

### In one sentence
> *“FitIQ turns any goal, equipment, and muscle-focus into a complete, coached workout — instantly.”*

### Key facts
| Item | Detail |
|------|--------|
| **Name** | FitIQ |
| **Tagline** | *Your AI training partner* |
| **Platform** | Web app (responsive, mobile-first) |
| **Status** | MVP / prototype live and running |
| **Target users** | Gym-goers, home-trainers, beginners to advanced |
| **Core value** | Personalized, safe, and actionable workouts with coaching cues and injury-risk warnings |

---

## 2. The Problem

1. **Generic plans** — Most apps give one-size-fits-all programs that ignore available equipment, injury history, and training level.
2. **Decision fatigue** — People waste gym time deciding what to do.
3. **Safety gaps** — Beginners don’t know form cues, injury risks, or prehab exercises.
4. **Input friction** — Typing forms is tedious; some users prefer natural language.

---

## 3. The Solution

FitIQ offers two fast paths to the same result: a personalized workout session.

| Flow | How it works | Best for |
|------|--------------|----------|
| **Chat Coach** | Natural-language conversation with an AI coach. The app extracts muscles, equipment, level, and goal, then generates the session. | People who want to “just say it” |
| **Session Generator** | Form-first interface: pick muscles, equipment, experience, goal, exercise count, and optional superset. | People who know exactly what they want |

Every generated session includes:

- **Warm-up** — Mobility and activation exercises specific to the target muscles.
- **Main exercises** — Matched to equipment, level, and goal, with sets/reps/rest.
- **Superset** (optional) — Two exercises paired back-to-back for conditioning.
- **Cool-down** — Stretches that release tension from the trained muscles.
- **Coaching cues** — AI-generated form reminders for each exercise.
- **Injury risk + prehab** — Human-curated warnings and warm-up drills.
- **Reference images** — Real exercise GIFs from the open-source `yuhonas/free-exercise-db`.

---

## 4. Target Users & Use Cases

| User | Scenario | Why they use FitIQ |
|------|----------|-------------------|
| **Beginner** | First day at the gym, unsure what to do | Gets a safe, complete plan matched to their level |
| **Busy professional** | 30-minute hotel gym session | Chooses available equipment, generates session instantly |
| **Home gym owner** | Only has dumbbells and a bench | Filters exercises to only what they own |
| **Experienced lifter** | Wants a hypertrophy push day with supersets | Sets exercise count, goal, and optional superset |
| **Coach / trainer** | Needs a quick program for a client | Uses Chat to generate and refine sessions in real time |

---

## 5. Core Features

### 5.1 Chat Coach
- AI-powered natural-language conversation.
- Extracts 4 key inputs: muscles, equipment, level, goal.
- Automatically builds a session once all inputs are known.
- Supports follow-up tweaks (“add a superset” or “swap dips for push-ups”).

### 5.2 Session Generator
- Chip selectors for **17 muscle groups** and **14 equipment types**.
- Exercise count stepper: **2–8 main exercises**.
- **Superset toggle** (Yes / No).
- Experience selector: any, beginner, intermediate, expert.
- Goal selector: weight loss, muscle gain, strength, endurance, general fitness.
- “Full Gym” one-click equipment select.

### 5.3 Workout Session Display
- Clean, card-based layout with sections: Warm-up, Main Lifts, Superset, Cool-down.
- Each exercise card shows:
  - Name, sets × reps, rest time
  - Reference GIF
  - Coaching cue
  - Injury risk warning
  - Prehab recommendation
- Lazy-loaded images with caching to avoid repeated requests.
- Animated entrance via Framer Motion.

### 5.4 Safety-First Design
- Every exercise in the database has a specific injury risk and prehab note.
- AI-generated coaching cues are tailored to the selected goal and level.
- Warm-up and cool-down blocks are included automatically.

---

## 6. User Flows

### Flow A: Chat Coach
```
User opens FitIQ → Sees greeting from AI coach
User types: “I want to hit chest and triceps today with dumbbells”
AI acknowledges and asks for missing details (level / goal)
User answers → AI generates session inline
Workout cards appear with warm-up, main lifts, cool-down
```

### Flow B: Session Generator
```
User opens Generator tab
Selects muscle groups: chest, triceps
Selects equipment: dumbbells, bench, bodyweight
Picks exercise count: 4
Toggles superset: Yes
Selects level: intermediate, goal: muscle gain
Clicks “Generate 4 Exercises + Superset”
Full session appears on the same page
```

---

## 7. Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Monorepo** | pnpm workspaces | Shared packages, consistent tooling |
| **Frontend** | React 19 + TypeScript | UI |
| **Build tool** | Vite | Dev server, HMR, production build |
| **Styling** | Tailwind CSS + Radix UI primitives | Dark, modern, accessible UI |
| **Animations** | Framer Motion | Page transitions, card entrances, nav pill |
| **Routing** | Wouter | Lightweight routing |
| **Forms / data** | React Hook Form + Zod | Validation and type safety |
| **Data fetching** | TanStack Query | API calls, loading states, caching |
| **Backend** | Express 5 (Node.js + esbuild) | API routes and LLM orchestration |
| **AI** | OpenAI SDK → NVIDIA API (`meta/llama-3.1-8b-instruct`) | Chat + coaching cue generation |
| **Exercise data** | Curated local DB + `yuhonas/free-exercise-db` | Exercise taxonomy + reference GIFs |
| **Icons** | Lucide React | Consistent iconography |
| **Deployment** | Replit artifacts & workflows | Preview and hosting |

---

## 8. Architecture

```
┌────────────────────────────┐
│      artifacts/fitiq       │  ← React + Vite + Tailwind
│      (Web Frontend)        │
└────────────┬───────────────┘
             │
             │ HTTP /api/*
             │
┌────────────▼───────────────┐
│   artifacts/api-server     │  ← Express + esbuild
│      (API Backend)         │
└────────────┬───────────────┘
             │
             ├─ /chat/message     → LLM extracts context + builds session
             ├─ /session/generate → form-based session builder
             ├─ /session/options    → muscles, equipment, levels, goals
             └─ /exercise-image     → exercise GIF lookup
```

### API endpoints
| Method | Endpoint | What it does |
|--------|----------|--------------|
| `POST` | `/api/chat/message` | Sends a chat message, returns AI reply + updated context + generated session |
| `POST` | `/api/session/generate` | Builds a session from explicit form input |
| `GET`  | `/api/session/options` | Returns all valid muscles, equipment, levels, goals |
| `GET`  | `/api/exercise-image?name=...` | Returns a reference GIF URL for an exercise |
| `GET`  | `/api/health` | Health check |

---

## 9. Data Model — Workout Session

```json
{
  "title": "Intermediate Chest + Triceps — Muscle Gain",
  "warmUp": [ { "name", "sets", "reps", "rest", "injuryRisk", "prehab" } ],
  "mainExercises": [ { "name", "sets", "reps", "rest", "injuryRisk", "prehab", "coachingCue" } ],
  "superset": {
    "exerciseA": { ... },
    "exerciseB": { ... },
    "rounds": 3
  },
  "coolDown": [ { ... } ]
}
```

### Exercise taxonomy
- **17 muscle groups**: abs, lower back, middle back, lats, traps, chest, shoulders, biceps, triceps, forearms, quads, hamstrings, glutes, calves, abductors, adductors, neck.
- **14 equipment types**: barbell, dumbbells, kettlebell, cable machine, bench, squat rack, pull-up bar, dip bars, resistance band, leg press machine, leg curl machine, calf raise machine, hyperextension bench, bodyweight.
- **4 levels**: any, beginner, intermediate, expert.
- **5 goals**: weight_loss, muscle_gain, strength, endurance, general_fitness.

---

## 10. Lean Canvas

| Section | Content |
|---------|---------|
| **Problem** | 1. Generic workout plans ignore equipment and level. 2. Beginners lack safety/form guidance. 3. Deciding what to do wastes gym time. |
| **Solution** | AI chat + form-based generator that builds personalized sessions with coaching cues, injury warnings, and reference images. |
| **Unique Value Proposition** | *“Get a safe, coached workout tailored to your exact equipment, goal, and level — in under 30 seconds.”* |
| **Unfair Advantage** | Purpose-built exercise database with injury risk + prehab notes; two input modes (chat and form) in one product. |
| **Customer Segments** | Gym beginners, busy professionals, home gym users, recreational athletes, personal trainers. |
| **Key Metrics** | Sessions generated, chat messages to completion, retention rate, NPS, time-to-session. |
| **Channels** | Replit preview, social media (Instagram/TikTok gym content), fitness forums, trainer partnerships, app stores (future). |
| **Cost Structure** | LLM API costs, image CDN, hosting, continued exercise database curation. |
| **Revenue Streams** | Freemium: free basic sessions; Pro subscription for advanced plans, saved workouts, tracking, and nutrition. |
| **Early Adopters** | Tech-savvy gym-goers and home-trainers who already use AI tools and want faster workout planning. |

---

## 11. Slide Deck Outline (PPT-ready)

Copy this outline into Google Slides / PowerPoint / Keynote. Each bullet is a slide.

1. **Title Slide**
   - FitIQ — Your AI Training Partner
   - One-liner: personalized workouts in seconds

2. **The Problem**
   - Generic plans
   - Decision fatigue
   - Safety gap for beginners

3. **The Solution**
   - Two input modes: Chat Coach + Session Generator
   - Same output: a complete, coached session

4. **How It Works (Demo)**
   - Chat flow: “chest and triceps with dumbbells” → session generated
   - Generator flow: chips + toggles → session generated

5. **Product Screenshots**
   - Chat page, Generator page, Workout session cards

6. **Key Features**
   - Warm-up, main lifts, superset, cool-down
   - Coaching cues + injury risk + prehab
   - Reference GIFs

7. **Target Users**
   - Beginners, busy professionals, home gym owners, advanced lifters, trainers

8. **Tech Stack**
   - React + Vite + Tailwind
   - Express backend
   - NVIDIA LLM via OpenAI SDK
   - Open-source exercise DB

9. **Lean Canvas Summary**
   - Problem / Solution / UVP / Segments / Revenue

10. **Roadmap**
    - Save workout history
    - Progress tracking
    - Mobile app
    - Pro subscription

11. **Ask**
    - Feedback, beta testers, pilot gym partners, or funding

12. **Contact / QR**
    - Replit preview link or landing page

---

## 12. UI Screenshots

> All screenshots are real captures from the running FitIQ app. Use them directly in your deck or canvas.

### 12.1 Chat Coach
![Chat Coach](screenshots/chat-page.jpg)

The **Chat Coach** page is the default landing experience. It opens with a friendly greeting and lets the user type naturally. The AI asks for missing details and renders the workout session inline once all four inputs are known.

**Key design points**
- Dark background with high-contrast white user bubbles.
- Rounded, iMessage-style chat bubbles.
- Floating input bar at the bottom with a send button.
- Animated typing indicator while the AI is working.

---

### 12.2 Session Generator
![Session Generator](screenshots/generate-page.jpg)

The **Session Generator** is a form-first alternative for users who prefer direct control. It uses chip selectors for muscles and equipment, a stepper for exercise count, and a toggle for supersets.

**Key design points**
- “Full Gym” button selects all equipment at once.
- Segmented progress bars for exercise count (2–8).
- Yes/No toggle for superset.
- Large white CTA button: “Generate N Exercises + Superset”.

---

### 12.3 Mobile Responsive
![Mobile View](screenshots/mobile-chat.jpg)

The same interface adapts cleanly to mobile. Chip selectors wrap, the stepper stays tappable, and the navigation collapses to a compact pill.

---

### 12.4 Workout Session Cards
![Workout Session](screenshots/workout-session-preview.jpg)

A generated session is broken into card sections: **Warm-up**, **Main Lifts**, **Superset**, and **Cool-down**. Each card shows sets/reps/rest, a reference GIF, a coaching cue, an injury risk warning, and a prehab recommendation.

**Key design points**
- Card-based layout with staggered entrance animation.
- Reference GIFs for visual form guidance.
- Color-coded safety blocks (amber for risk, blue for prehab).
- Typography hierarchy: exercise name → metrics → coaching → safety.

---

## 13. Competitive Positioning

| Competitor | FitIQ difference |
|------------|------------------|
| Freeletics / Jefit | FitIQ starts from a natural conversation, not just a form. |
| ChatGPT | FitIQ has structured exercise data, safety notes, and reference images — not just text. |
| Nike Training Club | FitIQ is equipment-aware and personalized, not pre-recorded videos. |
| Basic workout spreadsheets | FitIQ generates complete sessions instantly with safety guidance. |

---

## 14. Roadmap & Next Steps

### Short term (0–4 weeks)
- [ ] Save generated sessions to local history
- [ ] Mark exercises as complete during the workout
- [ ] Add “Regenerate” and “Swap exercise” actions
- [ ] Improve exercise image coverage for niche movements

### Medium term (1–3 months)
- [ ] User accounts and cloud sync
- [ ] Workout progress tracking (volume, PRs, streaks)
- [ ] Calendar / schedule planning
- [ ] Mobile app (React Native or PWA)

### Long term (3–12 months)
- [ ] Pro subscription: advanced analytics, nutrition, injury-modified plans
- [ ] Trainer / gym dashboard
- [ ] Wearable integrations (Apple Health, Strava, Garmin)
- [ ] Voice input for hands-free gym use

---

## 15. How to Run the Project

```bash
# 1. Install dependencies
pnpm install

# 2. Start the API server
pnpm --filter @workspace/api-server run dev

# 3. In a new terminal, start the web app
pnpm --filter @workspace/fitiq run dev

# 4. Open the preview URL in Replit (or visit http://localhost:80 locally)
```

**Required secrets**
- `NVIDIA_API_KEY` (or `OPENAI_API_KEY`) — for the LLM
- `SESSION_SECRET` — for backend sessions

**Note:** The current backend routes all NVIDIA keys to `https://integrate.api.nvidia.com/v1` automatically.

---

## 16. File Map for Developers

```
artifacts/
├── fitiq/                    # React frontend
│   ├── src/
│   │   ├── App.tsx           # Router + providers
│   │   ├── pages/
│   │   │   ├── ChatPage.tsx
│   │   │   ├── GeneratePage.tsx
│   │   │   └── not-found.tsx
│   │   ├── components/
│   │   │   ├── Navigation.tsx
│   │   │   └── WorkoutSessionDisplay.tsx
│   │   └── components/ui/    # Radix/Tailwind components
│   └── vite.config.ts
│
├── api-server/               # Express backend
│   └── src/
│       ├── app.ts
│       ├── index.ts
│       ├── lib/
│       │   ├── exercises.ts  # Exercise database + buildSession()
│       │   └── openai.ts     # LLM client config
│       └── routes/
│           ├── chat.ts
│           ├── session.ts
│           ├── exercise-image.ts
│           └── health.ts
```

---

## 17. Quick Stats

| Metric | Value |
|--------|-------|
| Exercise database | 40+ curated exercises across 17 muscle groups |
| Free exercise dataset | 873 exercises from `yuhonas/free-exercise-db` |
| Workout inputs | 4 (muscles, equipment, level, goal) |
| Exercise count range | 2–8 main exercises |
| UI modes | Chat + Form |
| Themes | Dark-mode only (for now) |

---

**End of document.**

Use this file as the single source of truth for product, design, and engineering discussions. For questions, open the running app and compare against the screenshots above.
