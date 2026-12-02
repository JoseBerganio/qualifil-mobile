# Qualifil Resident Mobile — Design System (`DESIGN_SYSTEM.md`)

**Version:** 2.0 (Resident-Only Static Clickable Prototype)  
**Target Platform:** Mobile (`qualifil-mobile` — React Native + Expo + TypeScript)  
**Aesthetic Direction:** Calm Civic Minimalism — airy, high-trust, uncrowded, and effortless to navigate.

---

## 1. Design Philosophy & Visual Principles

Residents using **Qualifil** are often applying for urgent medical, educational, or livelihood assistance on mid-range mobile devices under stressful circumstances. The interface must never feel like an intimidating government spreadsheet or a cluttered portal.

1. **Breathing Room Over Density:** Whitespace is an active structural element. Every section, card, and interactive control must have generous margins so the resident's eye immediately knows where to look and where to tap.
2. **One Primary Purpose Per Section:** Each visual block answers a single question:
   - *Hero Section:* "What assistance programs can I apply for right now?"
   - *Dashboard History Section:* "What have I already applied for, and what is its status?"
   - *Floating AI Widget:* "Need help finding the right program or advice?"
   - *Floating Bottom Nav:* "Where do I want to go next?"
3. **Deterministic Clarity:** Eligibility criteria (`MET`, `UNMET`, `UNKNOWN`) and document statuses are communicated through clear color coding, plain-language labels, and familiar icons—never technical jargon.
4. **Thumb-Friendly Ergonomics:** Primary actions, floating navigation, and the lower-right AI assistant launcher sit comfortably within natural one-handed thumb reach, with zero overlapping hitboxes.

---

## 2. Color System & Strict 70 / 15 / 15 Distribution

The interface enforces a disciplined **70% Primary Blue / 15% Crimson Red / 15% Warm Gold** brand balance layered over calm off-white neutral surfaces.

### 2.1 Brand Palette Tokens

| Token Name | Hex Value | Target Ratio | Semantic Role & Allowed Surfaces |
| :--- | :--- | :--- | :--- |
| `colors.primary` | **`#2562dd`** | **70%** | **Main Brand Blue.** Anchors the Dashboard Hero container, circular `"logo"` mark, primary CTA buttons (`Sign In`, `Proceed to Submission`, `Submit Application`), active floating nav pill, progress bars, and `MET` eligibility checkmarks. |
| `colors.primaryDark` | **`#1b49a8`** | *(Part of 70%)* | Active/pressed state for `#2562dd` buttons and high-contrast interactive borders. |
| `colors.primaryLight` | **`#eef3fd`** | *(Part of 70%)* | Soft tinted icon badges, selected chip fills, and secondary card highlights. |
| `colors.primarySoft` | **`#dbe6fc`** | *(Part of 70%)* | Subtle border rings on primary callouts and secondary badge outlines. |
| `colors.crimson` | **`#d81522`** | **15%** | **Urgent & Destructive Accent.** Reserved strictly for `UNMET` eligibility rules, **Delete Document** actions on the Submission page, urgent `"Closing Soon"` deadline pills, notification alert dots, and form validation errors. |
| `colors.crimsonLight` | **`#fdecee`** | *(Part of 15%)* | Tinted background for delete buttons, error banners, and `UNMET` status chips. |
| `colors.gold` | **`#f8ba09`** | **15%** | **Guidance & Pending Accent.** Highlights the lower-right AI Chatbot sparkle badge, randomized advice callouts, `UNKNOWN` eligibility criteria, `"Barangay Cleared / LGU Review"` in-progress pipeline states, and `"High Match"` tags. |
| `colors.goldDark` | **`#9a7000`** | *(Part of 15%)* | High-contrast dark amber text used on top of `goldLight` surfaces for WCAG AA legibility. |
| `colors.goldLight` | **`#fef8e6`** | *(Part of 15%)* | Soft warm background for AI advice speech bubbles and pending/review status pills. |

### 2.2 Neutral Surface & Typography Tokens

| Token Name | Hex Value | Usage |
| :--- | :--- | :--- |
| `colors.background` | **`#f6f8fc`** | Primary screen canvas. Cool off-white provides effortless separation from pure white cards without harsh borders. |
| `colors.surface` | **`#ffffff`** | Elevated cards, History items, Action Plan checklist rows, Submission document rows, floating nav pill, and modal sheets. |
| `colors.border` | **`#e4e9f2`** | Subtle `1px` structural hairline borders around cards and inputs. |
| `colors.textPrimary` | **`#0f172a`** | Primary headings, program titles, input text, and high-priority labels. |
| `colors.textSecondary` | **`#475569`** | Subtitles, agency names, helper descriptions, and metadata. |
| `colors.textMuted` | **`#94a3b8`** | Input placeholders, timestamps, and inactive navigation icons/labels. |
| `colors.success` | **`#16a34a`** | Final `DISTRIBUTED` / `VERIFIED` confirmation states and uploaded file checkmarks. |
| `colors.successLight` | **`#dcfce7`** | Soft background tint for verified residency and submission confirmation badges. |

