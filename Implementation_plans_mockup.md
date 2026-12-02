# Resident UI Prototype — Implementation Plan (`IMPLEMENTATION.md`)

**Project:** `qualifil-mobile` (Resident-Only Clickable Prototype)  
**Objective:** Build a complete, breathable, static interactive prototype covering all tentative resident journeys from authentication through program discovery, action plan document uploads, submission management, confirmation, history tracking, and profile viewing.

---

## 1. End-to-End Resident User Flows

This implementation delivers six interconnected flows with zero dead ends:

1. **Flow A — Onboarding & Authentication:**  
   `LoginScreen` (circular `"logo"`, credentials, Sign In) ↔ `SignUpScreen` (circular `"logo"`, full name, Barangay picker, mobile number, privacy consent, Create Account) → `DashboardScreen`.
2. **Flow B — Dashboard Exploration & Randomized AI Guidance:**  
   `DashboardScreen` presents:
   - Top minimalist header with compact circular `"logo"` and verified residency badge.
   - **Hero Section:** `#2562dd` rounded container with horizontal snap-cards of available LGU programs.
   - **History Section:** Clean vertical list below the hero powered by `applicationHistory.json`.
   - **Lower-Right Floating AI Widget:** Displays randomized resident advice from `aiAdvice.json` and opens `ChatDiscoveryModal` on tap.
   - **Floating Bottom Nav:** Detached pill bar switching smoothly between `Home`, `Programs`, `History`, and `Profile`.
3. **Flow C — Conversational AI Program Discovery:**  
   Resident taps the lower-right floating AI widget → `ChatDiscoveryModal` opens → resident taps a guided prompt chip or types in English, Tagalog, or Hiligaynon → AI responds with matched program cards → tapping a matched card launches `ActionPlanScreen`.
4. **Flow D — Action Plan & Document Upload:**  
   Resident selects a program from the Dashboard Hero, Programs tab, or AI Chat → `ActionPlanScreen` displays deterministic rules (`MET`, `UNMET`, `UNKNOWN`) and interactive document upload slots → resident uploads required files → taps **"Proceed to Submission"**.
5. **Flow E — Submission Review (View / Delete / Add) & Confirmation Modal:**  
   `SubmissionScreen` displays all attached documents → resident can **View** any document in `DocumentPreviewModal`, **Delete** unwanted documents (`#d81522`), or **Add** additional documents → taps **"Submit Application"** → `SubmissionSuccessModal` displays confirmation & reference number → tapping **"Back to Dashboard"** updates the Dashboard History list and returns to `Home`.
6. **Flow F — Resident Profile Viewing:**  
   Resident taps `Profile` in the floating bottom nav → `ProfileScreen` displays verified residency status, personal & household attributes, language preference (`EN` / `TL` / `HIL`), and **Log Out**.

---

## 2. Phased Implementation Roadmap

### Phase 1: Theme Tokens, TypeScript Contracts & Static JSON Data
* **Deliverables:**
  * `src/theme/tokens.ts`: Export `COLORS` (70% `#2562dd`, 15% `#d81522`, 15% `#f8ba09`, plus neutral surfaces), `SPACING` (`screenX: 20`, `cardPad: 20`, `sectionGap: 24`, `bottomSafe: 116`), `TYPOGRAPHY`, and `SHADOWS`.
  * `src/types/prototype.ts`: Define `ResidentProfile`, `ProgramItem`, `EligibilityRule`, `UploadedDocument`, `ApplicationHistoryItem`, `AdviceTip`, and `ChatMessage`.
  * `src/data/programs.json`: 4 realistic Iloilo City LGU programs (*AICS Medical & Hospitalization Aid*, *Iloilo Tertiary Educational Subsidy*, *Micro-Enterprise Livelihood Starter Kit*, *Emergency Shelter Repair Assistance*) with rules and required documents.
  * `src/data/applicationHistory.json`: 2 pre-existing historical applications (`BRGY_CLEARED` and `DISTRIBUTED`) so the Dashboard History section is immediately rich and verifiable on first load.
  * `src/data/aiAdvice.json`: 10 randomized, domain-accurate resident advice tips spanning eligibility, OCR document clarity, deadlines, and Hiligaynon/Tagalog support.
  * `src/data/residentProfile.json`: Complete resident profile for *Maria Clara Santos* (`Brgy. Jaro Proper`, `Iloilo City LGU`, `VERIFIED`).

### Phase 2: Global State & Navigation Controller (`PrototypeContext.tsx`)
* **Deliverables:**
  * Manage `isAuthenticated` (`false` initially to showcase Login/Sign-Up).
  * Manage `activeTab` (`'Home' | 'Programs' | 'History' | 'Profile'`).
  * Manage `activeFlowScreen` (`null | 'ActionPlan' | 'Submission'`) and `selectedProgram`.
  * Manage `stagedDocuments` (pre-seeded or dynamically uploaded per program, supporting `uploadDocument()`, `deleteDocument(id)`, and `addDocument(doc)`).
  * Manage `historyItems` initialized from `applicationHistory.json`, with `submitCurrentApplication()` generating a reference ID (`QF-2026-XXXX`), prepending the new record to `historyItems`, and opening `SubmissionSuccessModal`.
  * Manage `currentAdvice` with `randomizeAdvice()` selecting a non-repeating tip from `aiAdvice.json`.

