# Reference Analysis — 4 Reels

Date checked: 2026-12-22 (Asia/Seoul)
Method: Instagram connector `post` lookup for each exact URL, then `media-understanding` for stored narrative + on-screen text.

## Evidence limits (read this first)

- Confirmed: author, caption gist, sections named on screen, numbers/labels extracted from frames, overall scene (laptop screen recording / scrolling planner), tone.
- NOT confirmed: exact pixel sizes, exact hex colors, font names, hover/pressed states, animation timing, mobile layout of the originals, whether elements are buttons vs static text in several places.
- Reason: the connector returns stored media understanding (narrative + OCR-like on-screen text), not frame-by-frame video I can measure. All sizes/colors below marked "inferred" are design-system translations for FORM., not measurements of the originals.
- Rule applied: copy structure, hierarchy, and interaction patterns only. No sentences, screen layouts, or brand assets copied verbatim.

---

## 1. rayzilient — Health dashboard (DhI27QlxF2C)

Confirmed content: laptop screen recording scrolling one long health dashboard.
Sections in order: Training (steps, calories, weekly schedule list, progress %), Fueling (kcal consumed/goal, macro grams vs goals, hydration, meal photo), Readiness (big % with one-line interpretation), Body (weight, body fat, daily summary score), Sleep %, HRV & RHR.

### Layout / grid
- Single-column vertical scroll of full-width section blocks on laptop; each section = eyebrow label + big number(s) + supporting rows. Not a dense multi-column grid in what was extracted; hierarchy comes from section order, not columns.
- Reading path is narrative: train → fuel → readiness → body → sleep. The scroll itself is the story.
- Meal photo inside Fueling breaks the numeric rhythm — one image per numeric cluster.

### Buttons / controls
- No explicit CTA buttons confirmed inside the dashboard; interaction implied is scroll + logging elsewhere. Schedule items read as list rows, progress as a bar/percent.
- Takeaway: primary actions should not compete with numbers; logging actions belong at card foot or as one pill per card.

### Cards
- Section blocks separated by spacing/labels more than heavy borders (inferred from dashboard style). Big metric left/top, goal denominator smaller beside it (e.g. consumed / goal pattern).
- Macro rows: label + grams vs goal, repeated 3x with identical structure — scannable because rows align.

### Typography
- Eyebrow section labels small caps; hero numbers very large; interpretation sentence medium ("readiness hit X%" pattern — one human sentence per score).
- Numbers carry the design; body text is minimal.

### Color
- Dim room, screen glow; dashboard itself dark (inferred). Accent appears sparingly on progress/percent. Exact palette unconfirmed.

### Charts / rings
- Percent-first: readiness %, sleep %, progress %. Bars for kcal/macros/hydration (inferred from consumed/goal pairs).
- No complex chart confirmed; simple % + bar beats line chart for daily glance.

### Checklist / forms
- Schedule list (workout names) as rows; no checkbox state confirmed.
- No input form visible; data presumably synced/logged elsewhere.

### Apply to FORM.
- Keep Health as narrative order Training → Fueling → Readiness → Body → Habits → Pose.
- Every score gets one human interpretation sentence under the number.
- Consumed/goal pairs always show denominator smaller and muted.
- One photo slot in Fueling/journal area to break numeric density.

---

## 2. miss.anastasita — Dark daily planner (DhAWv6AuB5R)

Confirmed content: dark-mode dashboard, warm fairy-light background. Views: main (big date number, month/weekday, energy % with guidance sentence, life-balance areas, motivational line), Today (Morning/Afternoon/Evening blocks, category tags, times, NOW marker), Today's Habits (water 4/8 quantitative, gym, stretch, reading, language, savings, no-spend), Self-love journal (3 short prompts + photo of the day), monthly calendar + shopping list with add row.

### Layout / grid
- Date is the hero: huge day numeral, month/weekday stacked beside it. Top-left anchor, energy block adjacent.
- Today list grouped by time-of-day headers (MORNING / AFTERNOON / EVENING) in small caps; each row: title left, category tag + time right.
- Habits as compact checklist card; journal as prompt list; calendar month grid with side list (shopping).

### Buttons / controls
- "+ Add to Shopping" style add-row at list foot (confirmed text pattern) — ghost add button, full row width, low contrast until used.
- Habit rows act as toggle targets (inferred); water shows count fraction 4/8, implying +/- stepper or tap-to-increment.
- Category tags are small outlined pills (CONTENT / WORK / LIFE), not buttons.
- NOW marker highlights current time block — state shown by label, not color alone.

### Cards
- Dark cards on darker background, soft separation, generous padding (inferred). One concept per card: energy, today, habits, journal, calendar.
- Journal prompts are questions with muted helper subtext under each — input affordance without boxy form fields.

