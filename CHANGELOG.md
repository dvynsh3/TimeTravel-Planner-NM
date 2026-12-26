# Changelog

All notable changes to **Time-Travel Planner** are documented here.
Newest first. Dates are IST.

## [v2.2.0] - 2026-12-26

**A Rune Breakdown popup with its own Base/Effective and Tare controls, legendary sprite links, a tappable footer, proportional community buttons, and a two-page floating Time Machine bar.** This folder is the 2026-12-26 revision of v2.2.0: the first build was dated 2026-12-25, and what changed afterwards is marked **Revision** below. Shard and rune formulas, saved setups and share strings are unchanged; the Experiments and Legendaries PNG exports are unchanged.

### Added

- **Rune Breakdown popup.**
  - The total Time Shards button still opens **Time Shard Breakdown** by default. In the breakdown popup, a switch button sits immediately to the left of the close button and shows both icons at all times: the ice rune icon for Rune Breakdown and the Time Shard icon for Time Shard Breakdown. The active view's icon is coloured and the other is dimmed. Tapping the switch button, or anywhere on the popup heading row outside a button, flips between **Time Shard Breakdown** and **Rune Breakdown**, and the popup title follows. The switch appears only in the two breakdown popups, and total Time Shards always opens Time Shard Breakdown.
  - **Rune Breakdown** opens with the same six-rune grid as the calculator's `Runes needed` row (Ice, Poison, Blood, Moon, Death, Cosmic), mirroring the calculator's totals for the same toggles and Tare, followed directly by **Base costs / Effective costs** and **Tare** buttons. **Revision:** the calculator's Tare/mode notes are no longer copied into Rune Breakdown; instead the heading gets extra bottom padding (18 px instead of the sheet's usual 8 px, only while Rune Breakdown is showing), followed by a single muted line `Individual rune costs required to make the pending legendaries.` before the six top rune count blocks; the Base/Effective/Tare buttons and then the six detailed rune blocks follow those top counts.
  - The popup keeps its own Base/Effective and Tare state. It starts from the calculator's state; changes inside the popup affect only the popup, survive closing and reopening, are not changed by later calculator toggles, and reset on page reload. They are not saved or shared.
  - The popup's **Tare** button is shown only while the calculator's Tare is on. With it, Tare can be turned off inside the popup; tapping it again returns to the calculator's Tare setting without taking a new Tare snapshot. With the calculator's Tare off, no popup Tare button or Tare figures appear in Rune Breakdown.
  - Below the grid, one rune block per type in the order **Ice, Poison, Blood, Moon, Death, Cosmic**, each with a gold heading and its rune icon, white bold subheadings for Current Runes / Legendaries, and a white bold `<Rune> Rune Total` line as the last line of the block. **Revision:** this replaced the first build's `Current Stock` / `Planned Legendaries` sections and its `Full rune cost` / `Tare x… subtracted` sub-lines.
    - Under **Base costs**, the first subheading reads `Current Runes Not Considered` and the Current Runes content is hidden entirely (no entries and no `None` placeholder), because Base totals do not subtract entered runes or stations. Under **Effective costs**, the subheading reads `Current Runes` as before and lists the entered rune amount (labelled `Input Runes` instead of `Entered stock`) and each owned max-level station's runes for that rune (including Floating Prism), only when non-zero (or a muted `None` when nothing applies). Tared legendaries are never listed here; they are handled entirely under `Legendaries`. Switching between Base and Effective swaps the heading and rows accordingly.
    - `Legendaries` lists each planned legendary as `<name> x<count>` with its gross full rune cost, and when a Tare applies, the next line is a smaller italic dimmer `Tared: <name> x<count>` with the amount subtracted (for example `Lich x12` with `7,680`, then `Tared: Lich x3` with `-1,920`). Every Current Runes row and Legendaries line uses the same muted grey; only the tared lines differ (italic, 14 px, darker grey).
    - The `<Rune> Rune Total` line shows the rune's net need (gross minus tared minus stock), matching the top grid and the calculator's `Runes needed` for the same toggles. Full cost minus tared equals the net figure, and every block reconciles to its top grid total. Empty Legendaries groups (and Effective Current Runes with nothing to show) still show a muted `None` with no zero row.
