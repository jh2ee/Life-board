# Changelog

## 2026-12-22 — iPhone-first responsive redesign
- fix: mobile layout rebuilt iPhone-first (320–430px) after lee feedback — full-width 6-column bottom nav that fits at 320px, 16px inputs (no iOS focus zoom), 44–48px touch targets, stacked Quick add, wrapping add-rows so buttons (Dismiss, Repeat weekly, pose controls) no longer clip
- fix: Today week-at-a-glance shows all 7 days without sideways scroll; heatmaps shrink to card width instead of clipping; exercise catalogue is 2 readable columns on phone (was 4 cramped columns) with search full-width and Add/Form/favorite on one line; muscle map stacks map-over-bars
- fix: Device sync packet / auto-sync / Device check / Vision board had no layout CSS and rendered as mashed text — now stacked forms and 2-column device tiles; Kanbo rail/metrics/tabs/copilot and the week time-grid (narrower days + snap) fitted to iPhone widths
- docs: SPEC §1.6 rewritten in the same commit; service worker cache v10

## 2026-12-22 — design consistency for project board + Glass mode theme option
- fix: project/Kanbo board keeps the reel composition but now uses only Life-board tokens — cream rail, pink-gradient brand mark, Fraunces titles, Inter 400–800, brown radius-12 buttons, beige segment track, pink-soft→cream→pale-blue Copilot, burgundy capacity card with pink gauge, pink-soft/pale-blue/amber/mint columns, card-token task cards; purple/lavender/black-pill/neo-brutalist styling removed (SPEC §3.14)
- feat: Glass mode theme option (SPEC §1.5b) — sidebar Appearance switch + mobile ✦ Glass button, persisted in localStorage `life-board-glass`, default on, applied before first paint; frosted translucent sidebar/cards/columns with backdrop blur, bright edge highlight, ambient pink/pale-blue/amber glow and glowing pink active pill, translated from the clevr_ai frosted-glass-sidebar reel frame into the Life-board palette; off restores the flat cream design
- docs: SPEC §1.5b + §3.14 in the same commit; service worker cache v9

## 2026-12-22 — Kanbo-composition project board + section placement fix
- rebuild: project section now matches the Kanbo reel frame composition — inner project rail (search, My tasks/Activity/Starred, per-project progress rows, week-wrap card), sprint header (breadcrumb, progress ring, days-left dots, Invite), Board/Timeline/Team/Inbox tabs with All/Mine/Bugs segment and + New task, Copilot hero with dotted orb + prompt + backlog chip beside a purple capacity gauge with Apply plan, pastel columns with icon/count headers, tag+ID cards with segmented progress and date chips, Done stack + shipped chart
- feat: tabs actually switch (Timeline roadmap, Team workload, Inbox overdue/backlog with Start), search filters cards, column + adds into that column, Copilot prompt quick-adds to backlog, Apply plan moves backlog into In progress within capacity
- fix: Apple Health import and Device sync packet were outside every view and showed under all menus like a footer — moved into Health log and Growth (above Device check) respectively
- docs: SPEC §3.14 rewritten in the same commit; service worker cache v8

## 2026-12-22 — free sync server for Google/Apple Calendar account sync
- feat: `server/` Cloudflare Workers (free tier) + D1 (free tier) sync server — single-operator password + signed session cookie, Google OAuth (calendar.events, offline refresh) and Apple CalDAV (app-specific password), credentials AES-GCM-encrypted at rest in D1, cron trigger, `POST /api/sync` upserts plan events to every connected calendar (SPEC §3.15)
- feat: Plan screen gains sync-server connect (URL + password) and Sync now; browser never holds calendar credentials
- docs: `server/README.md` free deploy steps; actual Cloudflare deploy + Google/Apple account connection remain lee approval steps

## 2026-12-22 — project planning board, roadmap, workload
- feat: Plan gains Projects — Kanban board (Backlog/In progress/Review/Done) with drag-and-drop + mobile move buttons, project filters, capacity h/week, fan-out done cards, 28-day roadmap bars, this-vs-next-week workload with over-capacity warning (SPEC §3.14)
- data: `projects`/`projectTasks` in state, sync-packet merge and global search; empty by default, no dummy data

## 2026-12-22 — empty state, quick add, weekly time-grid calendar, ICS interop
- fix: removed all initial dummy data and pseudo-random activity; first run/reset start empty with onboarding, existing localStorage data is preserved (normalize-only), starter routines/suggested habits are explicit opt-in
- feat: Today Quick add one-line parser (plan/meal/workout/priority/habit/steps/body/sleep, `;` multi-add), one-tap chips, repeat-from-history, Enter-to-add everywhere, planner defaults (today/next hour/type inference/60m), add-tomorrow and weekly ×4
- feat: Plan is now a weekly time grid — draggable event blocks (mouse+touch, 15-min snap, undo), bottom-edge resize, overlap lanes, now line, template-chip drag-to-create, empty-slot tap-to-fill, keyboard move; Life-board layout/colors unchanged
- feat: calendar interop — .ics export/import (Apple/Google) and per-event Google Calendar add links; account sync blocked pending OAuth/CalDAV + server decision (SPEC §3.13)

