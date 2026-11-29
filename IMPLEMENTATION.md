# qualifil-mobile: Implementation Roadmap

Resident app. No business rules on the device. Backend contracts: `qualifil-backend/docs/`.

| Sprint | Theme | Depends on backend |
|---|---|---|
| v0.1.0 | Unstyled flow skeleton | v0.1.0 |
| v0.2.0 | Profile completeness and snapshot views | v0.2.0 |
| v0.3.0 | Compression, OCR feedback, resubmission | v0.3.0 |
| v0.4.0 | Conversational discovery, action plans, languages | v0.4.0 |
| v0.5.0 | Polish, accessibility, field readiness | v0.5.0 |

## v0.1.0: Unstyled flow skeleton

- Expo navigation (auth stack and resident tabs), `SecureStore` for tokens, generated API client.
- Register (barangay selection, **privacy consent screen**) and login.
- Home with residency banner (`UNVERIFIED`, `PENDING_REVIEW`, `VERIFIED`, `NEEDS_CORRECTION`, `REJECTED`) and residency document upload.
- Application tracker showing the application status and a **barangay review** line (`PENDING`, `CLEARED`, `ESCALATED`) in plain wording.

**Exit criteria**
- Register, log in, keep the session across restarts, upload an ID image.
- Submit stays disabled until verified and unlocks after barangay approval on refresh.
- Full submission, with status updates through `DISTRIBUTED`, works on a real device.

## v0.2.0: Profile completeness and snapshots

- Multi-step profile editor for the attributes used by program rules.
- Eligibility breakdown: Met, Unmet, and Unknown with links to the missing profile field.
- Application detail showing the frozen submission snapshot.

**Exit criteria**
- Filling a missing field changes `unknown` to `met` or `unmet` on refresh.
- A submitted application shows data as it was at submission, not later edits.

## v0.3.0: Compression, OCR feedback, resubmission

- On-device resize and JPEG compression (under 1 MB, text legible), upload progress and retry.
- Document vault with statuses (`OCR_PROCESSING`, `AUTO_CONSISTENT`, `FLAGGED_FOR_REVIEW`, `BRGY_VERIFIED`, `NEEDS_REPLACEMENT`).
- Show remarks and a one-tap replace flow.
- **Informal usability session** with two or three residents on the low-fi screens.

**Exit criteria**
- Large camera photos are compressed before sending.
- A flagged document shows its remark and can be replaced without restarting the application.

## v0.4.0: Discovery, action plans, languages

- Conversational discovery in English, Tagalog, and Hiligaynon, with guided prompts and matched program cards.
- Localized action plan shown below the deterministic checklist.
- Case-scoped messaging with the barangay (resident↔barangay only; there is no resident <-> LGU thread).
- Static i18n dictionaries (`en`, `tl`, `hil`).

**Exit criteria**
- Switching language updates all UI text immediately; guidance matches the selected language.
- Residents send and receive messages tied to their case.

## v0.5.0: Polish, accessibility, field readiness

- Design tokens (typography, contrast, touch targets), skeleton loaders, empty states.
- Offline cache for programs and application statuses.
- Formal usability evaluation with the same instrument as the web portal.
- Release builds for Android 8.0+ and recent iOS.

**Exit criteria**
- With airplane mode on, cached programs and statuses stay navigable.
- Release builds install cleanly with no unhandled runtime exceptions.