- **Legendary sprite links.** Each legendary sprite on the calculator tab is now a button. Tapping it opens the Information popup on the Legendaries view using the calculator's current Base/Effective setting, scrolled so that legendary's card is in view, and highlights the card by changing its background colour for one second before returning it to normal. The sprite keeps its 64 × 64 size and dimmed/owned look; the tile's name, bonus, preview and count controls are unchanged.
- **Footer link.** The footer text is now `Resources from the NecroMerger wiki & community tools.`, styled as plain muted text rather than a link. Tapping it opens the Information popup scrolled to the bottom in whichever view (Legendaries or Stations) was last open.
- **Floating Time Machine bar, page 2.** On phone-width screens the floating bar in Time Machine mode has two pages. The whole bar can be swiped left/right (pointer events, 30 px threshold), and the two-dot pill inside the bar also switches pages on tap. Page 1 is the existing shard total and breakdown; page 2 replaces it with the six rune icons and their counts in order Ice, Poison, Blood, Moon, Death, Cosmic, taken from `Runes needed` so Effective/Base, entered runes, stations and Tare are respected. The bar's width and height are unchanged from v2.1.8. The chosen page is kept while switching between Spender, Planner and Calculator, and resets on reload. The first 2026-12-25 build's layout and permanent dots were changed in the 2026-12-26 revision:
  - **Rune cards.** Each rune on page 2 now sits in its own dark card matching the calculator's Runes needed card (near-black purple fill, 2 px edge, 5 px radius, 24 px icon, 15 px bold value). The row stretches to the bar with 4 px padding on all four sides and 4 px gaps between cards, so the left/right outer gaps match the inner gaps (the earlier revision had 10 px outer padding against 4 px inner gaps); every card stays full height and the numbers keep clear space above the dots.
  - **Smaller white/grey dots.** The two-dot pill is now a small dark translucent rounded pill (about 28 × 15 px) containing 6 px dots: the active page's dot is white and the inactive dot is translucent grey-white. The earlier yellow/gold dots and border are gone. The pill sits at the bottom edge of the rune cards and overlaps their lower part without touching any number; page 1 is unchanged.
  - **Dots hide on page 2 only.** On the shard page the dots stay permanently visible. On the rune page they fade out (and stop taking taps) about 3 seconds after that page is shown or was last interacted with, and come back on any swipe, wheel gesture, pointer press or dot tap on the bar. Returning to page 1 keeps them visible permanently.
  - **Desktop trackpad swipe.** While the floating bar is visible, a horizontal two-finger trackpad/wheel gesture over the bottom bar area flips pages (positive horizontal delta goes to page 2, negative back to page 1), including Shift + vertical wheel. Vertical-dominant scrolling is left alone. Small horizontal deltas accumulate before flipping, and a short lock prevents double flips.
  - **Drag bug fix.** On the rune page, a mouse swipe that started on a rune icon could be cancelled by the browser's native image drag; the icons no longer intercept pointers or start drags.

### Changed

- **Current runes and stations popup:** `Switch to Effective costs to see these values reflected in the rune counts.` now sits directly below the `Current Max Level Stations` heading. Each block in the `Total Runes` grid is now a button: tapping one closes the current popup and opens **Rune Breakdown** directly. The six rune blocks in the calculator's `Runes needed` row still open Current runes and stations as before.
- **Community buttons:** `Wiki`, `Drallieiv Helper` and `UncleMumble Calculator` now sit in one non-wrapping row at the bottom of the Information popup (both views), all three wider than the previous compact buttons with the same height and font. Their widths grow in proportion to their label lengths (4 : 15 : 22) and the row spans exactly the width of the three legendary cards above it, including on desktop widths.
- **Footer copy** updated as described above. The Calculator tab's `Click the runes to add current amounts` note is unchanged.
- **Service worker cache** bumped `time-travel-planner-v2.1.8` → `time-travel-planner-v2.2.0`. No shard-cost, formula, rune, Group 5, security, storage-key, save-format or shared-link schema change. Format-v8 reading / format-v9 output and `inventorPlanner.v1` are unchanged. The Experiments and Legendaries PNG exports are unchanged (the legendaries export uses its own tile markup and does not include the new sprite buttons).

### Verification