### 2.3 Color Usage Guardrails (Do / Don't)
* **DO** use `#2562dd` as the dominant visual anchor on every screen so the app feels unified and trustworthy.
* **DO NOT** use `#d81522` for decorative elements; if a resident sees red, it must mean either a destructive action (`Delete`), an unmet rule, or an urgent deadline.
* **DO NOT** place white text directly onto `#f8ba09` (fails contrast); pair `#f8ba09` backgrounds with `#0f172a` text, or pair `colors.goldLight` (`#fef8e6`) backgrounds with `colors.goldDark` (`#9a7000`) text.

---

## 3. Spacing, Layout Grid & Breathing Room Rules

To guarantee a **clean, modern, minimalist, and breathable interface** where components are never cramped together, all screens must obey a strict **8pt spatial grid**:

### 3.1 Spacing Scale Tokens

| Token | Value | Application |
| :--- | :--- | :--- |
| `spacing.xs` | `4px` | Micro gap between icon and inline label, or eyebrow badge and heading. |
| `spacing.sm` | `8px` | Gap between stacked metadata lines or horizontal pill chips. |
| `spacing.md` | `12px` | Internal spacing between sibling elements inside a card (e.g., title → subtitle → footer). |
| `spacing.base` | `16px` | Gap between individual cards in a vertical list (`History` items, `Action Plan` steps). |
| `spacing.screenX` | **`20px`** | **Mandatory left and right screen gutter** on all screens and modals. |
| `spacing.cardPad` | **`20px`** | **Mandatory internal padding** inside major containers (Hero section, Auth card, Action Plan cards, Confirmation modal). |
| `spacing.sectionGap` | **`24px`** | **Mandatory vertical breathing room** between major page sections (e.g., Top Header → Hero Section → History Section). |
| `spacing.xl` | `32px` | Top/bottom vertical breathing room around the circular `"logo"` on Login and Sign-Up screens. |
| `spacing.bottomSafe` | **`116px`** | **Mandatory bottom `paddingBottom`** on every `ScrollView` so the bottom-most card scrolls cleanly above both the floating navigation bar and the lower-right floating AI chat widget. |

### 3.2 Anti-Crowding & Component Density Caps
1. **No Cramped Multi-Column Grids:** Avoid squeezing 3 or 4 small tiles into a single horizontal row on mobile. Use single-column vertical cards (`100%` width minus `40px` horizontal gutters) or a horizontal snap-carousel inside the Hero section where each card has `264px` width and `14px` inter-card gap.
2. **Three-Data-Point Card Limit:** Any list card (Program card, History card, Document row) may display **at most 3 primary pieces of information** (e.g., Title, Subtitle/Date, Status Badge). Secondary details belong in the detail view.
3. **Minimum Touch Targets:** Every clickable element—including floating nav tabs, document delete icons, advice dismiss buttons, and upload dropzones—must measure at least **`44px × 44px`**.

---

## 4. Typography Scale

| Style Token | Size | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `type.heroTitle` | `24px` | `800` (ExtraBold) | `30px` | `-0.4px` | Hero container main heading (`Programs for You`) and Auth screen titles. |
| `type.screenTitle` | `22px` | `800` (ExtraBold) | `28px` | `-0.3px` | Top-level screen headers (`Action Plan`, `Review Submission`, `My Profile`). |
| `type.sectionTitle` | `17px` | `700` (Bold) | `22px` | `-0.2px` | Section headers (`Application History`, `Required Documents`, `Household Details`). |
| `type.cardTitle` | `15.5px` | `700` (Bold) | `21px` | `-0.1px` | Program names, History item titles, and Document filenames. |
| `type.body` | `14px` | `400` (Regular) | `21px` | `0px` | Descriptions, instructions, AI chat messages, and form inputs. |
| `type.caption` | `12.5px` | `500` (Medium) | `18px` | `0px` | Subtitles, agency names, submission dates, and file sizes. |
| `type.eyebrow` | `11px` | `700` (Bold) | `14px` | `+0.8px` | Uppercase section eyebrows (`AVAILABLE ASSISTANCE`, `RECENT HISTORY`) and status pills. |

---

## 5. Elevation & Z-Index Layering

