# Agent & Engineering Guidelines (`AGENTS.md`)

**Repository Target:** `qualifil-mobile` (Resident-Only Clickable UI Prototype)  
**Stack:** React Native + Expo + TypeScript (`StyleSheet`, `@expo/vector-icons`, `react-native-safe-area-context`).

---

## 1. Prime Directives & Boundaries

1. **Strict Resident-Only Scope:**
   - Build **only** the Resident mobile experience.
   - Do **NOT** create Barangay staff queues, LGU rule builders, Superadmin provisioning screens, or role switchers.
2. **Static Clickable Prototype Architecture:**
   - Every screen, modal, form, document upload, document deletion, submission, and navigation transition must work end-to-end in memory using React state (`PrototypeContext`) seeded by static JSON files (`src/data/*.json`).
   - Do **NOT** make external HTTP requests, import backend SDKs, or require a running Django/FastAPI server.
3. **Mandatory Visual & Spatial Compliance:**
   - Enforce the **70% `#2562dd` / 15% `#d81522` / 15% `#f8ba09`** color palette defined in `DESIGN_SYSTEM.md`.
   - Enforce generous breathing room: `20px` horizontal gutters, `24px` vertical section spacing, `20px` card padding, and `116px` bottom scroll padding. Never pack multiple dense widgets into one section.
   - Render the brand logo strictly as a **circle containing the text `"logo"`**.

---

## 2. Canonical Directory Structure

Agents implementing or extending this prototype must adhere to the following modular structure:

```text
qualifil-mobile/
├── App.tsx                                  # Root SafeAreaProvider + PrototypeProvider + Navigator
├── DESIGN_SYSTEM.md                         # Visual tokens, spacing rules, component specs
├── AGENTS.md                                # Engineering rules, state contracts, verification checklist
├── IMPLEMENTATION.md                        # Phased build plan & acceptance criteria
└── src/
    ├── types/
    │   └── prototype.ts                     # TypeScript interfaces for User, Program, Doc, History, Chat
    ├── theme/
    │   ├── tokens.ts                        # Colors (70/15/15), 8pt spacing scale, typography, shadows
    │   └── status.ts                        # Shared eligibility, stage, and residency status colors
    ├── data/
    │   ├── programs.json                    # Seeded LGU assistance programs with rules & required docs
    │   ├── applicationHistory.json          # Initial JSON history records displayed on Dashboard
    │   ├── aiAdvice.json                    # Pool of randomized advice strings for floating AI widget
    │   └── residentProfile.json             # Default resident identity, residency status, household data
    ├── context/
    │   └── PrototypeContext.tsx             # Central in-memory state (auth, routes, docs, history, chat)
    ├── components/
    │   ├── LogoCircle.tsx                   # Circular emblem displaying "logo"
    │   ├── FloatingNavBar.tsx               # Detached pill bottom navigation bar (4 tabs)
    │   ├── FloatingChatWidget.tsx           # Lower-right AI launcher + randomized advice bubble
    │   ├── ProgramHeroContainer.tsx         # #2562dd Hero container with program carousel
    │   ├── DashboardHistorySection.tsx      # JSON-backed History list below the Hero section
    │   ├── DocumentPreviewModal.tsx         # Modal to inspect/view an uploaded document
    │   └── PrototypeDialog.tsx              # In-app confirm/notice dialog (Alert.alert is a no-op on web)
    └── screens/
        ├── LoginScreen.tsx                  # Resident login with circular "logo"
        ├── SignUpScreen.tsx                 # Resident registration with barangay & privacy consent
        ├── DashboardScreen.tsx              # Hero programs + History section + floating nav/chat
        ├── ProgramsCatalogScreen.tsx        # Full searchable/filterable list of programs
        ├── HistoryScreen.tsx                # Expanded application history & stage timeline
        ├── ProfileScreen.tsx                # Resident profile viewer, residency status & logout
        ├── ActionPlanScreen.tsx             # Eligibility checklist + document upload dropzones
        ├── SubmissionScreen.tsx             # Review docs (View / Delete / Add) + Submit CTA
        ├── SubmissionSuccessModal.tsx       # Confirmation modal with "Back to Dashboard" button
        └── ChatDiscoveryModal.tsx           # Conversational AI assistant (EN / TL / HIL)
```

---

## 3. Complete Screen Flow & State Machine

Agents must ensure there are **zero dead ends** across the entire application flow:

```text
[LoginScreen] <---> [SignUpScreen]
      │                   │
      └─────────┬─────────┘
                ▼
      ┌───────────────────┐
      │  DashboardScreen  │◄─────────────────────────────────────────┐
      │  • Hero Programs  │                                          │
      │  • History (JSON) │                                          │
      └─┬───────┬───────┬─┘                                          │
        │       │       │                                            │
        │       │       ├──(Floating Bottom Nav)──► [Programs / History / Profile]
        │       │                                                    │
        │       └────────(Lower-Right AI Widget)──► [ChatDiscoveryModal]
        │                                                    │       │
        ▼ (Tap Program Card)                                 ▼       │
[ActionPlanScreen] ◄───────────────────────────(Tap Matched Program) │
  • View MET / UNMET / UNKNOWN rules                                 │
  • Upload / Attach required documents                               │
        │                                                            │
        ▼ (Tap "Proceed to Submission")                              │
[SubmissionScreen]                                                   │
  • View attached documents ([DocumentPreviewModal])                 │
  • Delete document (#d81522 action)                                 │
  • Add additional document (+ Add Document sheet)                   │
        │                                                            │
        ▼ (Tap "Submit Application")                                 │
[SubmissionSuccessModal]                                             │
  • Appends new record to History state                              │
  • Displays generated Reference No. (QF-2026-XXXX)                  │
  • Tap "Back to Dashboard" ─────────────────────────────────────────┘
```

