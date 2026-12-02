# Qualifil Resident Mobile UI Prototype

A static, clickable resident-only prototype for **Qualifil**, built with React Native + Expo + TypeScript. It demonstrates the complete resident journey with in-memory state and seeded JSON — no backend, no HTTP calls, no real uploads.

## Run

```bash
npm install
npm start
```

Then open the Expo Go app or press `w` for the web preview. To verify the build:

```bash
npm run typecheck
npm run export:web
```

## Flow

```text
Login / Sign-Up
      ↓
Dashboard (Hero programs + History)
      ↓
Action Plan (MET / UNMET / UNKNOWN + document uploads)
      ↓
Submission (view / delete / add documents)
      ↓
Success modal (QF-2026-XXXX reference)
      ↓
Dashboard History → History tab → stage timeline
```

The floating pill nav reaches **Home**, **Programs**, **History**, and **Profile**. The lower-right AI widget (Home and Programs) rotates advice on Home and opens a trilingual program guide.

## Docs

| File | Purpose |
| :--- | :--- |
| `AGENTS.md` | Engineering rules, state contracts, verification checklist. |
| `DESIGN_SYSTEM.md` | Palette, spacing, typography, elevation, component specs. |
| `Implementation_plans_mockup.md` | Phased build plan, build status, manual QA script. |
| `ADDRESS.md` | Decisions, open questions, and follow-ups. |

## Palette

- **Primary Blue `#2562dd` (70%)** — hero, primary CTAs, active tabs, MET rules, progress.
- **Crimson Red `#d81522` (15%)** — delete actions, UNMET rules, urgent deadlines, alerts.
- **Warm Gold `#f8ba09` (15%)** — AI guidance, UNKNOWN rules, pending review, highlights.

## Structure

```text
App.tsx                       # SafeAreaProvider + PrototypeProvider + navigator
src/types/prototype.ts        # Domain and UI types
src/theme/tokens.ts           # Colors, spacing, typography, shadows
src/theme/status.ts           # Status badge colors
src/data/*.json               # Seeded programs, history, advice, profile
src/context/PrototypeContext.tsx
src/components/*              # Logo, nav, AI widget, hero, history, preview
src/screens/*                 # Auth, dashboard, catalog, history, profile, flow
```

## Notes

- All data is fictional and for demonstration only.
- Eligibility and document checks are preliminary. Final approval and selection belong to authorized LGU personnel.
- Document uploads are simulated; no camera or file picker is used.