- Extracted application + service-worker syntax and manifest JSON checks.
- Chromium checks on 2026-12-26 (revision, local server, automated Playwright): Rune Breakdown shows no Tare/mode note and a muted line `Individual rune costs required to make the pending legendaries.` as the first content below the heading, before the six top rune count blocks (the Base/Effective/Tare buttons and six detailed blocks follow those counts); the Rune Breakdown heading has 18 px bottom padding instead of the base 8 px (checked to drop back to 8 px on Time Shard Breakdown and return on switching back), leaving the intro line below it; under Base costs every section heading reads `Current Runes Not Considered` with no Current Runes rows or `None` placeholders (0 rows across all six sections), while switching to Effective costs restores `Current Runes` with its stock rows and switching back hides them again; under Effective costs the subheadings read `Current Runes` / `Legendaries` (the latter in both modes) and, with the `<Rune> Rune Total` lines, are computed white and bold; all item rows and legendary lines share one muted grey and tared lines are italic, 14 px and darker; with Lich 12 planned and 3 tared (Base costs) the Ice block shows `Lich x12` / `7,680` with `Tared: Lich x3` / `-1,920` below it, tared legendaries appear only under Legendaries, and the Ice total reads 9,520 (gross 13,040 − tared 3,520); the gross − tared = total reconciliation and the 10-scenario arithmetic suite (Base/Effective × Tare on/off, stock, stations, Tercet phases, large numbers, empty state with `None` placeholders) all passed; the floating Time Machine bar still matches v2.1.8's size at 320, 433 and 999 px and is hidden at 1000 px; computed dots are 6 px white (active) and translucent grey-white (inactive) inside a 28 × 15 dark translucent pill with no border; rune-page cards match the calculator Runes needed card styling and stretch full height with 4 layout-px padding on all sides and equal horizontal gaps (left 4.00, four inner gaps 4.00, right 4.00 at 320, 433 and 999 px, previously 10 px at the outer edges); the pill overlaps the middle cards without touching numbers; dots are still visible at ~2.2 s and hidden (opacity 0, inert, no pointer events) by ~3.5 s on page 2, reappear on swipe, wheel gesture, dot tap or pointer down and hide again ~3 s later, while page 1 keeps them permanently (after 3.3 s on first load and after returning from page 2); mouse swipes starting on rune icons work at 320, 433 and 999 px; horizontal and Shift+wheel gestures flip pages (two 18 + 22 px events accumulate), vertical wheel is not blocked, horizontal wheel is `preventDefault`-ed, page and hidden dots persist across tab switches, and wheel does nothing at 1000 px; no console errors. Not verified in the revision: real trackpad/touch hardware, Firefox / Safari / iOS / Android hardware, fresh GitHub Pages deployment, in-game NecroMerger.
- Chromium checks on 2026-12-25 and 2026-12-26 (local server, automated Playwright): Rune Breakdown totals and per-rune sections matched `runesNeeded()` in 10 scenarios (Base/Effective × popup Tare on/off, all three Tercet phases, free-station discounts, Group 5, entered runes, stations, Floating Prism, planning below the Tare, large numbers and the empty state), and every section reconciled to its top row; popup-local state starts from the app, follows untouched app toggles, freezes after a change inside, persists across close and reopen, and resets on reload; the Tare button appears only while the app's Tare is on, and toggling it off and on returns to the app's Tare; the heading row and the switch button flip between Time Shard Breakdown and Rune Breakdown, the switch is hidden on every other popup and only switches between those two breakdowns; total Time Shards always opens Time Shard Breakdown; Total Runes blocks jump straight to Rune Breakdown while calculator rune blocks still open Current runes and stations; the "Switch to Effective costs" note sits directly below the Current Max Level Stations heading; empty stock/planned groups show `None` with no zero rows; legendary sprite clicks (mouse and Enter) open Information on the Legendaries view with the app's Base/Effective costs, scroll that card into view and highlight it for one second without changing state; the footer is a plain muted text button that opens the last-used Information view scrolled to the bottom; the three community buttons sit in one non-wrapping row whose left and right edges match the three legendary cards above at 320, 360, 390, 433, 488, 520, 600 and 1440 px, all three are wider than the previous compact buttons with the same height and text inside their borders; the floating Time Machine bar's width × height matches v2.1.8 at 320, 360, 390, 433, 488, 520 and 999 px and is hidden at 1000 px and wider; mouse swipes and dot taps flip between the shard page and the rune page, rune order and values match `runesNeeded()`, switching to Planner and back keeps the chosen page, and page-2 numbers sit above the dots with clearance; for a shared sample setup the Experiments PNG (1500 × 2194) and Legendaries PNG (1500 × 2829, Tare and Effective on) were byte-identical to the v2.1.8 exports; the service worker registered `time-travel-planner-v2.2.0` and cached the six shell assets, and an offline reload still rendered the app; no console errors.
- **Not verified:** Firefox / Safari / iOS / Android hardware (including real touch swipes and trackpads), actual NecroMerger in-game checks, fresh GitHub Pages deployment. v2.1.8 checks are not claimed as retested in v2.2.0 except the checks listed here. The 2026-12-26 revision's layout observations were made on screenshots at 1× (320, 999 px) and 2× (433 px) device scale in local Chromium only.

