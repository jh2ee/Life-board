# Third-party notices

Life-board is licensed under the **GNU Affero General Public License v3.0**
(see `LICENSE`). Decision recorded 2026-12-22 by lee: Life-board is public
("우리도 오픈할 것이다"), openGym code may be copied, and the AGPL
obligations are accepted, so Life-board's license is aligned to AGPL-3.0.

## openGym (AGPL-3.0)

Parts of the strength system follow — and the body geometry file is copied
from — **openGym** by Duarte Santos, licensed under the GNU AGPL v3.0:
https://github.com/DuarteSantos8/openGym (geometry verified at commit
`1160bc0`, `frontend/src/lib/body-paths.js` blob
`7c9853a06560a2b03ff01f1fdeafcdd54b8c3046`).

Copied verbatim: `vendor/opengym/body-paths.js` (also embedded in
`index.html` so the single-file build works). No server/API connection;
workout data never leaves the browser.

## Body diagram geometry (MuscleMap, MIT)

The muscle outlines in `vendor/opengym/body-paths.js` are derived from
**MuscleMap** by Melih Colpan, used under the MIT License. MuscleMap ships
its path data as Swift source rather than `.svg` files; openGym converted
the paths to a JSON module and dropped its sub-group shapes. Life-board
maps the original parts onto its nine muscle groups and colors them with
its own palette; the artwork itself is unchanged.

```
MIT License

Copyright (c) 2026 Melih Colpan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Exercise media (Gym visual) — NOT included

openGym's exercise stills and animations are licensed by Gym visual
(© Aliaksandr Makatserchyk, gymvisual.com) for use within openGym only.
That license is separate from the AGPL and does not permit reuse in
independent apps, so **no Gym visual photo or animation is included in
Life-board** from openGym.

## ExerciseGymGifsDB — external catalogue previews

Selected built-in exercises reference the public ExerciseGymGifsDB v1.1.0
jsDelivr URLs. No GIF is copied into this repository or cached for offline use.
Unmatched or unavailable GIFs show Life-board's original SVG. Workout records
are not sent to the CDN, but the browser requests the displayed asset URLs.

The upstream maintainer does not own the GIFs or grant reuse rights. Those
rights remain with the respective owners; treat public API availability and
permission to redistribute the media as separate questions.
https://github.com/JahelCuadrado/ExerciseGymGifsDB#licencia

## openGym exercise catalogue data (AGPL-3.0)

Life-board adapts the user-facing English exercise names and taxonomy from
openGym by Duarte Santos, licensed under AGPL-3.0. Pinned source:
https://github.com/DuarteSantos8/openGym/tree/1160bc003c7f568482331a089dcba18e6a472036/catalogue

The 5,632 rows in `vendor/opengym/exercise-catalogue.js` represent the items
openGym exposes as distinct exercises; its media-only variant aliases are not
separate exercises. Imported rows are namespaced, preserve the original source
IDs, and include an optional ExerciseGymGifsDB path only for unique matches by
normalized name and equipment. No openGym media or media links are included.