| Layer | Z-Index | Surface Style | Shadow Specification |
| :--- | :--- | :--- | :--- |
| **0 — Canvas** | `0` | `#f6f8fc` flat background | None |
| **1 — Standard Cards** | `1` | `#ffffff`, `borderRadius: 18`, `1px` `#e4e9f2` border | `shadowColor: '#0f172a'`, `shadowOpacity: 0.04`, `shadowRadius: 8`, `elevation: 2` |
| **2 — Hero Container** | `2` | `#2562dd`, `borderRadius: 24`, `padding: 20` | `shadowColor: '#2562dd'`, `shadowOpacity: 0.20`, `shadowRadius: 16`, `elevation: 6` |
| **3 — Floating Bottom Nav** | `10` | `#ffffff`, `borderRadius: 32`, `1px` `#e4e9f2` border | `shadowColor: '#0f172a'`, `shadowOpacity: 0.10`, `shadowRadius: 18`, `elevation: 8` |
| **4 — Floating AI Widget** | `20` | `#2562dd` circular button + `#fef8e6` advice bubble | `shadowColor: '#2562dd'`, `shadowOpacity: 0.28`, `shadowRadius: 14`, `elevation: 10` |
| **5 — Modals & Drawers** | `30` | `#ffffff` sheet over `rgba(15, 23, 42, 0.45)` backdrop | `shadowOpacity: 0.18`, `shadowRadius: 24`, `elevation: 16` |

---

## 6. Core Component Specifications

### 6.1 Circular Logo (`LogoCircle`)
* **Requirement:** Must be a geometric circle containing the exact lowercase string `"logo"`.
* **Variants:**
  * `large` (Login & Sign-Up screens): `68px × 68px`, `borderRadius: 34`, fill `#2562dd`, `2.5px` border in `#f8ba09`, centered white bold label `"logo"` (`15px`).
  * `compact` (Top Dashboard & Profile headers): `38px × 38px`, `borderRadius: 19`, fill `#2562dd`, `1.5px` border in `#f8ba09`, centered white bold label `"logo"` (`10.5px`).

### 6.2 Floating Bottom Navigation Bar (`FloatingNavBar`)
* **Positioning:** `position: 'absolute'`, `bottom: 20` (plus device safe-area inset), `left: 24`, `right: 24`.
* **Height & Shape:** `66px` height, `borderRadius: 33` full pill shape, `#ffffff` surface with `1px` `#e4e9f2` outline.
* **Navigation Destinations (4 Resident Tabs):**
  1. `Home` (Dashboard)
  2. `Programs` (Browse all assistance programs)
  3. `History` (Full application history & status timeline)
  4. `Profile` (Resident profile & verification details)
* **Active State:** Active tab displays a soft `#eef3fd` pill highlight behind the `#2562dd` icon and bold `#2562dd` label (`11px`). Inactive tabs use `#94a3b8`.

### 6.3 Lower-Right Floating AI Chatbot Widget (`FloatingChatWidget`)
* **Positioning:** `position: 'absolute'`, `bottom: 100`, `right: 20` (floating cleanly above the right edge of the floating navigation bar).
* **Launcher Button:** `58px × 58px` circle (`borderRadius: 29`) in `#2562dd` with a white chat-sparkle icon and a `16px` `#f8ba09` status dot on the top-right perimeter.
* **Randomized Advice Speech Bubble:**
  * Anchored directly to the left of the launcher (`maxWidth: 235px`, `borderRadius: 16`, `padding: 12`), styled with `#ffffff` surface, `1.5px` `#f8ba09` border, and a `#fef8e6` `"AI TIP"` eyebrow tag.
  * Displays randomized advice pulled from `src/data/aiAdvice.json` (e.g., *"Tip: You meet 4/4 criteria for the Educational Subsidy!"*, *"Pwede ka mag-chat sa Hiligaynon, Tagalog, o English."*, *"Keep document edges visible to pass OCR checks fast."*).
  * Includes a subtle `"Next tip"` tap action and a small `"×"` dismiss button so residents can hide the bubble without hiding the circular chat launcher.
  * The bubble is shown on **`Home` only**, and the whole widget (launcher included) renders on `Home` and `Programs`. `History` and `Profile` keep the area clear so the launcher never covers a list row or the Log Out button.
* **Tap Action:** Tapping the launcher or advice text opens `ChatDiscoveryModal` (conversational AI program guide).

### 6.4 Dashboard Sections
1. **Hero Section (`ProgramHeroContainer`):**
   * Full-width `#2562dd` rounded container (`marginHorizontal: 20`, `borderRadius: 24`, `padding: 20`).
   * Header displays `"AVAILABLE ASSISTANCE"` eyebrow (with `#f8ba09` dot), `"Programs for You"` title, and a translucent `"See All"` pill button.
   * Houses a horizontal snap-carousel of clean white program cards (`width: 264`, `padding: 18`, `borderRadius: 18`). Each card displays a match chip (`3/4 Rules Met` in `#eef3fd`), program title, agency, benefit amount in `#2562dd`, and an arrow button that opens the Program / Action Plan flow.
