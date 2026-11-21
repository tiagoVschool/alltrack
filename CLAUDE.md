@AGENTS.md

# AllTrack

Free, all-in-one fitness app: workouts, body tracking, nutrition, GPS.
Local-first: all user data lives in SQLite on the device. Cloud sync is
planned for later (backup and multiple devices), which is why every table
has sync_status. Don't build any networking or sync until I ask.

v0.1 scope is weight logging, workout logging, and the body tracking
dashboard. Don't build anything outside it unless I ask.

## Stack
- Expo SDK 58, Expo Router, TypeScript (strict)
- Zustand for UI state shared across screens; expo-sqlite for persistent data
- React Compiler is on. Don't add useMemo, useCallback or React.memo
  unless we've measured a real performance problem.

## Architecture rules
- Screens never touch SQLite. All database access goes through
  repositories in src/db/repos/, so storage can change without
  touching screens.
- Component state is for throwaway UI. Zustand is for UI state shared
  across screens. SQLite is for anything a user would be upset to lose.
- SQLite is the source of truth for every weigh-in, workout, set,
  measurement and user setting, including units. Zustand may hold a
  copy for convenience, but SQLite wins.
- Calculation logic lives in src/domain/ as pure functions, with no
  React or database imports, so it can be tested on its own.
- Migrations in src/db/migrations/ are append-only. Never edit an
  existing migration; add a new one. Old migrations may already have
  run on a device, so edits to them never reach it.
- Every table has id (UUID), created_at, updated_at and sync_status.
- Store canonical units (kg, metres) at full precision. Convert and
  round only for display, based on the user's unit setting.

## Working rules
- Ask before adding any dependency, even through npx expo install.
- Every screen that loads data handles loading, error and empty states.
- Keep changes small and reviewable: one feature per change.