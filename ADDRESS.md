# ADDRESS.md — Decisions, Questions & Follow-Ups

This file records what was decided during implementation, what still needs your input, and what should improve next. The prototype is fully clickable and runs with no backend.

---

## 1. Decisions Made

| # | Decision | Why |
| :--- | :--- | :--- |
| 1 | **Navigation is a context-driven state machine** (`activeTab` + `activeFlow`), not React Navigation. | The prototype has no navigation dependency. `MainNavigator` in `App.tsx` swaps screens from context state. This keeps the prototype light; swap it for React Navigation during the `qualifil-mobile` merge. |  
| 2 | **Authentication accepts any non-empty credentials.** | Reviewers should not need a seeded password. Both Login and Sign-Up validate locally and enter the Dashboard. |
| 3 | **Sign-Up marks the resident `VERIFIED`.** | The AGENTS spec says the default must be `VERIFIED` so the submission flow works. Profile still has an interactive preview toggle for all five residency states. |
| 4 | **Action Plan enables “Proceed to Submission” after at least one document is attached.** | The spec says attaching documents enables the button. Required-document completeness is shown as `x/y attached` but is not a hard gate. |
| 5 | **Submission is disabled only when zero documents remain.** | Matches the AGENTS rule for the Delete action and avoids a dead end. |
| 6 | **Profile includes an interactive residency-state preview.** | AGENTS calls this optional; it makes all five states demonstrable without changing seed data. |
| 7 | **History cards expand to a stage timeline.** | The canonical `HistoryScreen` requires an “expanded application history & stage timeline.” Cards toggle open/closed. |
| 8 | **The canonical design file is `DESIGN_SYSTEM.md` (singular).** | AGENTS.md names `DESIGN_SYSTEM.md` in its directory structure. Your message said `DESIGN_SYSTEMS.md`; I kept the singular name to match AGENTS. Say the word if you want both renamed. |
| 9 | **Added `src/theme/status.ts`.** | Eligibility, application-stage, and residency badge colors are shared by several screens. Keeping them in one theme file avoids drift. |
| 10 | **Legacy mockup files were replaced.** | `colors.ts`, `mockData.ts`, `ProgramHeroSection.tsx`, `ChatAssistantWidget.tsx`, `DashboardWidgets.tsx`, and `ProgramDetailModal.tsx` were superseded by the canonical structure. |
| 11 | **Seed data is realistic but fictional.** | 4 Iloilo City programs, 2 history records (`BRGY_CLEARED`, `DISTRIBUTED`), 10 advice tips, and resident Maria Clara Santos. |
| 12 | **No external packages were added.** | The app still uses only Expo, React Native, `@expo/vector-icons`, and `react-native-safe-area-context`. |
| 13 | **The AI widget lives on `Home` and `Programs`; the advice bubble is `Home` only.** | The bubble covered history rows on `History`/`Profile`, and the launcher overlapped the Log Out button. Limiting the widget to the two discovery tabs keeps every hitbox clear. |
| 14 | **Semantic success green (`#16a34a`) is a deliberate accent.** | Used only for `VERIFIED` residency and `DISTRIBUTED` history badges (and uploaded-file checkmarks). It stays under ~3% of surface area, so the 70/15/15 brand split still reads correctly. Documented in `DESIGN_SYSTEM.md`. |
| 15 | **Dependencies were pinned to the Expo SDK 52 set.** | `expo-font@~13.0.4` is pinned; the hoisted `expo-font@58.x` from `@expo/vector-icons` broke the web runtime with `Module implementation must be a class`. |
| 16 | **`PrototypeDialog` replaces `Alert.alert`.** | `Alert.alert` is a no-op on React Native Web, so the bell and Log Out confirmation are in-app modals. This keeps both web preview and native builds clickable. |

---

## 2. Input Needed From You