### Phase 3: Circular `"logo"` & Authentication Screens (`LoginScreen`, `SignUpScreen`)
* **Deliverables:**
  * `src/components/LogoCircle.tsx`: Reusable circular emblem (`borderRadius: 999`, `#2562dd` fill, `#f8ba09` border, centered white text `"logo"`).
  * `src/screens/LoginScreen.tsx`: Generous top spacing (`48px`), `68px` circular `"logo"`, clean `"Welcome Back"` header, email/mobile & password inputs (`padding: 16`, `borderRadius: 14`), `#2562dd` Sign In button, and link to Sign-Up.
  * `src/screens/SignUpScreen.tsx`: `68px` circular `"logo"`, full name, Barangay selector pill list (`Brgy. Jaro Proper`, `Brgy. Molo`, `Brgy. Mandurriao`, `Brgy. La Paz`), mobile number, password, Data Privacy Act consent toggle, and `#2562dd` Create Account CTA.

### Phase 4: Breathable Dashboard, Floating Nav & Lower-Right AI Widget
* **Deliverables:**
  * `src/components/ProgramHeroContainer.tsx`: `#2562dd` hero container (`marginHorizontal: 20`, `borderRadius: 24`, `padding: 20`) with `"AVAILABLE ASSISTANCE"` eyebrow, `"Programs for You"` heading, `"See All"` pill, and horizontal snap-carousel of program cards.
  * `src/components/DashboardHistorySection.tsx`: Separated by `24px` vertical margin; renders `historyItems` from `applicationHistory.json` + live submissions with clean spacing, reference number, date, and color-coded status pills.
  * `src/components/FloatingNavBar.tsx`: Detached floating pill navigation bar (`bottom: 20`, `left: 24`, `right: 24`, `borderRadius: 33`) with `Home`, `Programs`, `History`, and `Profile`.
  * `src/components/FloatingChatWidget.tsx`: Fixed at `bottom: 100`, `right: 20`; displays the `#2562dd` circular launcher (`#f8ba09` badge) paired with a dismissible `#fef8e6` randomized advice bubble that rotates tips from `aiAdvice.json` and opens `ChatDiscoveryModal`.
  * `src/screens/ChatDiscoveryModal.tsx`: Interactive AI assistant supporting English, Tagalog, and Hiligaynon queries with clickable program match cards that route directly to `ActionPlanScreen`.

### Phase 5: Action Plan, Submission Document Manager & Confirmation Modal
* **Deliverables:**
  * `src/screens/ActionPlanScreen.tsx`:
    * Displays program overview, deterministic rules (`MET` in `#2562dd`, `UNMET` in `#d81522`, `UNKNOWN` in `#f8ba09`), and required document upload dropzones.
    * Tapping an upload dropzone attaches a mock document with instant visual confirmation.
    * Bottom sticky bar with full-width `#2562dd` **"Proceed to Submission"** button.
  * `src/screens/SubmissionScreen.tsx`:
    * Displays staged documents in breathable cards (`padding: 16`, `gap: 12`).
    * **View Button:** Opens `DocumentPreviewModal` with document preview details.
    * **Delete Button (`#d81522`):** Removes the document from the list immediately.
    * **Add Document Button (`+ Add Document`):** Opens an attachment sheet allowing residents to add extra supporting documents.
    * **Submit Application Button:** Finalizes submission and triggers `SubmissionSuccessModal`.
  * `src/screens/SubmissionSuccessModal.tsx`:
    * Displays confirmation icon, generated reference code (`QF-2026-XXXX`), confirmation summary, and a primary `#2562dd` **"Back to Dashboard"** button that returns to `DashboardScreen` with the newly added History item at the top.

### Phase 6: Resident Profile Viewing (`ProfileScreen.tsx`)
* **Deliverables:**
  * Clean breathable layout (`20px` gutters, `24px` section gaps).
  * Identity header with circular `"logo"` accent, resident full name, Barangay/LGU location, and Residency Verification badge (`VERIFIED`).
  * Structured cards for Personal Details, Household & Socio-Economic Attributes, and App Language (`English`, `Tagalog`, `Hiligaynon`).
  * Outlined `#d81522` **Log Out** button at the bottom (with `116px` scroll clearance above the floating nav).

---

## 3. Acceptance & Quality Assurance Matrix

