# Life-board — Health, Habits & Pose

Cream planner rebuilt from scratch after discarding the dark-navy version
(`archive-old/`). Design evidence: `FRAME-EVIDENCE.md`, frames in
`reference-frames/`, screenshots + side-by-side in `screenshots/`.

Run:
```bash
cd ~/workspace/health-dashboard-mvp
python3 -m http.server 8787
# http://localhost:8787
```
Phone: same network via PC IP, or HTTPS static hosting + Add to Home Screen.

Views: Today / Plan / Health / Growth / Pose check. Starts empty (no dummy data; starter routines/habits are opt-in) with one-line Quick add and a draggable weekly time-grid planner with .ics export/import and Google Calendar add links. Records in localStorage
(`lee.health.cream.v1`). Pose video processed on-device via MediaPipe
(tasks-vision CDN + model download on first use). Collage/vision tiles are
local generated assets in `assets/` — replace with your own photos in Growth.

## v2 (2026-12-22)
- Spec first: see `SPEC.md` (design tokens, components, screens, data model, validation).
- Added: JSON export/import/reset, undo-on-delete, habit add/delete + streaks,
  Plan week navigation + done toggle, Readiness hint score, body trend stats,
  pose session saving, focus-visible states, single-file build (assets inlined)
  copied to `~/workspace/your_files/health-dashboard.html`.

## v3 advanced (2026-12-22)
Spec: `SPEC.md` §3. Implemented locally, no account/server:
- Apple Health `export.xml` import (steps/weight/body fat/sleep/workouts, preview → confirm, parsed on-device; direct HealthKit needs a native iOS app)
- Meal photo attachment (shrunk to ≤800px JPEG, stored only in this browser; no auto nutrition estimation)
- Pose report: left–right gap, avg tempo/rep, depth consistency, previous-session comparison
- Sync packet export/import with ID merge + conflict preview (plus encrypted auto-sync to a user-owned HTTPS endpoint)
- Weekly report vs previous week, copy/download as markdown

Git: private repository https://github.com/jh2ee/Life-board
Reference frames and personal exports are gitignored; never commit personal health data.

## Life-board phases (2026-12-22)
Goals/design/phase process: `PRODUCT.md`. History: `CHANGELOG.md`.
- Backup health (records, storage, last backup), Today setup checklist, global search
- Keyboard 1–5 / `/`, skip link, reduced-motion, PWA manifest + offline shell
- Verify: `node tests/smoke.mjs`

## Strength studio (2026-12-22)
Health view now opens with routines, a guided workout (warm-up/working sets,
superset groups, rest timer), a 7/28-day muscle heatmap, PRs with estimated
1RM, and a 12-week activity heatmap — same cream planner design language.
Finished sessions also appear in the Workout log and weekly report.

## openGym integration & license
Life-board is **AGPL-3.0** (see `LICENSE`, `NOTICE.md`). Strength studio
follows openGym's feature structure (routines, guided sets, supersets,
warm-ups, muscle map modes, PRs, activity heatmap) in Life-board's
layout/colors, and the muscle map uses the original body geometry copied
from openGym (`vendor/opengym/body-paths.js`, derived from MuscleMap by
Melih Colpan under MIT — male/female × front/back, mapped to nine muscle
groups). No server/API connection; data stays in the browser. openGym's
exercise photos/animations are Gym visual-licensed for openGym only and are
**not** included. See SPEC.md §3.8 for the full integration/license note.

- Exercise catalogue: 41 exercises with original animated SVG form guides, search/filters/favorites, and add-to-session. No Gym visual media is copied.

## Remaining development (2026-12-22)
- Growth → Device check measures the actual phone/PC (viewport, touch, standalone, offline shell, storage, overflow) and offers PWA install where supported.
- Tap any Today collage tile to replace it with a personal photo (on-device only, reset in Vision board).
- Encrypted auto-sync: user-owned HTTPS GET/PUT endpoint, AES-GCM in-browser, session-only credentials, no plaintext upload.
- GitHub Pages from this private repo needs GitHub Pro or higher and the published site is still public by default — see `DEPLOY.md`.