## [v2.1.8] - 2026-12-22

**Legendary tiles now show the Time Shards the next additional copy of that legendary will give, above the −/+ controls.** Shard costs, runes, formulas, saved data and share strings are unchanged.

### Changed

- **Legendary tile preview line.** The `(+xx%)` line that sat under the −/+ controls now sits above them, directly under the `+first% / +extra%` bonus line, and shows the Time Shard icon followed by the Time Shards the next additional copy of that legendary will give (for example `[shard icon] 225`), without brackets. The amount text stays centred in the tile, aligned with the count below it, while the Time Shard icon sits to its left with a small gap.
  - At count 0 it shows what the first copy gives (Lich: 10%); at count 1 or more it shows what the next extra copy gives (Lich: 5% each). It is the exact increase in the Time Machine's shard total, rounded down, if that copy were added, so it also includes any group set bonus or "one of each" bonus that the copy would complete.
  - It previews the next copy, not the total contributed by copies already owned. In Group 1, once all three legendaries are owned at least once, all three tiles show the same extra-copy amount regardless of their individual counts (for example 2 / 5 / 3 all show the same value); pressing + on any of them raises the total by that amount.
  - At a legendary's own cap (Archdemon, Robo Chicken and Shield Bot at 4; The Cursed, The Colossus, The Infernal, Singularity, Binary and Tercet at 1) it shows `0`. At the tile limit the preview still shows the gain the next copy would give while + stays disabled until a tile is freed or **Ignore limits** is turned on. With Tare on, the preview uses the planned total count. Hovering the line shows a tooltip naming the legendary.
- **Tile styling:** the dimmed silhouette filter now applies only to the legendary's own tile image, so the Time Shard icon in the preview line is shown in full colour.
- **Service worker cache** bumped `time-travel-planner-v2.1.7` → `time-travel-planner-v2.1.8`. No shard-cost, formula, rune, Group 5, security, storage-key, save-format or shared-link schema change. Format-v8 reading / format-v9 output and `inventorPlanner.v1` are unchanged. The legendaries PNG export is unchanged: its tiles still show the owned count and `(+xx%)`.

### Verification

- Extracted application + service-worker syntax and manifest JSON checks.
- Chromium checks on 2026-12-22: tile order is image → name → `+first% / +extra%` → preview line → −/+ controls; the preview line shows the 14 px Time Shard icon in full colour followed by the amount with no brackets and has a tooltip naming the legendary; the amount text is centred on the tile and aligns with the count box centre below, with the icon to its left (checked at 488 px); for all 15 legendaries at level 60 / tier 20 / Other 100%, adding the first copy (0→1) and, where allowed, a second copy (1→2) raises the Time Machine total by exactly the number shown (Lich 450 then 225; Reaper 900 then 450; Shield Bot 1350 then 675; Soul Stalker 1800 then 900; The Cursed 1800; Singularity 2250); group completion is included (Harpy at 0 with Lich 1 and Gorgon 2 shows 1350 = first 10% + set 20%; Cyclops at 0 with Reaper 1 and Archdemon 4 shows 2700 = first 20% + set 40%); Group 1 with Lich 2, Gorgon 5 and Harpy 3 shows 225 on all three tiles and each + raises the total by 225, and after adding one to each (3 / 6 / 4) all three still show 225; maxed legendaries show `0` with + disabled (Archdemon 4, The Cursed 1); at the tile limit (level 40, 33 legendaries, `(33/33)`) + is disabled while previews still show 41, and with **Ignore limits** on + works and raises the total by 41; Tare with Lich planned 2 / tare 1 reads `1` and `/2` and previews 225; large values (level 1000, tier 39, Other 819.1%, 3 extra sets) shorten to `6.52m`, `13.04m`, `26.08m` and `195.66m` and fit in 3-column tiles at 320 px and 488 px widths; desktop layout checked in a 1000 px-wide frame; no console errors.
- **Not verified:** Firefox / Safari / iOS / Android hardware, actual NecroMerger in-game checks, fresh GitHub Pages deployment. v2.1.7 checks are not claimed as retested in v2.1.8 except the checks listed here.

## [v2.1.7] - 2026-12-22

**Save slots and a one-level undo in the Save and Export popup, the `Experiments / Legendaries` mode label, and community links moved into the Information popup.** Shard costs, runes, formulas and share strings are unchanged.