2. **History Section (`DashboardHistorySection`):**
   * Placed `24px` below the Hero container (`marginHorizontal: 20`).
   * Clear section header: `"Application History"` on the left, `"View All"` link on the right.
   * Renders application entries sourced from `src/data/applicationHistory.json` (plus any newly submitted applications in the current session).
   * Each card (`padding: 18`, `borderRadius: 18`, `marginBottom: 12`) displays the program title, reference ID & date (`QF-2026-8841 • Nov 24, 2026`), and a color-coded stage badge (`SUBMITTED` in `#eef3fd`/`#2562dd`, `BRGY_CLEARED` in `#fef8e6`/`#9a7000`, `DISTRIBUTED` in `#dcfce7`/`#16a34a`).

### 6.5 Action Plan, Submission & Confirmation Modal Components
1. **Action Plan Page (`ActionPlanScreen`):**
   * Header with back button, program title, and match summary pill.
   * **Eligibility & Action Checklist:** Clean vertical cards showing each rule (`MET` in `#2562dd`, `UNMET` in `#d81522`, `UNKNOWN` in `#f8ba09`) with plain-language guidance.
   * **Interactive Document Upload Slots:** Dedicated upload cards for each required document (e.g., *Valid Government ID*, *Barangay Certificate of Indigency*). Tapping **"Upload Document"** simulates file/photo attachment, displays the attached filename + size, and switches the slot border to `#2562dd`.
   * **Primary Footer CTA:** Full-width `#2562dd` button labeled **"Proceed to Submission"**.
2. **Submission Review Page (`SubmissionScreen`):**
   * Displays a concise applicant & program summary card at the top.
   * **Attached Documents Manager:** Lists every document staged for submission. Each row provides:
     * **View (`Eye` icon / tap row):** Opens `DocumentPreviewModal` showing a clean preview card of the document.
     * **Delete (`Trash` icon in `#d81522` / `#fdecee` pill):** Removes the document from the staged submission list immediately.
   * **Add Document Button:** Dashed `#2562dd` button (`"+ Add Another Document"`) opening a simulated picker modal to attach extra supporting files.
   * **Submit CTA:** Full-width `#2562dd` **"Submit Application"** button.
3. **Submission Confirmation Modal (`SubmissionSuccessModal`):**
   * Centered high-trust card modal (`borderRadius: 24`, `padding: 24`).
   * Features a `#2562dd` / `#f8ba09` celebration badge, `"Application Submitted!"` heading, generated reference code (`QF-2026-XXXX`), confirmation note that the application now appears in History, and a full-width `#2562dd` **"Back to Dashboard"** button.

---

## 7. Interaction States & Accessibility

| State | Rule |
| :--- | :--- |
| **Pressed** | Use `activeOpacity` between `0.8` and `0.9`. Never remove the press feedback entirely. |
| **Disabled** | Primary buttons switch to `colors.textMuted` and keep their label visible. The reason is always explained in helper text above the button. |
| **Selected** | Chips and tabs use `colors.primaryLight` fill with `colors.primary` text and border. |
| **Empty** | Empty lists show an icon, a short title, and one next action. Never leave a blank screen. |
| **Error** | Inline form errors use `colors.crimson`; do not use red for decoration. |
| **Touch target** | Every interactive control is at least `44px × 44px`, including icon-only buttons and delete actions. |
| **Accessibility** | Every icon-only control has an `accessibilityLabel`; tabs expose `accessibilityRole="tab"` and selected state. |
| **Motion** | Modals use `fade` (preview/success) or `slide` (chat/document sheet). No custom animation library is required. |

---

## 8. Implementation Map

| Spec | File |
| :--- | :--- |
| Color, spacing, type, shadow tokens | `src/theme/tokens.ts` |
| Eligibility, stage, and residency colors | `src/theme/status.ts` |
| Domain and UI types | `src/types/prototype.ts` |
| Seeded programs, history, advice, resident | `src/data/*.json` |
| In-memory state and actions | `src/context/PrototypeContext.tsx` |
| Circular `"logo"` | `src/components/LogoCircle.tsx` |
| Floating pill navigation | `src/components/FloatingNavBar.tsx` |
| AI launcher and advice bubble | `src/components/FloatingChatWidget.tsx` |
| Dashboard Hero carousel | `src/components/ProgramHeroContainer.tsx` |
| Dashboard History list | `src/components/DashboardHistorySection.tsx` |
| Document preview | `src/components/DocumentPreviewModal.tsx` |
| Confirm / notice dialogs (logout, notifications) | `src/components/PrototypeDialog.tsx` |
| Auth, dashboard, catalog, history, profile | `src/screens/*.tsx` |
| Action Plan, Submission, success, chat | `src/screens/*.tsx` |

