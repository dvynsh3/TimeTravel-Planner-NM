# Changelog

All notable changes to **Time-Travel Planner** are documented here.
Newest first. Dates are IST.

## [v2.1.1] - 2026-12-10

Layout and navigation refinements on top of v2.1.0; security hardening, v1.83 data, rune formulas, save format v9, storage key, and old-link compatibility are unchanged unless listed below.

### Changed

- **Own-all-legendaries card.** Title changed to **“Own one of each legendary above”**. The completion card checks Groups 1–5 (all 15 legendaries); **Group 5 renders below the completion card**, separated from Groups 1–4. Completion card colouring uses Death-rune dark blue (`#0a2f5d`, accent `#3b5dc9`), replacing the previous gold-on-purple completion styling. Breakdown wording retains **+100%** completion.
- **Floating Prism station card.** The separate **“Floating Prism cost”** panel is removed. Inside the Floating Prism max-level-station card, `‹` / `›` buttons sit left/right of the Floating Prism icon and cycle the cost shown. Cost renders in **three columns × two rows**, with `|` dividers, rather than a single overflowing row. Card widths adapt; Meteor and 2D Printer remain equal width and can be narrower, Floating Prism can be wider. 
- **Minimum vs scan mode.** The Floating Prism card initially shows the **minimum total-rune cost across the three Prism-cycle phases** for one max-level Floating Prism. Using `‹` / `›` scans all three actual phase breakdowns and updates `S.tm.prismCycle`. The separate max-level-count input is removed: **selected counts as 1; unselected counts as none.** 
- **Floating Prism cost includes** construction cost for Lvl2 Prism + Gravity Disruptor components; **Gravity Disruptor = 200 Cosmic Runes**. 
- **Cycle note.** Before “Switch to Effective costs…”, Current Runes and Stations now says **“Floating Prism cost depends on the Prism cost cycle, select manually.”**
- **i-popup information.** `Information` replaces **`Effective costs`** as the i-popup heading. **Legendaries ↔ Stations** toggles correctly. **Tercet** can be clicked in Legendaries view to cycle its three formula-derived combinations; `S.tm.prismCycle=0` remains the initial phase. **Floating Prism station cost** uses matching **3×2 rune grid** on wide screens; narrow screens revert to one column. 
- **Service worker cache** bumped `time-travel-planner-v2.1.0` → `time-travel-planner-v2.1.1`.

### Clarification needed (not silently guessed)

- **Tercet source.** Formula-derived output was chosen. The separately listed `2400 Ice + 1000 Poison + 800 Blood + 1200 Moon + 500 Death + 1200 Cosmic` conflicts with output derived from the stated three Lvl1 Prism costs + `Tercet = 2 * Lvl2 Floating Prism` + 200 Cosmic Gravity Disruptor per construction; no unverified override was invented.
- **Minimum vs arrow scan.** v2.1.1 offers initial **minimum-total** display + `‹` / `›` scanning, satisfying both readings. If you meant arrows should *only* scan phase-specific costs (with no minimum mode), that one-line change can be made.
- **Death-rune colour shade.** `#0a2f5d` / `#3b5dc9` dark blue are used, matching colours in the Death rune artwork. Adjust if you have an exact palette token. 
- **No rune totals outside the conflict above are changed in v2.1.1.**

## [v2.1.0] - 2026-12-09

Security hardening plus NecroMerger v1.83 content: three new legendaries, station and rune updates, Floating Prism pricing, and shared-link compatibility.

### Added