## 2026-12-22 — original MuscleMap paths, AGPL-3.0
- feat: muscle map now renders the original body geometry copied from openGym `frontend/src/lib/body-paths.js` (MuscleMap by Melih Colpan, MIT; male/female × front/back with a figure toggle persisted as `bodyFigure`), mapped to Life-board's nine muscle groups in Life-board colors; own simplified SVG removed
- license: lee decision — openGym code may be copied, AGPL obligations accepted, Life-board relicensed to AGPL-3.0 (`LICENSE` added, `NOTICE.md` with openGym/MuscleMap notices); Gym visual exercise photos/animations remain excluded (separate license)
- docs: SPEC §3.7/§3.8, PRODUCT §10, README synced with the license decision

## 2026-12-22 — uniform PC grid, detailed muscle map, spec sync
- fix: PC columns are uniform (2-col 1:1 seams aligned, 3-col equal, form/stat/report 4-col, setup 5-col, equal collage tiles); card content flex-distributes so no dead space at card bottoms; sidebar cards pinned to bottom
- fix: glass layer no longer washes out Schedule/Calories/Mobility color cards
- feat: detailed anatomical front/back muscle map (own SVG shapes) with Volume / Recovering / Untrained modes and an insight line naming untrained or recovering muscles
- docs: SPEC/PRODUCT/CHANGELOG synced with implementation; openGym integration, what was/was not taken, licenses and data flow documented in SPEC §3.8

## 2026-12-22 — Strength studio
- feat: routines (3 presets, save your own), guided workout with warm-up/working sets, superset groups, inline kg/reps, rest timer
- feat: muscle heatmap (7/28 days, front/back SVG + bars), PRs with estimated 1RM, 12-week activity heatmap
- feat: finished sessions feed Workout log, weekly report strength volume, global search and sync-packet merge

## 2026-12-22 — glass-glow effects
- feat: glassmorphism cards with blue glow, pointer spotlight, shine sweep on cards/buttons, glossy blue active nav, blurred mobile nav, gentle collage float; reduced-motion respected, hover effects fine-pointer only

## 2026-12-22 — Life-board phases 1–4
- docs: product goals, design, success criteria and phase process in `PRODUCT.md`
- feat: backup health in sidebar (record count, storage size, last backup, 7-day warning)
- feat: Today setup checklist driven by real data (goal/workout/meal/habit/backup)
- feat: global search across priorities, plan, workouts, meals, journal, challenges
- feat: keyboard shortcuts (1–5 views, `/` search), skip link, aria-current, reduced-motion
- fix: PWA manifest/icon/service worker renamed from discarded dark FORM to Life-board
- test: `tests/smoke.mjs` — script syntax, duplicate IDs, product surface, manifest, secret scan

## 2026-12-22 — v3 advanced
- Apple Health export.xml import, meal photos, pose report, sync packet, weekly report (see SPEC.md §3)

## 2026-12-22 — v2
- Spec-first redesign from reference frames; export/import, undo delete, habit streaks, readiness hint, pose sessions

## 2026-12-22 — Exercise catalogue
- Added 41-exercise catalogue with search, muscle/equipment filters, sorting, favorites, and add-to-session.
- Added original animated SVG form guides for every catalogue exercise (no Gym visual media copied), with cues, tempo, mistakes, and progression notes.
- Upgraded device sync packet to v4: checksum verification, record counts, clipboard copy/paste import, favorites/custom-exercise merge, last-merge status.

## 2026-12-22 — device check, personal collage, encrypted auto-sync, Pages readiness
- feat: Growth Device check measures viewport/touch/standalone/offline shell/storage/camera/overflow on the actual device; install prompt button and iOS home-screen guidance; PNG 192/512 icons and apple-touch-icon; service worker cache v5
- feat: each Today collage tile can be replaced with a personal photo (resized to 900px JPEG, stored only on-device in `collagePhotos`, reset in Vision board)
- feat: encrypted auto-sync to a user-owned HTTPS GET/PUT endpoint (PBKDF2 + AES-GCM in-browser, credentials/passphrase session-only, 5-minute auto-push while tab is open, no plaintext upload path)
- docs: `DEPLOY.md` — private-repo GitHub Pages requires GitHub Pro or higher for a personal account and the published site is still public by default; current token has no Pages permission (403), so activation needs lee plan/settings action
