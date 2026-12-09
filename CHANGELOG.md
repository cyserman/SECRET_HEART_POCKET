# Changelog

## 2026-12-09 — Storytime polish
- **Theme colors fixed.** Tailwind v4 was ignoring the old `@tailwind` directives and the JS config, so the night/ember colors, custom radii and shadows were never built. The stylesheet now uses `@import "tailwindcss"` + `@config`.
- **January facelift applied.** The cozy bedtime stylesheet and config replace the old ones, and the class swaps from the facelift guide are applied in Library, Reader, Market and Create Story.
- **Opens offline.** The app draws immediately; sign-in and the default story setup run in the background. Stories opened once are cached on the device (Firestore offline cache). The red "Boot failed" screen is replaced with a gentle message.
- **Story pictures locked to their owner.** `users/{uid}/stories` images are readable only by the owner through the SDK; saved download links keep working for family devices. Deploy with `firebase deploy --only storage`.
- **Tidier repo.** Old notes, the facelift zip and one-off scripts moved to `docs/archive/` and `scripts/`; unused `src/_scratch/` removed. Reduced-motion setting respected.
