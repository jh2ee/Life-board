// Life-board smoke tests: no deps, run with `node tests/smoke.mjs`
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
let fail = 0;
const check = (name, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`); if (!ok) fail++; };

// JS syntax of every inline script
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
check('inline scripts found', scripts.length >= 2);
scripts.forEach((code, i) => {
  try { new vm.Script(code); check(`script ${i} syntax`, true); }
  catch (e) { check(`script ${i} syntax: ${e.message}`, false); }
});

// Duplicate IDs
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
check(`no duplicate ids (${ids.length} ids)`, dup.length === 0);

// Required product surface
for (const token of ['Life-board', 'view-today', 'view-plan', 'view-health', 'view-growth', 'view-pose',
  'setupCard', 'globalSearch', 'dataHealth', 'manifest.webmanifest', 'prefers-reduced-motion',
  'routineList', 'activeStrength', 'muscleHeatmap', 'prList', 'strengthActivity', 'Superset', 'Warm-up',
  'BODY_PATHS', 'bodyMap', 'data-body-figure', 'MuscleMap', 'AGPL-3.0', 'exerciseCatalogCard', 'catalogGrid', 'EXERCISE_CATALOG', 'exerciseArt', 'Original animated guide', 'makeSyncPacket', 'syncChecksum', 'collagePhotos', 'deviceCheckCard', 'autoSyncUrl', 'life-board-encrypted-sync', 'icon-192.png', 'emptyState', 'normalizeState', 'quickInput', 'parseQuickPlan', 'cal-grid', 'data-plan-event', 'planToICS', 'parseICS', 'googleCalUrl', 'addStarterRoutines', 'addSuggestedHabits', 'projectCard', 'projBoard', 'renderProjects', 'projectTasks', 'Fan out','kanbo-rail','kanbo-copilot','kanbo-capacity','projHeroInput','projApply', 'Roadmap', 'Workload', 'glassToggle', 'glassToggleMobile', 'life-board-glass', 'html.glass .sidebar', 'Glass mode', 'iPhone-first responsive redesign', '.mobile-nav{left:10px', '.catalog-grid{grid-template-columns:1fr 1fr']) {
  check(`contains ${token}`, html.includes(token));
}
check('no seed/pseudo dummy data', !/seedState|seedRoutines|seedStrengthSessions|pseudoLevel/.test(html));
check('discarded hybrid garden absent', !/softhour|orchard/i.test(html));
check('LICENSE is AGPL-3.0', readFileSync(new URL('../LICENSE', import.meta.url), 'utf8').includes('GNU AFFERO GENERAL PUBLIC LICENSE'));
check('NOTICE has MuscleMap MIT', readFileSync(new URL('../NOTICE.md', import.meta.url), 'utf8').includes('Copyright (c) 2026 Melih Colpan'));
check('vendor body-paths exists', existsSync(new URL('../vendor/opengym/body-paths.js', import.meta.url)));

// Manifest matches current design (not the discarded dark FORM version)
const manifest = JSON.parse(readFileSync(new URL('../manifest.webmanifest', import.meta.url), 'utf8'));
check('manifest name is Life-board', manifest.name.startsWith('Life-board'));
check('manifest theme is brown', manifest.theme_color === '#211309');
check('png icons exist', existsSync(new URL('../icon-192.png', import.meta.url)) && existsSync(new URL('../icon-512.png', import.meta.url)));
check('nojekyll exists', existsSync(new URL('../.nojekyll', import.meta.url)));
check('icon exists', existsSync(new URL('../icon.svg', import.meta.url)));

// No secrets / personal exports in tracked app file
check('no token-like secrets', !/(ghp_|github_pat_|xox[baprs]-|sk-[A-Za-z0-9]{20,})/.test(html));

process.exit(fail ? 1 : 0);
