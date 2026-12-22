# Time-Travel Planner for NecroMerger
> NecroMerger players can plan their Time Shard spending, and the legendaries and runes behind it, in one place instead of juggling several calculators and spreadsheets.

[![Licence: MIT](https://img.shields.io/github/license/dvynsh3/TimeTravel-Planner-NM)](LICENSE)
[![Live demo](https://img.shields.io/badge/live-demo-6f3fa0)](https://dvynsh3.github.io/TimeTravel-Planner-NM/)
[![Latest release](https://img.shields.io/github/v/release/dvynsh3/TimeTravel-Planner-NM)](../../releases)

**Try it:** https://dvynsh3.github.io/TimeTravel-Planner-NM/  ·  **Status:** active  ·  **Platform:** browser, mobile first; installable to the home screen

<!-- SCREENSHOT: hero -->
<p align="center"><img src="docs/screenshots/timetravel-planner-nm-hero.png" width="320" alt="Time Machine tab for a max level 60 run: Devourer 1500 x Feats 300% x Legendaries 215% x Other 100% = 9675 Time Shards, with 9 of 40 legendaries, the runes needed and the first legendary group below"></p>

> Unofficial fan project. Not affiliated with or endorsed by the NecroMerger developers.

## Why this exists
- **Who:** NecroMerger players about to prestige who need to decide how to spend Time Shards at the Inventor.
- **Before:** the work was split across the in-game calculator, a community planner for experiment costs, and a community spreadsheet for shard yield and runes. That meant disconnected tools, inputs in different formats and separate results that were confusing to read. By my own rough, unmeasured estimate it took at least four to five times as long, and mistakes crept in.
- **Now:** one page covers what to buy, how many shards a run gives, how many legendaries to make and what runes they cost. The whole setup travels in a link, which is easy to share on the community subreddit and Discord servers and to keep for later.

## What it does
- **Plan a purchase list:** pick experiment levels and see the total shard cost and which inventions it unlocks, with a progress bar towards the next one.
- **Spend a budget:** enter your current shards and the additional shards you expect (it can follow the calculator), tap experiments to buy them level by level, and be stopped before you overspend.
- **Estimate shard yield:** combine Devourer max level, feat tier, legendaries and "Other" %, with a full breakdown and the amount needed to advance a level.
- **See how many legendaries fit:** a counter such as (9/40) tracks the legendaries you chose against the tile limit for your run, with Store-O and Unstable Rift selectable.
- **Plan legendaries and runes:** see the runes your legendaries need, including applicable free-station discounts (Effective costs) and a Tare button for what you already own. With Tare on, each legendary's count box reads **pending/total** (for example `4/9`): the pending part is editable, the total is worked out for you. Group 5 construction and Meteor / 2D Printer / Floating Prism max-level-station costs are not reduced by Effective costs.
- **Track completion:** the "Own one of each legendary above" card has a progress bar above the `n/12 owned` count.
- **Preview the next legendary's shards:** each legendary tile shows, above its −/+ controls, the Time Shard icon and the Time Shards the next additional copy of that legendary will give. The amount text stays centred in the tile, aligned with the count below it, with the icon to its left. At count 0 that is what the first copy gives; once you own at least one it is what the next extra copy gives, including any group set bonus or "one of each" bonus that copy would complete. It previews the next copy, not a running total for the copies already owned, so in Group 1 all three tiles show the same extra-copy amount once each is owned, however many of each you have. At a legendary's own cap it shows 0; at the tile limit + stays disabled while the preview still shows the gain a free tile or Ignore limits would allow.
- **Game v1.83 legendaries:** **Singularity**, **Binary** and **Tercet** are Group 5 additions, max one each, +50%; a +100% Group 5 bonus applies when all three are owned. **Singularity** uses Lvl2 Meteors; **Binary** uses Lvl2 2D Printers; **Tercet** uses two Lvl2 Floating Prisms. Their max-level station icons are Meteor, 2D Printer and Floating Prism.
- **Floating Prism cost planning:** choose Floating Prism under Current Max Level Stations. In-card `‹` / `›` arrows cycle between the three actual Prism-cycle costs. Cost has three columns × two rows. Selected counts as one max-level Floating Prism; unselected counts as none. Tercet uses Lvl2 Prism + Gravity Disruptor; Gravity Disruptor costs 200 Cosmic Runes. See `CHANGELOG.md`.
- **Record what you hold:** enter runes and max-level stations you already have so the counts shrink to what is still needed.
- **Share a setup:** copy a link, or export a PNG that carries your save inside it. The **Save and Export** popup has one button reading `Experiments / Legendaries` (selected mode white) that switches between **Experiments** (the dashboard of experiment levels) and **Legendaries** (the legendaries card as it appears in the app, including runes needed, group bonuses and the completion progress; its big total reads `lvl <level> | <total>%`). Files are named `NM-TTP-EXP-<state>.png` and `NM-TTP-LEG-<state>.png` and load back either by pasting, uploading or dragging the image onto the page.
- **Keep setups and undo a load:** in the Save and Export popup, save the current setup to **Setup-1**, **Setup-2**, **Setup-3** or **Previous Export** (double click / second click within 500 ms) and paste it back into the Load box with a single click. `Previous Export` follows the last PNG export, and clicking it before any export says `Export a setup first`. A one-level **Undo** button in the popup header restores the setup you had before the last load, including when a shared link replaced it on start-up. The community links sit at the bottom of the Information popup as small single-line buttons.
- **Work with the community planner:** paste a Drallieiv Helper link to load its selection, or open the helper with your current picks.
- **Avoid spoilers:** Level 100+ experiments, dropdown rows and feat tiers stay hidden until you turn spoilers on.

<!-- SCREENSHOT: key flow -->
<p align="center">
<img src="docs/screenshots/timetravel-planner-nm-flow-1.png" width="32%" alt="Planner with Seasoning, Strength and other experiments selected and a total cost of 5,760 shards at the bottom">
<img src="docs/screenshots/timetravel-planner-nm-flow-2.png" width="32%" alt="Spender with 6,000 additional shards entered, 450 spent and 5,550 remaining after buying four experiments">
<img src="docs/screenshots/timetravel-planner-nm-flow-3.png" width="32%" alt="Runes needed for the chosen legendaries with Effective costs on, above the legendary group cards">
</p>
<p align="center"><sub>Left to right: plan a purchase list, spend a budget, work out the runes.</sub></p>

On a wide screen the calculator stays on the left while the spender or planner fills the right:

![Desktop layout with the shard calculator and legendaries on the left and the Spender with 1,500 current and 8,175 additional shards and eight experiments bought on the right](docs/screenshots/timetravel-planner-nm-desktop-spender.png)

![Desktop layout with the shard calculator and legendaries on the left and the Planner with selected experiments on the right](docs/screenshots/timetravel-planner-nm-desktop.png)

## Quick start
1. Open the live site on a phone or computer.
2. Tap **Planner**, then tap a level on any experiment. Every level before it gets selected too.
3. Check the **Total cost** at the bottom and the inventions unlocked.
4. Open the hourglass (calculator) tab, choose a Devourer max level, and add your legendaries with the + buttons.
5. Result: the Time Shards total at the bottom updates live, and the runes needed appear in the legendaries card.
6. Optional: use the Tare button to account for the legendaries you already have in your lair (counts then read pending/total), and tap the runes to enter your current runes and max-level stations.
7. To share a screenshot, open **Save and Export**, switch the mode button to **Legendaries** or **Experiments**, then **Export to PNG**.

On a phone, use your browser's "Add to Home Screen" for an app-like icon.

## Decisions and trade-offs
| Decision | Over | Because |
|---|---|---|
| One static HTML file | A hosted app or app-store build | It can be hosted free and added to the home screen. |
| The share link carries the whole setup | A separate code to copy and paste | The link is the thing people actually share and open. |
| A compact packed save string | Readable text | It had to stay short enough for links and PNG filenames. |
| Save format v9 with old format-v8 reading | Rebuilding all old links/PNGs | Security release and v1.83 additions can preserve old shared setups; new legendaries default to unselected. |
| Level 100+ content hidden by default | Showing everything | The game contains spoilers past level 100. |
| Read and write Drallieiv Helper links | Own format only | Selections carry across both tools. |
| Meta CSP + explicit import/storage validation | Relying on no injected content | One static file cannot set response headers; defence in depth blocks remote scripts/objects/frames/outbound connections and rejects hostile saved/shared data. Inline script/style remains necessary; no server-side header hardening is available on Pages. |
| Check results against community sources | Trusting my own formulas | See Evidence. |
| The legendaries PNG is the app's own card, rasterised | A second hand-drawn layout | The picture matches the tool, and colours, fonts, icons and layout come from one place. |
| Paste on first click, save on the second click | Waiting to see whether a click is a double click | Single clicks stay instant on phones; a double click or double tap saves the current setup into that slot. |
| Save slots in their own local-storage key | Putting them in the saved setup or share string | Setups stay private to the device and the save format and links do not change. |
| Preview the next copy's shard gain on each legendary tile | A running total of the shards contributed by copies already owned | It answers "what do I get if I add one more?", and keeps Group 1's three tiles showing the same extra-copy amount once each is owned. |

**What I left out on purpose**
- **Predicting shards earned per run:** the game's randomness makes it unreliable.
- **Previous-run invention progress:** built, then removed, because earlier runs' spend does not count towards it.
- **Other % from Timepieces, and chest and golem planning:** both exist in the community spreadsheet. I left them out deliberately and most probably will not add them. The in-game calculator already shows the exact contribution from other sources, the user can just input that as is, instead of each individual piece contributing to the final amount.
- **Only max-level stations are tracked:** Other stations at varying levels that you already own must be added by hand as runes. Chose to take this route to limit the number of inputs from user, a combined rune count is easier to input and re-input when trying multiple builds than entering all stations again.

## Known limits
- The Cursed, Colossus and Infernal cost the full sum of their two ingredients. Using up the Lich, Reaper and so on is not modelled yet; you need to lower those counts yourself.
- "Other" % is typed in, not worked out.
- Exporting a PNG may not download inside some in-app browsers. Use a normal browser.
- Tested on Chrome, Firefox and Safari. Game names and art belong to the NecroMerger developers (see THIRD_PARTY_NOTICES.md).
- Where this tool differs from UncleMumble's spreadsheet: level 40 base shards are 275 here (confirmed in game; the sheet returns a different value because of a lookup error), and Split-O costs 20,000 (from the in-game screen) where the sheet says 25,000.
- **Game v1.83 scope:** hacked station variants are excluded. Singularity, Binary and Tercet data follows the supplied v1.83 rules; in-game component ordering beyond those rules is not modelled. The Cursed, Colossus and Infernal ingredient-consumption limitation in v2.0.3 still applies; no claim is made for other groups.
- **Floating Prism cost scope:** choose the currently shown Prism phase yourself; purchases made outside Floating Prism construction, existing Prism inventory, unrelated Prism purchases, and mixed purchasing schedules cannot be inferred. Single-Tercet and base multi-copy calculations are phase-aware; **Effective costs applies currently entered station/rune deductions but no Floating Prism construction discount; Floating Prism base/effective construction costs match, and shared component purchases are not re-simulated.** The three-way scan checks all phases; it does not optimise a schedule. Floating Prism selection counts as **one max-level Floating Prism; unselected counts as none**; it does not infer Lvl1 Prism purchases.
- **Security scope:** Content-Security-Policy here is a meta tag; `frame-ancestors`, `X-Content-Type-Options`, HSTS and `X-Frame-Options` need server response headers. CSP permits inline script/style because this remains one HTML file; it still blocks remote scripts, objects, frames, outbound connections and form submissions. Oversized/corrupt imports are rejected. Format-v8 readers cannot read format-v9 output.
- **Save slots and undo scope:** Setup-1/2/3 and Previous Export live in this browser's local storage only (not in links or PNGs). Undo is one level, in memory only, and clears after use or on reload.
- This version was tested locally in Chromium; Firefox, Safari, iOS, Android hardware, fresh GitHub Pages deployment, and NecroMerger in-game verification remain unchecked in this session.

## Privacy and data
- Your setup and the four save slots are saved in your browser (local storage) on your own device. Save slots hold full share links; they are not uploaded.
- The page makes no network requests of its own after loading: no analytics, no accounts, no external fonts. Content-Security-Policy enforces `connect-src 'none'`; remote scripts, frames, objects, form submissions and `<base>` hijacking are blocked.
- A link or PNG contains your setup but nothing is uploaded anywhere. The Load button reads the clipboard only when you tap it. Imports are treated as untrusted data, with size/format checks, strict parsing and an allow-list. Corrupt or unsafe saved data is discarded; storage failures are shown.
- Links to the wiki, Drallieiv Helper and the spreadsheet open other sites.
- Works offline after the first load. It is served by GitHub Pages.

## Evidence
- v2.1.8 Chromium checks on 2026-12-22: the preview line moved above the −/+ controls and shows the 14 px full-colour Time Shard icon plus the amount without brackets (with a tooltip naming the legendary); the amount text is centred on the tile and aligns with the count box centre below, with the icon to its left (checked at 488 px); for all 15 legendaries adding the first copy (0→1) and, where allowed, a second copy (1→2) raises the Time Machine total by exactly the number shown; group-completion previews include the set bonus (Harpy at 0 with Lich 1 and Gorgon 2 shows 1350; Cyclops at 0 with Reaper 1 and Archdemon 4 shows 2700); Group 1 with Lich 2, Gorgon 5 and Harpy 3 shows 225 on all three tiles and each + raises the total by 225, and after adding one to each (3 / 6 / 4) all three still show 225; maxed legendaries show `0` with + disabled; at the tile limit (33/33) + is disabled while previews still show 41, and Ignore limits makes + add 41; Tare uses the planned total (Lich planned 2 / tare 1 previews 225); large values (level 1000, tier 39, Other 819.1%, 3 extra sets) shorten to `6.52m`, `13.04m`, `26.08m`, `195.66m` and fit at 320 px and 488 px widths; desktop layout checked in a 1000 px-wide frame; no console errors. No Firefox / Safari / iOS / Android hardware retest or in-game verification in this session.
- v2.1.7 Chromium checks on 2026-12-22: Save and Export popup shows the Saves section before Export with Setup-1, Setup-2, Setup-3, Previous Export and the helper line; an empty Setup slot shows `Double click to save a setup first.` and an empty Previous Export shows `Export a setup first.`; two quick clicks save (`saved as setup-1`) into `inventorPlanner.saves.v1`; a single click pastes the saved link into the Load box (`setup-1 link pasted`) without loading; Load restores that setup; Previous Export updates on Export to PNG and pastes/saves with `previous export link pasted` / `saved as previous export`; undo is enabled after a load and restores the prior plan, shards, live flag, TM level/feats/other/leg/tare/inv/stn and hash, including after a PNG-file load, a helper-link load and a shared link opened on start-up; undo clears after use; the mode button reads `Experiments / Legendaries` with the selected side white and the other side and `/` grey, and toggles from any part of the button; the save helper line and the Drallieiv Helper line are both 14 px; the footer keeps the note, has no community buttons and sits just above the bottom bar (checked at 320–488 px widths); the Information popup has the three compact single-line links at the bottom in both views (one row at 320–488 px, with extra space above) with the helper link matching `helperUrl()`; save slots reload from local storage; in a 390 px-wide frame the popup fits and single-click paste / two-click save behave the same; no console errors. No Firefox / Safari / iOS / Android hardware retest (including real-device double-tap timing) or in-game verification in this session.
- v2.1.6 Chromium checks on 2026-12-14: the calculator's Tare note reads `Tare: sets counts to zero, shows (Pending/Total)`; with the legendaries export's Tare toggle on, the sheet shows `Showing Pending/Total legendaries below` between the runes card and Group 1 and exports at 1500 × 2829; with Tare off the line is absent and the sheet exports at 1500 × 2763; no console errors.
- v2.1.5 Chromium checks on 2026-12-13: export popup opens on **Experiments** and the single mode button switches to **Legendaries**, which shows only **Tare costs** and **Effective costs**; toggling those two does not change `S.tm.tared` / `S.tm.eff`; tare count boxes read `0/5` after Tare and `4/9` after four more (planned 9, tare 5), returning to a plain number with Tare off; legendary names are gold and the per-legendary total bonus reads `(+50%)` in smaller neutral grey; the completion progress bar tracks `7/12` as 58.33%; the legendaries PNG exported at 1500 × 2763 with the runes card (shard icon + total, no buttons or info popup), gold separator, dimmed unowned icons and a 20 px bottom margin; Experiments export still downloads as `NM-TTP-EXP-<state>.png`; `loadState` accepts the `NM-TTP-LEG-` and `NM-TTP-EXP-` filename prefixes as well as `NM-TimeTravel-`; no console errors. No Firefox / Safari / iOS / Android hardware retest or in-game verification in this session.
- v2.1.4 Chromium checks on 2026-12-11: **Seasoning Experiment II** `id:101` generated effects exactly `x1 » x10`, `x10 » x20`, `x20 » x30`, `x30 » x40`, `x40 » x50`, `x50 » x60`, `x60 » x70`, `x70 » x80`, `x80 » x100`; rendered Lv1–Lv9 output checked; comparison against v2.1.3 found only `id:101` changed; **Seasoning Experiment** `id:1`, other experiment costs/effects, Group 5, Floating Prism, security, saved-data, and rendering code unchanged; format-v8 + format-v9 share-link checks; no console errors; application + service-worker syntax; manifest JSON; source scans. No Firefox / Safari / iOS / Android hardware retest or in-game verification in this session.
- 69 of 69 comparable random setups matched UncleMumble's spreadsheet Time Shard total exactly, and 48 of 48 matched its base rune totals, measured by an automated browser test against a LibreOffice recalculation of the sheet, on 2026-11-25, n=74 setups (5 level-40 setups excluded because of the sheet's lookup error). The test allowed for the Soul Stalker inconsistency in the spreadsheet. I also checked the shard amounts in the app against my own max level 50 and max level 60 runs. Those earlier checks predate v1.83 content in this v2.1.0 build.
- v2.1.0 Playwright Chromium checks on 2026-12-09: rendering, v1.83 feat caps, Group 5 math, prism-cycle rune helpers, station icons/costs, old format-v8 + current format-v9 share-link compatibility, PNG export/re-import, malformed/oversize rejection, prototype-pollution + payload rejection, CSP, no external requests, offline reload, cache bump. Nothing was tested in-game.
- v2.1.3 Chromium checks on 2026-12-11: extracted application + service-worker syntax, manifest JSON, source/security scans; Base↔Effective per-card equality for G4 `cursed` / `colossus` / `infernal`, G5 `singularity` / `binary` / `tercet`, and `meteor` / `2dprinter` / `floatingprism`; per-id `runesNeeded` equality with no entered stock; `stnEff` equality; all three Floating Prism phases; six `.rv`, three `.cost-col`, two `.cost-divider`; required `Ice, Moon | Poison, Death | Blood, Cosmic` order; no console errors. No Firefox / Safari / iOS / Android hardware retest or in-game verification in this session.
- No usage numbers collected yet.

## Version history
Latest: **v2.1.8** (2026-12-22). Full detail in [CHANGELOG.md](CHANGELOG.md) and [Releases](../../releases).
| Version | Date | What changed for the user |
|---|---|---|
| v1.0.0 | 2026-11-21 | First public site: installable, works offline |
| v1.2.0 | 2026-11-21 | The link carries the whole setup |
| v1.3.0 | 2026-11-21 | Desktop two-column layout |
| v1.6.0 | 2026-11-23 | Level 100+ options, rune stock, legendary limits |
| v1.9.0 | 2026-11-25 | Free-station rune costs follow the game |
| v2.0.0 | 2026-11-27 | Legendary tile limit counter and current shards in the Spender |
| v2.1.0 | 2026-12-09 | Security hardening; game v1.83 Singularity/Binary/Tercet, Floating Prism pricing, feat tiers; format-v8 links preserved |
| v2.1.1 | 2026-12-10 | Group ordering and colour; completion title; Floating Prism / Tercet cost layouts; Floating Prism in-card controls; i-popup station view; Information heading |
| v2.1.2 | 2026-12-11 | G1–G4 completion count; restored station grid; last-row Floating Prism width; three-cycle costs; Information G5 layout and arrows; alignment |
| v2.1.3 | 2026-12-11 | Effective costs no longer discounts Group 5 construction; Meteor / 2D Printer / Floating Prism match base costs |
| v2.1.4 | 2026-12-11 | Seasoning Experiment II post-100 per-level Food multipliers corrected through Lv9 `x80 » x100` |
| v2.1.5 | 2026-12-13 | Legendaries PNG export from the app's own card; one-button export mode switch; Tare count boxes read pending/planned; gold legendary names with `(+%)` totals; completion progress bar; `NM-TTP-*` filenames |
| v2.1.6 | 2026-12-14 | Tare note and the legendaries PNG note now say Pending/Total |
| v2.1.7 | 2026-12-22 | Save and Export popup with Setup-1/2/3 and Previous Export save slots, one-level undo for loads, `Experiments / Legendaries` mode label, compact community links in the Information popup |
| v2.1.8 | 2026-12-22 | Legendary tiles show the Time Shards the next copy will give, above the −/+ controls |

Earlier versions are archived builds restored from local backups; the source at each tag is the repository snapshot at upload, not the original code for that version. The v0.x entries in the changelog describe builds that no longer exist as files.

## Feedback
Many of the changes after v1.0.0 came from feedback by at least six community members on Discord and Reddit (names withheld; counted by me). To report a problem or an idea, open an [issue](../../issues). Useful to include: the link or PNG of your setup, what you expected, and your phone or browser.

## How this was built
I own the problem, scope, trade-offs and testing: I specified the features, directed the work, checked it against the game, the wiki and community tools, and tested it on my phone. Claude (Anthropic) wrote much of the implementation, including the automated checks. I designed, directed, tested and shipped it.

<details>
<summary>Run locally and files</summary>

It is a single static page with no build step.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly also works, but offline support only activates over http(s).

| File | Purpose |
|---|---|
| `index.html` | The whole app (code, data, fonts and images in one file) |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Home-screen install support |
| `sw.js` | Offline support |
| `og-image.png` | Link preview image |
| `docs/screenshots/` | Images used in this README |
| `CHANGELOG.md` | Version history, security changes, compatibility and known scope |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |
| `LICENSE`, `THIRD_PARTY_NOTICES.md` | Licences and credits |

</details>

## Credits
- Game data and art: the [NecroMerger Wiki](https://necromerger.wiki.gg/) and the game itself.
- [Drallieiv Helper](https://drallieiv.github.io/NecroMerger-Inventor/): initial inspiration, link format compatibility, and a reference for experiment data.
- [UncleMumble's Time Shard calculator spreadsheet](https://docs.google.com/spreadsheets/d/1Ug5sJjNoo6mfVeCaRA4wmGCiYNOfYy8OiheXtA-aV3E/edit?usp=sharing): reference for the Time Machine formulas and rune costs.
- Fonts: Pixelify Sans and Jersey 10 (SIL Open Font License 1.1).

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for details.

## Licence
MIT. See [LICENSE](LICENSE). Copyright (c) 2026 dvynsh3.