### Added

- **Save and Export popup** (renamed from Export). A new **Saves** section sits before the Export controls with four buttons — `Setup-1`, `Setup-2`, `Setup-3` and `Previous Export` — followed by `Single click to paste setup link. Double click to save current setup.`
  - Single click pastes that slot's saved link into the Load box and shows `setup-1 link pasted` (or `setup-2`, `setup-3`, `previous export link pasted`); it does not load until **Load** is clicked.
  - A second click within 500 ms (double click / double tap) saves the current setup into that slot, shows `saved as setup-1` (or `saved as previous export`) and leaves the new link in the Load box. This paste-then-save gesture keeps single clicks instant on phones.
  - Clicking a slot with nothing saved shows `Double click to save a setup first.`; clicking `Previous Export` before any export shows `Export a setup first.`
  - `Previous Export` updates to the current link whenever **Export to PNG** is clicked; double-clicking it saves the current setup there as well.
  - Slots persist in this browser's local storage under `inventorPlanner.saves.v1` as full share links. This is a separate key: `inventorPlanner.v1`, the save format and share strings are untouched.
- **Undo button** at the top right of the Save and Export popup header, styled like the additional-shards undo in the Spender. It restores the complete app state from before the last load: the popup's Load button (pasted, saved-slot or helper link), a PNG loaded by picker, drop or filename, and opening a shared link that replaces the stored setup on start-up. It works once per load (clears after use) and lives in memory only, so a reload clears it.

### Changed

- **Export mode button** now reads `Experiments / Legendaries`: the selected mode is white and the other mode plus the `/` are grey. Clicking anywhere on the button still switches modes.
- **Community links** (`Wiki`, `Drallieiv Helper`, `UncleMumble Calculator`) moved from the footer to the bottom of the Information popup, in both its Legendaries and Stations views, as compact single-line buttons with more space above them. The footer keeps the `Costs and formulas from the NecroMerger wiki & community tools.` line, which now sits closer to the bottom bar on mobile.
- **Popup hints:** `Single click to paste setup link. Double click to save current setup.` now uses the same font size (14 px) as `Can also input the link from Drallieiv Helper.`
- **Service worker cache** bumped `time-travel-planner-v2.1.6` → `time-travel-planner-v2.1.7`. No shard-cost, formula, rune, Group 5, security, storage-key, save-format or shared-link schema change. Format-v8 reading / format-v9 output and `inventorPlanner.v1` are unchanged.

### Verification

- Extracted application + service-worker syntax and manifest JSON checks.
- Chromium checks on 2026-12-22: Save and Export popup shows the Saves section before Export with the four buttons and helper line; empty Setup slot shows `Double click to save a setup first.` and empty Previous Export shows `Export a setup first.`; two quick clicks save (`saved as setup-1`) and persist in `inventorPlanner.saves.v1`; a single click pastes the saved link into the Load box (`setup-1 link pasted`) without loading; Load restores that setup; Previous Export updates on Export to PNG and pastes/saves with `previous export link pasted` / `saved as previous export`; undo is enabled after a load and restores the prior plan, shards, live flag, TM level/feats/other/leg/tare/inv/stn and hash, including after a PNG-file load, a helper-link load and a shared link opened on start-up (which also restores the stored state); undo clears after use; mode button reads `Experiments / Legendaries` with the selected side white and the other side and `/` grey, and toggles from any part of the button; the save helper line and the Drallieiv Helper line are both 14 px; the footer has no community buttons, keeps the note and at 488 px the note sits 1–2 px above the bottom bar (checked at 320–430 px frames too); the Information popup has the three compact single-line links at the bottom in both views (one row at 320–488 px, 28 px above them) with the helper link matching `helperUrl()`; save slots reload from local storage; in a 390 px-wide frame the popup fits and single-click paste / two-click save behave the same; no console errors.
- **Not verified:** Firefox / Safari / iOS / Android hardware (including real-device double-tap timing), actual NecroMerger purchase checks, fresh GitHub Pages deployment. v2.1.6 checks are not claimed as retested in v2.1.7 except the checks listed here.

## [v2.1.6] - 2026-12-14

**Tare wording now says Pending/Total, and the legendaries PNG carries the same reminder under its runes card.** Shard costs, rune costs, saved data and share links are unchanged.

### Changed