- **Singularity.** Group 5 legendary, max one per run, +50%; uses Singularity + Meteor art and costs 1,600 Cosmic + 1,600 Moon Runes. Meteor station added; its level-1 free-station credit is 400 Cosmic + 400 Moon Runes. Max-level station icon is shown.
- **Binary.** Group 5 legendary, max one per run, +50%; uses Binary + 2D Printer art and costs 3,600 Poison + 3,600 Ice Runes. 2D Printer station added; its level-1 free-station credit is 900 Poison + 900 Ice Runes. Max-level station icon is shown.
- **Tercet.** Group 5 legendary, max one per run, +50%; uses Tercet + Floating Prism art. Floating Prism station added. Its level-1 free station is Floating Prism L1 = Lvl2 Prism + Gravity Disruptor. Gravity Disruptor costs 200 Cosmic Runes and needs no separate input.
- **Group 5 completion.** Own one of each legendary now checks 15 legendaries; Group 5 adds +100%, and full-set completion remains +100%.
- **Floating Prism cost helper.** Select Floating Prism in Current Max Level Stations. A hidden panel opens with a three-way dropdown or `‹` / `›` arrows for the currently shown Prism cost, plus a count of max-level Floating Prisms already owned. Three Lvl1 Prism purchase costs are checked in cycle order: **300 Moon + 600 Ice**, **250 Death + 500 Poison**, **200 Cosmic + 400 Blood**. The helper also shows total rune amount for one max-level Floating Prism. Gravity Disruptor cost (200 Cosmic) is included.
- **Game v1.83 feat tiers.** Max Level 500 → Tier 32, 600 → Tier 34, 700 → Tier 35, 800 → Tier 37, 900+ → Tier 39. Level 400 remains Tier 30. The hidden tiers control still reveals choices beyond the always-visible Tier 25 unless spoilers are open.
- **Save format v9.** Save strings, share links and PNG payloads now pack three additional legendaries, Floating Prism station state, Prism-cycle choice and count. Save format marker changed from `8` to `9`.

### Changed

- **Five-group colouring.** Group 1 Ice blue, Group 2 Poison green, Group 3 Blood red, Group 4 Moon yellow, Group 5 Cosmic magenta. Death rune colour is intentionally skipped. Labels, bonus, completion, station and breakdown rendering follow all five groups.
- **Tercet rune calculation.** `RUNE_COST.tercet` is no longer a fixed price. Tercet uses two max-level Floating Prisms; each Floating Prism L1 needs one Lvl2 Prism + one Gravity Disruptor; each Lvl2 Prism merges two Lvl1 Prisms. Tercet for one currently shown phase is `2 * Lvl2 Floating Prism`, i.e. `2 * (2 * (Lvl2 Prism + Gravity Disruptor))`, with Lvl2 Prism = `2 * Lvl1 Prism`; total per Tercet is eight Lvl1 Prism purchases + four Gravity Disruptors, with Lvl1 Prism purchase costs cycling in the three shown costs.
- **Singularity rune calculation.** Singularity = 2 × Lvl2 Meteor = 4 × Lvl1 Meteor = 1,600 Cosmic + 1,600 Moon Runes. L1 Meteor costs 400 Cosmic + 400 Moon Runes.
- **Binary rune calculation.** Binary = 2 × Lvl2 2D Printer = 4 × Lvl1 2D Printer = 3,600 Poison + 3,600 Ice Runes. L1 2D Printer costs 900 Poison + 900 Ice Runes.
- **Applied scope.** Hacked station variants are deliberately excluded; Meteor, 2D Printer and Floating Prism max level is L2. No previously shipped legendary cost, formula, spoiler, group bonus or invention is intentionally changed except the v1.83 requirements above and the colour reassignment.
- **Service worker cache** bumped from `time-travel-planner-v17` to `time-travel-planner-v2.1.0`; old caches are removed on activation.
- **PWA manifest** gains `id: "./"`. The dotless `nojekyll` duplicate was removed; `.nojekyll` remains.

### Compatibility

- Old **format-v8** share links, PNG payloads, pasted links and `NM-TimeTravel-…` PNG filenames still load. The 12 original legendaries are retained in their existing packed order; Singularity, Binary and Tercet are appended and default to 0. Original station checks are retained; Floating Prism / Prism-cycle fields default to none / first cost. Old Drallieiv Helper links are unaffected.
- Old `localStorage` under `inventorPlanner.v1` remains the storage key. Schema is extended with defaults; valid v2.0.3 saved setups are accepted. Invalid or dangerous stored fields are discarded rather than merged. Shared links created with v2.1.0 require a v2.1.0 reader; format-v8 readers cannot read format-v9 links.

### Known scope notes

