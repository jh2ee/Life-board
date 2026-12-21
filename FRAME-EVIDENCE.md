# Frame evidence — what was actually seen

Date: 2026-12-22 (Asia/Seoul). Method: Instagram connector `post` lookup, then
`hatch-zeitgeist --raw` for `thumbnail_url`; thumbnails downloaded and read as
images; UI regions cropped and enlarged. `media` was null for all four, so no
video bytes / extra frames were available through the connector. Reel 2's
thumbnail shows the creator, not the UI, so its UI colors remain unverified
from frames.

## Reel 1 — rayzilient (Training dashboard) — UI visible in thumbnail
- Light warm off-white page, NOT dark. Bold sans "Training" + italic serif subtitle.
- Pill tabs top-right (white, hairline border, small bold text).
- Steps: white card, big number, pink bar chart (#f0a6c0 family), last bar hot pink.
- Schedule: black card with green radial glow, pastel icon tiles (pink/mint/white),
  white text, right-aligned dates, "View all" outline pill.
- Next workout: full photo card, green track + orange lane, white pill tag top-left,
  cream info card bottom with circular color stat icons.
- Calories: burnt-orange/brown gradient card, white number, white circle arrow.
- Mobility: burgundy/magenta gradient card, white pill mini-bars.
- Progress: white card, pink cell grid, Weekly/Daily segmented pill.
- Cards radius ~20px, generous padding, small 11–13px labels, big tabular numbers.

## Reel 3 — templatesbygabi (Life Planner home) — UI visible in thumbnail
- Dark brown sidebar (#1f140d sampled), cream text, tiny grouped nav
  (PRODUCTIVITY / VISION / SELF-CARE / LIFESTYLE), active item pale blue pill.
- Cream page (#e6e5e0 sampled from screen photo; UI itself brighter).
- Overlapping photo collage strip across the top, irregular sizes.
- Serif greeting, uppercase date eyebrow, small "+ Task / + Event …" pill chips right.
- Week calendar card: day columns, pale grey/blue/mint event blocks, tiny text.
- Top priorities card: pale pink/grey rows, black filled circle checks.
- Tasks list with hollow circle checks and ghost add row.

## Reel 4 — lykkenaenfeldt (Masterplan cover) — UI visible in thumbnail
- Warm cream screen (#e8e0d3 sampled), centered serif year numerals in rose/cream,
  italic serif subtitle, tiny uppercase eyebrow, faint large circle motif.
- Emotional, minimal, lots of empty space. No dashboard density in this frame.

## Reel 2 — miss.anastasita — thumbnail has no UI
- Thumbnail is a mirror selfie in a bright studio. Earlier media-understanding
  described a dark planner, but that is NOT frame-verified. Do not claim its
  colors from this evidence.

## What was wrong before
Previous MVP used deep navy + lime dark dashboard. None of the three UI-visible
frames look like that. They are light cream planners with brown/pink/green/
orange/burgundy accents and serif display type. The rebuild follows the frames.

## Screen-photo caveat
Thumbnails are photos of laptop screens, so sampled hex values are shifted
(greyer/darker) versus the real UI. Palette in the app is the sampled hues
corrected toward the visibly intended colors, not exact original hex.