### Typography
- Serif/display feel for date and motivational line (inferred from planner aesthetic); sans for lists. Small caps tracking-wide for block headers and tags.
- Energy % large; guidance sentence directly under it in muted tone.

### Color
- Dark mode with warm ambient background in the room, screen itself neutral dark. Accent restrained; tags muted. Exact palette unconfirmed.
- Emotional temperature comes from copy + photo, not saturated UI color.

### Charts / rings
- Energy as % with sentence; life-balance areas listed (chart form unconfirmed).
- Habit progress as fraction text (4/8) rather than bar for countable habits.

### Checklist / forms
- Checklist rows: label left, state/count right. Quantitative habits show n/target.
- Journal = 3 prompts, short answers, photo slot labeled as one frame for the day.
- Shopping list with add row at bottom.

### Mobile / PC
- Shown on laptop only. Structure (stacked cards, time blocks) translates directly to mobile single column; date hero shrinks but stays top.

### Apply to FORM.
- Date hero + energy ring + guidance sentence as Today top composition.
- Time-block timeline with category pills and NOW marker on current block.
- Quantitative habits with n/target and stepper; binary habits as toggle rows.
- Journal: 3 prompts + photo, muted helper text, no heavy form boxes.
- Ghost "+ Add" row at foot of lists instead of loud buttons everywhere.

---

## 3. templatesbygabi — Life OS planner (Dg-r6pwtIQA)

Confirmed content: scrolling module list — Home, Plan (weekly), Habits tracker, Projects board, Reset dashboard, Your Year overview, Content planning, Bucket list, Challenges, Workouts log, Meals/recipes, Money/budget, Library, Learning goals. Clean aesthetic, laptop at desk.

### Layout / grid
- Module architecture is the design: many named sections, each a destination. Navigation presumably sidebar or top index (exact form unconfirmed from extraction).
- Each module is a board/list/tracker variant of the same card language — consistency across modules matters more than any single screen.
- Weekly Plan = 7-column board pattern (inferred from "weekly schedule"); Projects = board columns; Year overview = annual summary grid/heatmap pattern (inferred).

### Buttons / controls
- Module names act as nav items; within modules, add/edit affordances implied but not confirmed in detail.
- Challenges imply progress increment controls; logs imply add-entry buttons.

### Cards / typography / color
- Clean, light-or-neutral aesthetic described; exact palette unconfirmed. Section titles plain and functional, no decorative naming.
- Density is higher than reels 2 and 4: this is an operating system, not a mood board.

### Charts
- Year overview and Reset dashboard imply aggregate stats; exact chart forms unconfirmed.

### Apply to FORM.
- Keep module nav: Today / Plan / Health / Pose / Growth, grouped with small-caps labels (Daily / Health / Growth).
- Same card, button, tag language across every module; no per-module visual dialects.
- Weekly board 7 columns on PC, horizontal scroll snap on mobile.
- Reset = weekly aggregate + review; Year = heatmap + month bars.
- Do NOT add Projects/Money/Content modules now — focus dilution (already decided).

---

## 4. lykkenaenfeldt — 2027 Masterplan (DhJcc64Bb-S)

Confirmed content: warm living room, MacBook, planner sections Visions / Goals / Habits / Daily plan / Weekly plan / Manifestations. Dashboard: personal greeting, week label, momentum phrase, two progress circles (78%, 57%), habit trackers, Pomodoro timer, Identity & Environment board, Health & Wellness mood board with food/fitness images, big-goals page with pie charts + energy ratings, tiny goals 80%.

### Layout / grid
- Greeting top, then progress circles as visual anchors; boards (identity, mood) as image grids beside trackers.
- Big goals page: chart + ratings; tiny goals as separate progress block — goal hierarchy made visible: vision → big goals → tiny goals → daily habits.

### Buttons / controls
- Pomodoro timer implies start/pause control, large and simple.
- Habit tracker toggles; section nav list (Visions/Goals/Habits...) as text menu.
- Progress circles are display, not controls.

### Cards / typography / color
- Cozy warm palette in scene; screen soft neutrals (inferred). Personal greeting in friendly tone; momentum phrase as emotional headline.
- Images do heavy lifting: mood board photos create aspiration that numbers cannot.

### Charts / rings
- Two large progress rings side by side is the signature element.
- Pie charts for goal allocation; energy ratings per goal (dots/levels, exact form unconfirmed).
- Tiny goals single % (80%) — one number summarizing many small actions.

### Checklist / forms
- Habits tracker list; daily/weekly plan lists. Forms not confirmed.