1. **Document gate:** Should “Proceed to Submission” require **all** required documents, or is **one** enough? Current behavior is one. Tightening it is a small change in `ActionPlanScreen`.
2. **Sign-Up residency:** Should a newly created account start as `PENDING_REVIEW` (more realistic, but then the submission flow needs a bypass) or stay `VERIFIED` (current, demo-friendly)?
3. **Navigation merge:** Before copying this into `qualifil-mobile`, do you want React Navigation installed and the context navigator replaced? Current code is intentionally dependency-free.
4. **Profile editing:** The AICS program has an `UNKNOWN` income rule, but the canonical screen list has no profile editor. Do you want a small “Add income” action so reviewers can see `UNKNOWN → MET` live, or is the current guidance text enough?
5. **Login prefill:** Should the Login screen prefill demo credentials for faster review? Current behavior is blank inputs that accept anything non-empty.
6. **Document vault:** The original mockup had a Documents tab. The canonical AGENTS flow replaces it with `History` and document management inside Submission. Confirm that the vault is intentionally out of scope.

---

## 3. Improvements / TODO

### Before merging into `qualifil-mobile`
- Replace the context navigator with React Navigation (auth stack + resident tabs + action/submission stack).
- Replace seeded JSON with API calls from `qualifil-backend`; keep the JSON as fixtures for tests.
- Replace simulated uploads with `expo-image-picker` / `expo-document-picker` and real compression.
- Replace deterministic chat replies with the backend discovery endpoint.
- Keep the same screen/component names so the merge stays mechanical.

### Prototype polish
- Add a real app icon and splash screen using the circular `"logo"` mark.
- Add 2–3 sample document images for the preview modal instead of the drawn placeholder.
- Add subtle `LayoutAnimation` or `Animated` transitions for card expansion and advice rotation.
- Add haptic feedback on upload, delete, and submit.
- Add a proper `i18n` dictionary for EN / TL / HIL instead of mixed inline strings.
- Add an editable profile-income field to demonstrate `UNKNOWN → MET`.
- On short screens the Home tip bubble covers the second History card; consider moving the tip into the History section as an inline card.
- Add a “Reset prototype” action for reviewers.
- Add screenshot-based visual regression checks.

### Quality
- Add unit tests for `PrototypeContext` transitions (upload, delete, submit, history prepend, logout).
- Add component tests for disabled submit states and modal dismissal.
- Run an accessibility audit (labels, focus order, contrast, dynamic type).
- Test on a small Android device (360 × 640) to confirm the AI bubble and nav never overlap.
- Add a short screen-recording or GIF to the README.

---

## 4. Verification Performed

- `npx tsc --noEmit` — passes.
- `npx expo export --platform web` — bundles successfully (291 modules).
- Headless-Chrome click-through at **390 × 844** against the static export:
  - Login → Dashboard; advice tip rotates with **Next tip**.
  - Program card → Action Plan → upload 3 documents → Proceed.
  - Submission: preview modal, add document (3 → 4), delete document (4 → 3), submit.
  - Success modal issued `QF-2026-6420`; **Back to Dashboard** showed it first in History.
  - History tab timeline, Profile tab, residency preview chips, notifications dialog, Log Out confirmation.
  - Chat: `Bulig sa ospital` returned an AICS program card (preliminary-match wording).
  - Sign-Up: empty-form validation, then a full registration landed on the Dashboard.
  - No console errors, no uncaught exceptions, and `scrollWidth === 390` (no horizontal overflow).
- Manual QA script is in `IMPLEMENTATION.md` §5.

---

## 5. Files of Record

| Document | Purpose |
| :--- | :--- |
| `AGENTS.md` | Engineering rules, state contracts, verification checklist. |
| `DESIGN_SYSTEM.md` | Palette, spacing, typography, elevation, component specs. |
| `IMPLEMENTATION.md` | Phased build plan, build status, manual QA script. |
| `ADDRESS.md` | This file: decisions, questions, follow-ups. |