- Single-Tercet cost is computed from the currently shown Prism phase. Base-cost mode recomputes per-copy Prism-cycle costs across multiple Tercets. **Effective-cost mode keeps the app's per-copy free-station discount plus currently entered station/rune deductions, but does not re-simulate unrelated Prism purchases or shared component construction across mixed purchases.**
- The currently shown Prism phase is chosen by the user; it cannot be inferred from existing Prism purchases, Prism inventory, or purchases made outside Floating Prism construction. Count means max-level Floating Prisms already owned; it is not a count of Lvl1 Prism purchases.
- The three-state scan checks all cycle positions for a max-level Floating Prism at the current phase; it does not search for the cheapest mixed purchasing schedule.

### Security

- **Content-Security-Policy (meta):** `default-src 'none'`; allow only same-origin plus inline script/style for this single-file app; data-image/font assets; no remote scripts, objects, frames, forms, `base` hijacking, or outbound connections. `connect-src 'none'`. Trade-off: inline `script-src 'unsafe-inline'` / `style-src 'unsafe-inline'` remains because the app is intentionally one HTML file. `frame-ancestors`, `X-Content-Type-Options`, HSTS and `X-Frame-Options` require server headers and cannot be supplied by GitHub Pages meta.
- **Referrer:** `no-referrer`; external links use `rel="noopener noreferrer"`.
- **Stored-state allow-list:** replace blind `Object.assign` restoration with explicit key/type/range validation. Unknown keys, `__proto__`, `constructor`, `prototype`, malformed JSON, wrong types and out-of-range values are discarded; valid data is copied field by field. Bounded `hist`, `plan`, `spend`, `tm.leg`, `tm.tare`, `tm.inv`, `tm.stn`. Invalid saved setups show a one-time notice. Save-string `loadState` retains strict lengths, version checks, finite/range checks and full stream checks. **No user-authored rich text/HTML/markdown is rendered; dynamic display uses `textContent`.**
- **Import caps:** maximum pasted/link string 4,096 characters; maximum PNG file size 8 MB; PNG signature required; safe filename fallback; bounded PNG chunks, chunk lengths, tEXt keyword/value lengths; matching tEXt chunk CRC checked; no arbitrary drop fallback. Require PNG type or `.png`. No ZIP, XLSX, CSV, SVG, formula, `eval`, `new Function`, `document.write`, `postMessage`, iframe, archive-path or secret import surface exists.
- **Service worker:** ignore non-GET and cross-origin requests; cache only `response.ok`, non-opaque responses; never cache or serve cross-origin responses; `index.html` fallback only for navigations; non-navigation requests do not receive HTML fallback; versioned cache.
- **Storage errors:** failed writes (full/blocked storage) are surfaced once per session; corrupt or unsafe stored data shows a notice instead of being silently trusted. Nothing was claimed tested beyond the checks recorded in Evidence.

### Evidence

- `node --check` on the extracted application script.
- Playwright Chromium automated checks on 2026-12-09 against this folder served locally. Checked rendering (5 groups / 15 legendaries), sprites, feat caps, Group 5 math, Prism/FP/Tercet rune helpers, station costs and icons, Prism dropdown + arrows + count, legacy format-v8 share-link import, format-v9 round trip, PNG export/re-import, generated PNG `tEXt`, malformed PNG rejection, file-size rejection, poisoned `__proto__` / `constructor`, invalid JSON, XSS-string rejection, no CSP violations, no page errors, no external requests, offline reload, cache version, and no unrelated output. Original-source format-v8 link was generated from the untouched v2.0.3 source in this workspace.
- Not verified in this session: NecroMerger in-game purchase ordering or component accounting beyond the formulas supplied; Firefox; Safari; iOS; Android physical device; fresh GitHub Pages deployment; multi-player/shared-origin storage; actual payment/components in-game; all mixed-purchase schedules. Prism-cycle details taken from your supplied v1.83 rules; Meteor / 2D Printer / Floating Prism L1 costs taken from attached wiki pages; Singularity / Binary / Tercet sprites taken from attached wiki pages; Floating Prism max-level station icon from an embedded Lvl2 Floating Prism sprite.
