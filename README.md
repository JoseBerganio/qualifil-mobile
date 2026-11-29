# qualifil-mobile

Resident-facing mobile app for Qualifil (Android 8.0+ / recent iOS). Residents register, discover assistance programs, see preliminary eligibility, upload documents, submit applications, track status, and message their barangay.

It contains no business rules. Eligibility, residency checks, and document checks all happen in `qualifil-backend`. Contracts and architecture live in `qualifil-backend/docs/`.

**Stack:** React Native + Expo, TypeScript, `expo-secure-store`, API client generated from the backend OpenAPI file. Styling uses plain `StyleSheet` until v0.5, when the styling approach is chosen.

## Modules

`navigation`, `auth`, `residency`, `profile`, `programs`, `eligibility`, `documents` (vault, compression), `applications`, `discovery` (chat), `messaging`, `i18n` (en, tl, hil), `offline-cache`.

## Documentation

- `IMPLEMENTATION.md`: sprint roadmap
- `sprint/PROGRESS.md`, `sprint/SPRINT-XX.md`, `CHANGELOG.md`
- Backend docs: `qualifil-backend/docs/`

## Rules

- A disabled submit button is a courtesy. The backend decides, and `403` must be handled.
- Documents are compressed on-device before upload (target under 1 MB, text must stay legible).
- No resident data is stored on the device except tokens and an explicit offline cache.