- **Tare note:** the calculator's runes card and the Information popup now read `Tare: sets counts to zero, shows (Pending/Total)`. The count boxes themselves are unchanged (`0/5`, `4/9`), and the pending half is still the only editable one.
- **Legendaries PNG:** when the sheet's Tare toggle is on, a muted line under the runes card reads `Showing Pending/Total legendaries below`; with Tare off the sheet is unchanged.
- **Service worker cache** bumped `time-travel-planner-v2.1.5` → `time-travel-planner-v2.1.6`. No shard-cost, formula, rune, Group 5, security, storage-key, save-format or shared-link schema change. Format-v8 reading / format-v9 output and `inventorPlanner.v1` are unchanged.

### Verification

- Extracted application + service-worker syntax and manifest JSON checks.
- Chromium checks on 2026-12-14: the calculator note reads `Tare: sets counts to zero, shows (Pending/Total)`; with the export Tare toggle on the sheet shows `Showing Pending/Total legendaries below` between the runes card and Group 1, and exports at 1500 × 2829 with no clipping; with Tare off the line is absent and the sheet stays 1500 × 2763; no console errors.
- **Not verified:** Firefox / Safari / iOS / Android hardware, actual NecroMerger purchase checks, fresh GitHub Pages deployment. v2.1.5 checks are not claimed as retested in v2.1.6 except the checks listed here.

## [v2.1.5] - 2026-12-13

**Legendaries PNG export, Tare counts shown as pending/planned, and a progress bar on the "Own one of each legendary above" card.** Shard costs, rune costs, saved data and share links are unchanged.

### Added

- **Legendaries PNG export.** The export popup now has one mode button showing the current mode; tap it to switch between **Experiments** and **Legendaries**. Experiments is the default and its toggles are unchanged (`Show names`, `Show description`, `Using Spender`, `Show Lvl 100+`). Legendaries mode has only `Tare costs` and `Effective costs`. Both default to the app's current Tare and Effective costs state when the popup opens, never write back to the app state, and are not part of the share string.
- The legendaries sheet is the app's own card: the same markup, stylesheet, fonts, pixel icons, group colours and dimmed unowned silhouettes, laid out at 640 CSS px and rasterised into a 1500 px wide sheet under the same header as the experiments export (logo, title, `NecroMerger`, state string, `#1a0f2b` background and glow). It carries the runes card (time-shard total as icon + number, no Base/Tare buttons and no info popup), groups 1–4, the completion card with its progress bar, then Group 5. The big legendaries total is prefixed with the Devourer level, for example `lvl 60 | 325%`. The sheet is trimmed to the card's real bottom border plus a 20 px margin, so nothing is clipped and the image is simply tall.
- **Export filenames:** `NM-TTP-EXP-<state>.png` and `NM-TTP-LEG-<state>.png`. Both embed the usual `TimeTravel` text chunk, so either can be loaded back; the filename fallback and `loadState` now accept `NM-TTP-LEG-` and `NM-TTP-EXP-` as well as `NM-TimeTravel-`.
- **Completion progress bar** above the `n/12 owned` line in the `Own one of each legendary above` card, in the app and in the legendaries PNG.

### Changed

- **Tare count boxes** read **pending/planned** while Tare is on — for example `0/5` right after Tare, then `4/9` after adding four more. Only the pending number is editable; the `/planned` part is plain text. With Tare off the box shows a single number again. The planned total is still what drives shards, group bonuses and rune costs, and planning below the tare shows the pending value as negative (the runes card shows the refund).
- **Legendary tile styling:** names are gold, and the per-legendary total bonus is bracketed, such as `(+50%)`, and shown smaller in the app's neutral grey under the count controls.
- **Tare note** now reads `Tare: sets counts to zero (Pending/Planned)` in the legendaries card and in the Information popup.
- **Service worker cache** bumped `time-travel-planner-v2.1.4` → `time-travel-planner-v2.1.5`. No shard-cost, formula, rune, Group 5, security, storage-key, save-format or shared-link schema change. Format-v8 reading / format-v9 output and `inventorPlanner.v1` are unchanged.

### Verification

- Extracted application + service-worker syntax and manifest JSON checks.
- Chromium checks on 2026-12-13: export popup opens on Experiments; the mode button switches to Legendaries and back, showing only the two legendaries toggles; toggling export Tare/Effective does not change the app's Tare/Effective state; the Tare count box reads `0/5` after Tare and `4/9` after four more, and returns to a plain number with Tare off; gold names and `(+50%)` totals render; the completion bar tracks `7/12` as 58.33%; the legendaries PNG exports at 1500 × 2763 with no clipped frame and a 20 px bottom margin; the Experiments export still downloads with its original layout; `loadState` round-trips `NM-TTP-LEG-`, `NM-TTP-EXP-` and `NM-TimeTravel-` strings; no console errors.
- **Not verified:** Firefox / Safari / iOS / Android hardware, actual NecroMerger purchase checks, fresh GitHub Pages deployment. v2.1.4 checks are not claimed as retested in v2.1.5 except the checks listed here.