---

## 4. State Mutation & JSON Integration Rules

1. **Authentication State (`isAuthenticated`):**
   - App initializes on `LoginScreen` so reviewers can experience the circular `"logo"` and Login/Sign-Up flow first.
   - Submitting `LoginScreen` or `SignUpScreen` sets `isAuthenticated = true` and navigates to `DashboardScreen`.
   - Tapping **"Log Out"** on `ProfileScreen` sets `isAuthenticated = false` and returns to `LoginScreen`.
2. **Dashboard History Data (`applicationHistory.json` + Live State):**
   - On initialization, `PrototypeContext` loads `src/data/applicationHistory.json` into `historyList`.
   - When the resident clicks **"Submit Application"** on `SubmissionScreen`, `PrototypeContext` constructs a new `ApplicationHistoryItem`:
     ```ts
     {
       id: `app-${Date.now()}`,
       referenceNo: `QF-2026-${Math.floor(1000 + Math.random() * 9000)}`,
       programId: selectedProgram.id,
       programTitle: selectedProgram.title,
       agency: selectedProgram.agency,
       submittedDate: 'Dec 2, 2026',
       stage: 'SUBMITTED',
       statusLabel: 'Submitted • Pending Barangay Review',
       documentCount: stagedDocuments.length,
       note: 'Your application is now visible to Brgy. Jaro Proper and the LGU. Barangay review is pending.',
     }
     ```
   - This item is prepended to `historyList` so that when the resident clicks **"Back to Dashboard"** in `SubmissionSuccessModal`, the newly submitted application is immediately visible at the top of the Dashboard's **History** section.
3. **Document Upload, View, Delete & Add Mechanics:**
   - **Action Plan Upload:** Tapping an upload slot in `ActionPlanScreen` attaches a simulated `UploadedDocument` object (with `id`, `name`, `docType`, `fileSize`, `uploadedAt`, `previewSummary`) to `stagedDocuments` for the active program.
   - **Submission Page Management:**
     - **View:** Opens `DocumentPreviewModal` displaying the selected document's metadata and simulated scanned preview card.
     - **Delete:** Filters `doc.id` out of `stagedDocuments`. If `stagedDocuments.length === 0`, disable `"Submit Application"` and display a gentle prompt to add at least one document.
     - **Add:** Opens a lightweight simulated document picker (`Barangay Certificate of Indigency`, `PhilSys National ID`, `Certificate of Enrollment`, `Medical Abstract`, `Proof of Income`) and appends the chosen document to `stagedDocuments`.
4. **Lower-Right AI Widget & Randomized Advice (`aiAdvice.json`):**
   - On mount and whenever the resident taps **"Next tip"**, pick a random entry from `src/data/aiAdvice.json` (ensuring the newly picked index differs from the current index).
   - Clicking the widget body or circular launcher opens `ChatDiscoveryModal`, pre-seeding or accepting user messages in English, Tagalog, or Hiligaynon and returning clickable program recommendation cards.

---

## 5. Domain Fidelity Rules (`qualifil-mobile` Contracts)

* **Residency Verification States:** Support displaying `VERIFIED`, `PENDING_REVIEW`, `NEEDS_CORRECTION`, `UNVERIFIED`, and `REJECTED` on the Profile screen (defaulting to `VERIFIED` so the submission flow works smoothly, with an optional interactive toggle in Profile to preview how unverified states appear).
* **Deterministic Eligibility Labels:** Always render rule outcomes as `MET` (`#2562dd`), `UNMET` (`#d81522`), or `UNKNOWN` (`#9a7000` on `#fef8e6`). Never let the AI chat claim an application is "guaranteed approved"—frame AI outputs as preliminary discovery and guidance.
* **Trilingual Context:** Include realistic English, Tagalog, and Hiligaynon phrases in `aiAdvice.json` and `ChatDiscoveryModal` (e.g., *"Maayong adlaw!"*, *"Bulig sa ospital"*).

---

## 6. Agent Pre-Delivery Verification Checklist

Before concluding any implementation task, verify every item below:
- [ ] Only Resident screens exist (no Barangay/LGU/Superadmin UI).
- [ ] Color palette respects **70% `#2562dd`**, **15% `#d81522`**, **15% `#f8ba09`**.
- [ ] Screen horizontal padding is `20px`, section gaps are `24px`, card padding is `20px`, and bottom scroll clearance is `116px` (zero cramped sections).
- [ ] Brand logo renders as a circle labeled `"logo"`.
- [ ] Login and Sign-Up screens are both present and functional.
- [ ] Dashboard features the Hero container of available programs at the top and the JSON-backed History section below it.
- [ ] Bottom navigation is a detached floating pill bar (`Home`, `Programs`, `History`, `Profile`).
- [ ] Lower-right floating AI chat widget displays randomized advice and opens the AI chatbot interface on click.
- [ ] Action Plan screen allows uploading documents and has a `"Proceed to Submission"` button.
- [ ] Submission screen allows **viewing**, **deleting**, and **adding** documents before submitting.
- [ ] Submitting triggers a confirmation modal with a `"Back to Dashboard"` button that returns to `Home` with the new entry visible in History.
- [ ] Profile viewing screen displays complete resident details and verification status.

---

## 7. Verification Commands

Run these before concluding any task:

```bash
npx tsc --noEmit
npx expo export --platform web --output-dir .expo-export-check
```

The first command catches type errors. The second proves the whole app bundles for a real target. Delete `.expo-export-check/` afterward so it is not committed.