| Flow / Feature | Verification Criteria | Expected Behavior |
| :--- | :--- | :--- |
| **Visual Balance** | Inspect all screens | `#2562dd` dominates (~70%); `#d81522` (~15%) appears only on delete/unmet/urgent cues; `#f8ba09` (~15%) highlights AI tips & pending review badges. |
| **Breathing Room** | Measure layout gutters & gaps | `20px` horizontal screen padding, `24px` between sections, `20px` inside major cards, `116px` bottom scroll padding; zero overlapping floating controls. |
| **Logo Spec** | Inspect Auth & Header | Renders as a circle containing the exact lowercase text `"logo"`. |
| **Auth Flow** | Test Login & Sign-Up | Both forms validate non-empty inputs, switch cleanly between Login/Sign-Up, and enter the Dashboard. |
| **Dashboard Layout** | Inspect `Home` screen | Hero container of available programs sits at the top; JSON-backed History section sits cleanly below it; floating nav sits at bottom; AI chat widget floats at lower-right. |
| **AI Widget & Advice** | Tap lower-right widget | Displays randomized advice from `aiAdvice.json`; tapping rotates advice or opens `ChatDiscoveryModal`. |
| **Action Plan Upload** | Select program → Upload docs | Tapping upload dropzones attaches documents and enables **"Proceed to Submission"**. |
| **Submission Page** | Review, Delete, Add docs | Tapping **View** opens preview modal; tapping **Delete** removes doc; tapping **Add** appends doc; tapping **Submit** opens confirmation modal. |
| **Confirmation Loop** | Tap **"Back to Dashboard"** | Closes modal, navigates to `Home`, and shows the newly submitted application at the top of the Dashboard **History** section. |
| **Profile Viewing** | Tap `Profile` in floating nav | Displays resident info, residency verification status, household attributes, and working **Log Out** button.

---

## 4. Build Status

All phases are implemented in the current prototype.

| Phase | Status | Notes |
| :--- | :--- | :--- |
| 1 — Tokens, types, JSON seeds | Done | `tokens.ts`, `prototype.ts`, 4 programs, 2 history records, 10 advice tips, resident profile. |
| 2 — Prototype context | Done | Auth, tabs, flow screens, per-program document staging, submission, advice, chat, previews. |
| 3 — Logo + auth | Done | Login and Sign-Up validate locally; Sign-Up records barangay and privacy consent. |
| 4 — Dashboard, nav, AI widget | Done | Hero carousel, JSON-backed history, floating pill nav, randomized advice, trilingual chat. |
| 5 — Action Plan + Submission | Done | Rules, upload slots, view/delete/add documents, success modal with reference number. |
| 6 — Profile | Done | Full profile, residency badge, interactive residency preview, logout. |

### Deliberate prototype simplifications

1. **Navigation** is a context-driven state machine (`activeTab` + `activeFlow`), not React Navigation. This keeps the prototype dependency-free; see `ADDRESS.md` before merging into `qualifil-mobile`.
2. **Authentication** accepts any non-empty credentials. Sign-Up marks the prototype resident as `VERIFIED` so the full submission flow can be explored.
3. **Action Plan** enables **Proceed to Submission** once at least one document is attached. Required-document completeness is shown as `x/y attached` but is not a hard gate in this prototype.
4. **Document uploads** are simulated objects. No camera, file picker, storage, or OCR call is made.
5. **AI chat** is deterministic keyword matching over the seeded programs. It never claims guaranteed approval and always labels matches as preliminary.
6. **Dialogs** use `PrototypeDialog` instead of `Alert.alert`, which React Native Web does not implement.
7. **AI widget placement** is limited to `Home` (bubble + launcher) and `Programs` (launcher). `History` and `Profile` stay clear of floating overlays.

---

## 5. Manual QA Script

Run the app with `npm start` and walk this script on a phone-sized viewport:

1. **Auth:** Sign in with any non-empty email/mobile and password. Confirm the Dashboard appears.
2. **Sign-Up:** Log out, open Sign-Up, try submitting empty (error appears), then complete the form and consent. Confirm the Dashboard appears.
3. **Dashboard:** Confirm the circular `"logo"`, verified badge, Hero carousel, History section, floating pill nav, and lower-right AI tip.
4. **AI tip:** Tap **Next tip** twice; confirm the text changes. Tap **×**; confirm only the launcher remains. Tap the launcher; confirm the chat opens.
5. **Chat:** Tap **Bulig sa ospital**; confirm an AICS program card appears. Tap it; confirm the Action Plan opens.
6. **Action Plan:** Confirm MET / UNMET / UNKNOWN colors. Upload all required documents; confirm each slot switches to attached. Tap an attached slot; confirm the preview modal opens and closes.
7. **Submission:** Confirm the applicant and program summary. View a document, delete one (count decreases), then add one from the picker. Delete all documents; confirm **Submit Application** disables. Add one back.
8. **Submit:** Tap **Submit Application**; confirm the success modal shows a `QF-2026-XXXX` reference. Tap **Back to Dashboard**; confirm the new application is first in History.
9. **History:** Open the History tab; expand the new application; confirm the stage timeline shows Submitted as current. Confirm existing cleared and distributed records render correctly.
10. **Profile:** Open Profile; confirm all resident details and the residency badge. Tap each residency preview chip; confirm the badge changes. Tap **Log Out** and confirm the login screen returns.
11. **Layout:** Confirm 20px gutters, 24px section gaps, 20px card padding, no overlap between the floating nav and AI widget, and 116px bottom scroll clearance.

---

## 6. Known Follow-Ups

See `ADDRESS.md` for the decisions and improvements that need input before this prototype is merged into `qualifil-mobile`.
 |