## [v2.1.4] - 2026-12-11

**Seasoning Experiment II (post-100) per-level Food multipliers updated; costs, saved data, and compatibility are unchanged.**

### Changed

- **Seasoning Experiment II.** Updated generated per-level output from `x1→x5`, `x5→x10`, `x10→x15`, …, `x40→x50` to the corrected progression:

| Level | Output | Level | Output |
|---|---|---|---|
| Lv1 | `x1 » x10` | Lv6 | `x50 » x60` |
| Lv2 | `x10 » x20` | Lv7 | `x60 » x70` |
| Lv3 | `x20 » x30` | Lv8 | `x70 » x80` |
| Lv4 | `x30 » x40` | Lv9 | `x80 » x100` |
| Lv5 | `x40 » x50` | | |

- **Service worker cache** bumped `time-travel-planner-v2.1.3` → `time-travel-planner-v2.1.4`. No shard-cost, formula, rune, Group 5, security, storage-key, save-format, or shared-link schema change. Format-v8 reading / format-v9 output, `inventorPlanner.v1`, and existing selections remain compatible; saved setups selecting Seasoning Experiment II simply use the corrected effects.

### Verification

- Application + service-worker syntax, manifest JSON, source scans.
- Browser checks in Chromium: `ALL.find(e=>e.id===101).effects` exactly matches Lv1–Lv9 requested `x1 » x10`, `x10 » x20`, `x20 » x30`, `x30 » x40`, `x40 » x50`, `x50 » x60`, `x60 » x70`, `x70 » x80`, `x80 » x100`; **Seasoning Experiment** (`id:1`) and other experiment effects/costs unchanged; format-v9 share-link round trip; no console errors.
- **Not verified:** Firefox / Safari / iOS / Android hardware, actual NecroMerger purchase checks, fresh GitHub Pages; v2.1.3 checks are not claimed as retested in v2.1.4 except checks listed here.

## [v2.1.3] - 2026-12-11

**Effective costs no longer changes Group 5 legendaries or Meteor / 2D Printer / Floating Prism; base/effective outputs match.**

### Changed

- **Group 5 effective costs.** Singularity, Binary and Tercet render identical construction costs with **Base costs** or **Effective costs**. The free station received *after* construction cannot discount construction, and there is only one of each legendary; Group 4 (Cursed / Colossus / Infernal) remains unchanged. `stationCredit()` returns no per-legendary credit for Group 5, and `netRune` no longer applies a Tercet discount when Effective costs is on. Existing currently-entered rune/station accounting and Groups 1–4 discounts are not changed. Base-cost output, Floating Prism phase output, six-cell ordering, Tercet formula, saved data and shared links are unchanged; Effective-cost amounts change only by removing inapplicable discounts.
- **Meteor.** Effective costs produces the same rune breakdown as Base costs; no level-1 Meteor discount is subtracted.
- **2D Printer.** Effective costs produces the same rune breakdown as Base costs; no level-1 2D Printer discount is subtracted.
- **Floating Prism.** Effective costs produces the same rune breakdown as Base costs; no level-1 Floating Prism discount is subtracted. All six rune cells, `Ice, Moon | Poison, Death | Blood, Cosmic`, `‹` / `›`, shared `S.tm.prismCycle`, and three actual Prism phases remain intact.
- **Service worker cache** bumped `time-travel-planner-v2.1.2` → `time-travel-planner-v2.1.3`. No storage-key, save-format, shared-link, security, or game-data schema change.

### Fixed

- **UTF-8 mojibake.** Replaced accidental `â€™`, `â€”`, and `â†’` sequences in saved-data notices and calculation output with `’`, `—`, and `→`; scanned shipped source for common mojibake markers.

### Verification