### Apply to FORM.
- Personal greeting + momentum line that changes with today's completion.
- TWO rings on Today: Energy (readiness) + Today progress (habits+plan completion). Week ring optional in Growth.
- Big goal → tiny actions decomposition inside Challenges.
- Vision board: local photo slots + identity statement, stored on device only.
- Focus/reset timer (Pomodoro-style, also usable as rest timer) with one big start/pause button.
- Keep navy+lime palette (lee rejected warm palette); import the emotional layer, not the warm colors.

---

## Cross-reference synthesis

### Common grammar (all four)
1. One hero number/date/greeting at top; everything else supports it.
2. Small-caps eyebrow labels above every block; plain functional section names.
3. Cards = one concept each; separation by spacing + hairline border, not heavy shadows.
4. Progress shown as % + ring/bar/fraction; denominators always visible.
5. Checklists: label left, state right; quantitative items show n/target.
6. Category tags: tiny outlined pills, mono/small-caps, muted.
7. Add actions: ghost row/button at list foot; one filled primary button per card maximum.
8. One human sentence interpreting each score.
9. Photos/mood imagery break numeric density (meal, photo of day, mood board).
10. Module nav grouped by life area; same component language everywhere.

### Differences
- Reel 1: numeric health narrative, scroll story, minimal controls.
- Reel 2: dark calm daily execution, time blocks, journal emotion.
- Reel 3: breadth/module system, operating-system density.
- Reel 4: aspiration layer — greeting, rings, vision, goal hierarchy.

### Button system translated for FORM. (inferred sizes, to apply)
- Primary: pill, height 44px, padding 0 20px, lime fill, dark ink text, 15px/700, radius 999px, one per card, full-width on mobile forms.
- Secondary: pill, transparent, 1px hairline border, text primary, same height.
- Ghost/add: full-width row, dashed or hairline border, muted text, "+" prefix, height 44px, hover/active raises contrast.
- Nav item: full-width row, height 46px, radius 14px, icon 20px + label 15px/600; active = tinted fill + 1px accent inset ring; inactive muted.
- Bottom nav (mobile): floating bar, 5 items, icon 20px over 11px label, active = lime pill fill; min touch target 48px tall.
- Check toggle: 26px circle, hairline border; done = lime fill + dark check; row title strikes through muted.
- Stepper: 36px circles, hairline border, +/- centered; value tabular numerals between.
- Tag/pill: height 22px, padding 0 8px, mono 10px uppercase, outlined, category-tinted text.
- Timer control: one 56px pill primary; reset as ghost text button.
- States: hover = +4% white overlay; active = translateY(1px); focus-visible = 2px lime outline offset 2px; disabled = 45% opacity, no shadow.

### Spacing / radius / type scale to apply
- Page padding PC 32-48px, mobile 16px; card gap 16px; card padding 22px PC / 18px mobile.
- Radius: card 20px, inner block 16px, input 13px, pill 999px, nav item 14px.
- Type: date hero clamp(40-68px)/850/-0.05em; section title 32-46px; card title 20px/700; big metric 34-48px tabular; body 15-16px; muted 13-14px; eyebrow mono 10.5px/0.18em uppercase.
- Fonts: Inter for UI/numbers, Instrument Serif italic only for brand/momentum accent word, JetBrains Mono for eyebrows/tags.

### Color rules to apply
- Base deep ink navy, cards blue-grey gradient, hairline borders rgba(148,184,220,.14).
- Lime = primary action + completion + energy ring. Cyan = labels/links/secondary progress. Sky/violet/rose/amber only for tags and challenge bars, never large fills.
- Warm colors from reels 2/4 are NOT imported (lee rejected warm palette); warmth comes from greeting copy and photos.

### Mobile rules
- Single column stack; date hero + rings first; summary 2x2; timeline full width; bottom floating nav; forms single column; pose stage 4/5; week board horizontal scroll; touch targets >=44px; safe-area padding.

### Interaction rules
- Toggle/stepper updates progress rings immediately; momentum line recomputes from completion.
- NOW marker on current time block; done items strike + mute, never disappear.
- Timer counts down, pause/resume, reset; completion state announced in text.
- All data localStorage only; photos local; pose video never uploaded.

## FORM. application checklist (this regeneration)
- [x] Greeting + momentum line on Today
- [x] Two rings: Energy + Today progress
- [x] Date hero, time blocks with NOW marker, category pills
- [x] Quantitative habits with steppers, fraction display
- [x] Journal 3 prompts + photo of the day
- [x] Big goal → tiny actions in Challenges
- [x] Vision board (local photos + identity statement)
- [x] Focus/reset timer with big primary control
- [x] Ghost add rows, one primary per card, focus-visible states
- [x] Module nav grouped, mobile bottom nav, responsive grids
- [x] Health narrative order + interpretation sentence per score