- Source syntax check.
- Browser checks in Chromium: per-card **Base costs ↔ Effective costs** equality for G4 `cursed` / `colossus` / `infernal`, G5 `singularity` / `binary` / `tercet`, and stations `meteor` / `2dprinter` / `floatingprism`; per-id `runesNeeded` equality for G4/G5 with no entered stock; `stnEff` equality for Meteor / 2D Printer / Floating Prism; Floating Prism six `.rv`, three `.cost-col`, two `.cost-divider`, and required rune order.
- **Not verified:** Firefox / Safari / iOS / Android hardware, actual NecroMerger purchase checks, or physical-device rendering; prior version-specific Firefox / Android checks in v2.1.2 are not claimed as retested in v2.1.3.

## [v2.1.2] - 2026-12-11

Layout corrections on top of v2.1.1; no rune formula, security, save-format, or other game-data change is intended. **Format-v8 / format-v9** shared setups remain readable; **G1–G4 completion output** intentionally corrects which legendaries are counted.

### Fixed

- **Firefox / Android event reliability.** Shared `eventTarget()` normalises element / text-node event targets. Tercet + Floating Prism arrows call `preventDefault()` / `stopPropagation()`, guard `.lc-prism` clicks against arrow origin, and use `touch-action: manipulation`. **Floating Prism `.cost-3x2` always renders six cells**, including zero-valued rune components in Effective-costs mode; ordering + numeric values come from `stnCost` / `stnEff`, and `renderRuneCells3x2` is shared with Tercet. Source checks passed in Chromium + Firefox; **Chromium Android-emulation `.tap`**; **actual Firefox Android / Chrome Android needs device retest**. 
- **UTF-8 repair.** Removed accidental Latin-1 mojibake; restored `»` / `·` in Planner and Spender experiment effects, selected/maxed states, progress lines, spending totals, invention copy, and Group-hack chips. Scanned shipped source for stray mojibake sequences.
- **Group 5 layout matching.** Singularity / Binary have two stacked `.lc-c` costs, no `|`. Tercet + Floating Prism use `.lc-wide` + `.lc-multi` + `.cost-3x2`. Rune order for those two is **Ice, Moon | Poison, Death | Blood, Cosmic**. 
- **Floating Prism Information sizing.** `.lc-fp` uses `.fp-station-icon`, matching Currently Stations Floating Prism **40 px**; `.fp-arrow` sizing is shared `.fp-arrow` sizing. 
- **Own-all outline.** Completion card accent brightened (`#3b5dc9` → `#78a5ff`) while retaining Death-rune dark blue background `#0a2f5d`. 
- **Own-all count.** “Own one of each legendary above” uses **`xx/12`**, counting Groups 1–4 only; Group 5 remains separate below. Completion bonus +100% follows Groups 1–4; Group 5 has its own +100%. `calcLeg` exposes `types` for G1–G4, `totalTypes` for all 15, `all/coreAll` for G1–G4 completion.
- **Current Max Level Stations grid.** Restored **3 station cards per row**. First nine stations render in a normal 3×3 grid. Final row has **Meteor + 2D Printer + Floating Prism**. Meteor / 2D Printer remain equal width; **Floating Prism is wider**. No full-width one-per-row layout.
- **No minimum-cost mode.** Removed `fpL2CostMinimum`, `fpCardCost`, `totalRuneValue`, `prismCardView`, and minimum display. Floating Prism card always shows **one actual phase breakdown**. `‹` / `›` cycle only phase **0 / 1 / 2**; in-card and i-popup controls share `shiftPrismCard`.
- **Floating Prism space.** Reduced card padding / gaps; removed forced stretch / extra blank space; Floating Prism aligns to start but contents are centred; last-row grid sizing no longer makes it taller than needed.
- **Information popup Group 5.** Both views use matching `.lc-row` + `.station-grid-last` layout. **Core rows:** three per row. **Legendaries:** G1–G3; G4 Cursed / Colossus / Infernal; G5 Singularity / Binary / Tercet. **Stations:** G1–G3; Meteor / 2D Printer / Floating Prism. Final row has three cards; first/meteor + 2D equal width; third Floating Prism / Tercet wider. Empty rows removed. `.lc` shell / name / icon / padding / gaps / centering match `.sk`.
- **Information popup Floating Prism arrows.** `‹` / `›` around Floating Prism icon cycle all three actual Prism-cycle costs; cost updates inside the Floating Prism card.
- **Information popup Tercet.** Tercet has `‹` / `›` buttons + click-to-cycle; arrows share `shiftPrismCard` / `S.tm.prismCycle` with Floating Prism. Cost uses **3 columns × 2 rows**. The accidental narrow single-column fallback is removed. 
- **Service worker cache** bumped `time-travel-planner-v2.1.1` → `time-travel-planner-v2.1.2`.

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
