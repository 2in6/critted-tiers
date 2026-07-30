# Critted Tiers - Rules & Decision Log

A living record of every decision made about this project, why it was made, and when.
**Append, don't rewrite.** If a rule changes, strike the old one and add a new entry so the
reasoning stays visible.

---

## R-000 · How this file works

- Every rule gets an ID (`R-###`), a date, and a one-line rationale.
- Rules marked **LOCKED** were chosen by the project owner directly - don't change them without asking.
- Rules marked **DEFAULT** were chosen by Claude in the absence of direction - safe to overrule any time.
- `~~Struck through~~` rules are superseded; the replacement names the ID it replaces.

---

## Session 1 - 2026-07-30 · Mockup #1

### Identity

| ID | Rule | Status |
|----|------|--------|
| R-001 | Project name is **Critted**, long form **Critted Tiers**. | LOCKED |
| R-002 | Accent palette is **black + cyan blue**. Near-black canvas (`#04070b`), cyan accent (`#22d3ee`). | LOCKED |
| R-003 | ~~Wordmark renders as `CRIT` in white + `TED` in a cyan gradient, letter-spaced, uppercase.~~ Superseded by R-050. | STRUCK |
| R-004 | ~~Display font **Chakra Petch** (angular, techy), body font **Inter**.~~ Superseded by R-051. | STRUCK |
| R-005 | Product category: a Minecraft PvP tier list in the lineage of MCTiers / PvPTiers. | LOCKED |

### Scope

| ID | Rule | Status |
|----|------|--------|
| R-010 | Five ranked kits: **Sword, Axe, UHC, Shieldless UHC, SMP**. Plus an **Overall** aggregate tab. | LOCKED |
| R-011 | Kit ids are stable lowercase slugs: `sword`, `axe`, `uhc`, `shieldless`, `smp`. Display names live in config; ids never change once data exists. | DEFAULT |
| R-012 | Adding a kit = one object in `data/config.json` + a tier key per player. No code change. | DEFAULT |

### Data

| ID | Rule | Status |
|----|------|--------|
| R-020 | Tier data lives in **JSON files committed to the repo**. No database, no backend, no auth. | LOCKED |
| R-021 | `data/config.json` holds structure (kits, tier ladder, point values, titles, regions). `data/players.json` holds only players. Structure and content stay separate. | DEFAULT |
| R-022 | Ten-step ladder: `HT1 LT1 HT2 LT2 HT3 LT3 HT4 LT4 HT5 LT5`. `HT` = high half, `LT` = low half. | DEFAULT |
| R-023 | Point values: HT1 60 · LT1 44 · HT2 28 · LT2 20 · HT3 12 · LT3 8 · HT4 4 · LT4 3 · HT5 2 · LT5 1. Steep curve so a single HT1 outweighs a pile of tier-4s. Max possible = 300. | DEFAULT |
| R-024 | A player's Overall points = sum across all five kits. Unranked kit = `null` = 0 points. | DEFAULT |
| R-025 | Titles by total points: Grandmaster 250+ · Master 180+ · Ace 120+ · Specialist 70+ · Cadet 35+ · Novice 15+ · Rookie 1+ · Unranked 0. | DEFAULT |
| R-026 | Regions: `NA EU AS SA OCE`. ~~Each has a fixed colour used everywhere it appears.~~ Colours dropped by R-053; the `color` field stays in config, unused, pending Q-13. | AMENDED |
| R-027 | Retired players stay on the board but are hidden behind a toggle and rendered dimmed. History isn't deleted. | DEFAULT |
| R-028 | **Sample data uses invented usernames only.** Never ship fabricated rankings attached to a real player's name - that's putting words in a real person's mouth. Real names go in only when the placement is real. | LOCKED |

### Design

| ID | Rule | Status |
|----|------|--------|
| R-030 | ~~Direction is a **bold redesign**: glassmorphism, glow edges, animated hero, podium cards for the top 3.~~ Superseded by R-052. | STRUCK |
| R-031 | ~~Cyan = brand and interaction. Tier hues (T1 cyan · T2 violet · T3 green · T4 amber · T5 slate) make a tier legible at a glance.~~ Superseded by R-053. | STRUCK |
| R-032 | ~~Within a tier, hue is constant - HT vs LT differs by fill weight, not colour.~~ Superseded by R-054. | STRUCK |
| R-033 | Every icon is inline SVG. No icon font, no CDN, no external request beyond fonts and player heads. | DEFAULT |
| R-034 | Rows are the dense workhorse; the podium is the only place we spend vertical space. A 200-player board must still scan fast. | DEFAULT |
| R-035 | `prefers-reduced-motion` disables all animation. Non-negotiable. | DEFAULT |
| R-036 | Mobile ≤900px: the table collapses to stacked cards, tier badges wrap to their own row. The board is never horizontally scrollable. | DEFAULT |

### Engineering

| ID | Rule | Status |
|----|------|--------|
| R-040 | Stack is **plain HTML + CSS + JS**, no build step, no npm, no framework. Revisit only if it starts hurting. | LOCKED |
| R-041 | Escape hatch: if vanilla stops scaling, migrate to **Next.js**. The data layer (`data/*.json`) is designed to survive that move untouched. | LOCKED |
| R-042 | Scoring, sorting and titles are **derived at runtime** from config - never hardcoded and never stored per player. Change a point value in one place, the whole site updates. | DEFAULT |
| R-043 | All user-supplied strings pass through `esc()` before hitting `innerHTML`. | DEFAULT |
| R-044 | Player heads come from `minotar.net`, with a deterministic generated SVG fallback so unknown/renamed accounts never show a broken image. | DEFAULT |
| R-045 | Site must be servable as pure static files - this is what keeps hosting free later. Nothing may require a server runtime. | LOCKED |
| R-046 | `fetch()` is blocked on `file://`, so the site must be served over HTTP even locally. A clear in-page message explains this instead of failing silently. | DEFAULT |

### Deliberately deferred

| ID | Item | Note |
|----|------|------|
| D-01 | Hosting & custom domain | Owner asked for this **last**, after the site is right. |
| D-02 | Admin panel / login | Out of scope while data is JSON-in-repo (R-020). |
| D-03 | Public API | Nav link exists and shows "coming soon". |
| D-04 | Per-player permalink pages | Currently a modal. Needs routing - natural trigger for R-041. |
| D-05 | Tier history / change log per player | Data shape has room for it; no UI yet. |
| D-06 | Real server IP + Discord invite | `play.critted.gg` and the Discord button are placeholders. |

---

## Session 2 - 2026-07-30 · Mockup #2 · De-AI pass

Owner's note: *"Remove the AI/futuristic design, switch to Poppins or Inter, remove the opening
screen/landing page - it's just so AI'ish."* Everything below follows from that.

### The de-AI rules

| ID | Rule | Status |
|----|------|--------|
| R-050 | Wordmark is plain text: **Critted** in white + **TIERS** small, uppercase, cyan. No gradient fill, no logo mark, no glow. | DEFAULT |
| R-051 | **Inter only**, weights 400/500/600/700. One typeface for the whole site. No display face. | LOCKED |
| R-052 | **No landing page.** The page opens on the ranking table - nav, kit tabs, filters, rows. No hero, no headline, no stat counters, no call-to-action. The leaderboard *is* the product. | LOCKED |
| R-053 | **Cyan is the only colour on the page**, and it marks state only: active tab, active filter chip, focus ring, the `TIERS` wordmark. Everything else is neutral grey. Region colours are gone. | LOCKED |
| R-054 | **No podium.** Every player is the same row from #1 to #200. Rank order does the emphasis, not styling. | LOCKED |
| R-055 | Banned outright: gradient text, glassmorphism / `backdrop-filter`, glow shadows, decorative background grids or scanlines, ambient blur blobs, count-up number animations, entrance animations on rows. These are the "AI-generated" tells. | LOCKED |
| R-056 | Motion budget: colour/background transitions under 150ms on hover and focus. Nothing moves, scales, or lifts. | DEFAULT |
| R-057 | Icons only where they do a job - magnifier in search, × on the modal. Kit icons removed; the column header names the kit. | DEFAULT |
| R-058 | Borders and one surface step do the separating, not shadows. `--line` for structure, `--surface` for raised areas. No `box-shadow` anywhere. | DEFAULT |

### Board structure

| ID | Rule | Status |
|----|------|--------|
| R-060 | Each kit gets **its own headed column** (`SWORD AXE UHC SHLD SMP`), so a badge never has to identify itself on desktop. Column count is driven by `--kits`, set from config length. | DEFAULT |
| R-061 | Tier badges use **one monotonic lightness ramp across all ten steps** - HT1 is the brightest fill, LT5 the darkest. Brighter always means better. | DEFAULT |
| R-062 | R-061 replaced a filled-HT / outlined-LT scheme that was actively misleading: a filled `HT4` visually outshouted an outlined `LT1`, so the board looked strongest at the bottom. Visual weight must track rank monotonically. | DEFAULT |
| R-063 | No hue in the tier ladder at all, so it survives every kind of colour blindness and greyscale printing. | DEFAULT |
| R-064 | `.row__tiers` is `display: contents` on desktop so each badge is a direct grid item under its column header, and a real flex row on mobile. The wrapper exists solely to switch between those two. | DEFAULT |
| R-065 | Mobile ≤860px: badges carry their kit's short code (`SWORD HT1`) because the column headers are gone. Unranked badges are hidden rather than shown empty. | DEFAULT |
| R-066 | Row height is fixed at 52px on desktop. Density is a feature - a 200-row board must stay scannable without scrolling sideways. | DEFAULT |

### Carried over unchanged

R-001, R-002, R-005 (identity) · R-010 - R-012 (kits) · R-020 - R-025, R-027, R-028 (data) ·
R-034 - R-036 (density, reduced-motion, mobile) · R-040 - R-046 (engineering).

---

## Session 3 - 2026-07-30 · Mockup #3 · Restart as a 1:1 MCTiers layout

Owner's note: *"Make the page title be Critted Tiers without the extra jumble. And it's still very
garbage, let's restart, 1:1 mctiers."*

Mockup #2 was rebuilt from scratch. The de-AI rules stay in force where they don't conflict; where
they do, **the 1:1 instruction wins** - see R-070.

| ID | Rule | Status |
|----|------|--------|
| R-070 | Layout is a **1:1 reproduction of the MCTiers structure**. Where this conflicts with an earlier rule, this one wins. Specifically it overrides R-052 (no landing page - still true, the board is the page), R-053 (cyan-only - tier and kit colour are back), and R-054's spirit (rank 1-3 are visually distinguished again, via the plate colour). | LOCKED |
| R-071 | **Page title is exactly `Critted Tiers`.** No tagline, no em-dash suffix, no "Minecraft PvP Rankings". JS must never overwrite `document.title`. | LOCKED |
| R-072 | Structure, top to bottom: floating rounded nav card → kit tab strip → one large panel holding the whole ranking table. Nothing else on the page. | LOCKED |
| R-073 | Nav card holds: wordmark left, icon+label links centred (Home, Rankings, Discords ⌄, API Docs), search with `/` hint right. | DEFAULT |
| R-074 | Kit tabs are icon-over-label cards with rounded top corners, sitting directly on the panel. Active tab shares the panel's background and gets a solid bar along its bottom edge. | DEFAULT |
| R-075 | **Row anatomy**: slanted rank plate (number + player bust) → name + title + points → region badge → tier cells. The plate is flush to the row's left edge and clipped by the row's radius. | LOCKED |
| R-076 | Rank plate colour: 1st gold, 2nd silver, 3rd bronze, 4th+ flat dark. Gradient runs at 102° across the plate. | DEFAULT |
| R-077 | A **tier cell** is the kit's icon above the tier label - the kit is identified by its own icon, so no column headers are needed per kit. | DEFAULT |
| R-078 | Kit icons are coloured per kit (Sword blue, Axe light blue, UHC red, Shieldless purple, SMP green). Tier labels are coloured per tier from `tiers.colors` in config. | DEFAULT |
| R-079 | Tier palette: T1 white/gold · T2 purple · T3 orange · T4 blue · T5 grey, HT the bright variant and LT the dark one. All ten values live in `data/config.json` - never hardcoded in CSS or JS. | DEFAULT |
| R-080 | Player name renders in periwinkle `#a5b4fc`; title in amber `#e5a93c` with a medal glyph, followed by `(N points)` in grey. | DEFAULT |
| R-081 | Wordmark is flat two-tone - `CRIT` white + `TED` cyan. No gradient fill and no glow, keeping R-055's ban even though the reference logo has both. | DEFAULT |
| R-082 | The tiers column is an explicit width derived from kit count (`--kits × --tier-w + gaps`), not `auto`, so the `REGION` / `TIERS` headers sit over the columns they label. | DEFAULT |
| R-083 | The bust must stay clear of the plate's slanted edge at every breakpoint. The slant lands at 86% of the plate width on desktop, 88% on mobile. | DEFAULT |
| R-084 | Long-form content (tier ladder, titles, testing rules) lives in the **Information modal**, not on the page - matching the reference. | DEFAULT |
| R-085 | ~~R-027's retired toggle~~ is gone. Retired players always show, dimmed, with a `RETIRED` tag. The reference has no such control. Reinstate if the list gets noisy. | AMENDED |
| R-086 | Mobile ≤900px: region badge is dropped, the plate shrinks to 108px, and tier cells wrap to their own row under the name. | DEFAULT |

### Still in force from earlier sessions

R-001, R-002, R-005 (identity) · R-010 - R-012 (kits) · R-020 - R-025, R-028 (data) ·
R-040 - R-046 (engineering) · R-051 (Inter only) · R-055 (no gradient text, glassmorphism, glow,
background grids, scanlines, count-up numbers, entrance animations) · R-056 (motion budget).

---

## Session 4 - 2026-07-30 · Mockup #4 · Grey pass, animation, trims

| ID | Rule | Status |
|----|------|--------|
| R-090 | **Chrome is fully neutral grey.** Every background, border and text colour is zero-saturation (`#0d0d0d` → `#ededed`). No blue tint anywhere. Replaces the blue-black palette of R-070's first pass. | LOCKED |
| R-091 | Colour survives **only where it carries signal**: kit icons, tier labels, region badges, the top-three rank plates, and the amber title text. Never on a surface, border or piece of chrome. | LOCKED |
| R-092 | Player names render **near-white** (`--text`), not a hue. Supersedes R-080's periwinkle. | LOCKED |
| R-093 | **No retired functionality.** No flag in the data, no toggle, no dimming, no tag. Supersedes R-027 and R-085 - those are now fully dead, not just amended. | LOCKED |
| R-094 | **No region selector.** The region badge still shows on each row; there is no filter control. | LOCKED |
| R-095 | **Exactly two regions: `NA` and `EU`.** `AS`, `SA` and `OCE` are removed from config and from every player. Supersedes R-026. | LOCKED |
| R-096 | Content is centred at **1440px** with a real margin on both sides. Breathing space around the app matters as much as inside it. | LOCKED |
| R-097 | The wordmark is gone. `.logo__slot` is a **140×36 placeholder box** reserved for a logo image. Replace the span with an `<img>` when the mark exists - nothing else needs to change. | LOCKED |
| R-098 | **Custom scrollbar**: 13px wide, transparent track, rounded grey thumb inset with a 4px `--bg` border via `background-clip: padding-box`. `scrollbar-width`/`scrollbar-color` cover Firefox. | DEFAULT |
| R-099 | Cyan no longer appears anywhere in the UI. It survives, if at all, inside the future logo. R-002's "black & cyan" now means the brand mark, not the interface. | AMENDED |

### Animation (all four kinds are in)

| ID | Rule | Status |
|----|------|--------|
| R-100 | **Entrance**: nav, tab strip and panel fade in on load. Rows cascade in with a 26ms stagger capped at 460ms. | DEFAULT |
| R-101 | The stagger runs on first paint and on kit switches only - **never while typing in search**, or the board strobes on every keystroke. `renderRows(stagger)` controls it. | DEFAULT |
| R-102 | **Hover**: the row lifts 2px and brightens; inside it the bust, rank number, name and region badge each move a little. One hover, several small responses. | DEFAULT |
| R-103 | **Tab switch**: the underline slides between tabs (transform + width) while the board cross-fades out and back over 160ms. | DEFAULT |
| R-104 | The tab indicator is a **sibling of the tab list**, not a child - `renderTabs()` replaces the list's `innerHTML` and would otherwise destroy it. It re-places on resize and after `document.fonts.ready`, since font loading changes tab widths. | DEFAULT |
| R-105 | **Micro-interactions**: buttons scale to .97 on press, the modal close button rotates 90°, modals scale-and-fade in, modal kit rows cascade, and the copy-IP control flashes green on success. | DEFAULT |
| R-106 | R-055's bans still hold - the animation added here is motion and opacity only. No gradient text, no glassmorphism, no glow, no background grids. `prefers-reduced-motion` kills all of it. | LOCKED |

---

## Session 5 - 2026-07-30 · Mockup #5 · 3D renders, trimmed chrome, real profiles

| ID | Rule | Status |
|----|------|--------|
| R-110 | **Icons are lucide only** (lucide.dev), paths unmodified. No brand marks, no second icon set, nothing hand-drawn. The Discord nav item uses lucide `gamepad-2`, matching the reference - there is no Discord glyph in lucide and one will not be added. | LOCKED |
| R-111 | **Nav is: logo slot · Rankings · Discord · search.** No Home (the board is the only page), no API Docs, no caret on Discord. `Rankings` is permanently the active item. | LOCKED |
| R-112 | **No Information button, no server-IP block, no Discord icon button.** The whole `.panel__bar` is gone, and with it the Information modal - the tier ladder and testing notes are no longer surfaced anywhere. | LOCKED |
| R-113 | Player art is **vzge.me 3D renders**, never flat pixel avatars. Settings: `no_shadow`; cape, helmet and overlay on; flip, back and autocrop off. | LOCKED |
| R-114 | Render URLs live in `config.render` as templates with `{name}` and `{size}`. Rows use `full` (160×260), profiles use `bust` (256×256, square, so it fills a circle). Changing the renderer is a config edit. | DEFAULT |
| R-115 | **vzge returns 404 for unresolvable usernames.** Images step down: real skin → the default-skin UUID rendered at the same size → a generated letter tile. Handled by one delegated capture-phase `error` listener, not inline `onerror`. | DEFAULT |
| R-116 | In rows the render **breaks out above the plate**. `.rank` clips to the row's rounded corner while `.rank__plate` carries the slant, so the render can sit outside the clip. | DEFAULT |
| R-117 | **The row gap must equal the render's overflow** (118 - 92 = 26px, gap 28px). Otherwise each render lands on the row above and the board becomes a totem pole of stacked bodies. Change one, change the other - at every breakpoint. | LOCKED |
| R-118 | On mobile the row is taller than the plate, so the render anchors to the plate's **top** edge, not the row's bottom. | DEFAULT |
| R-119 | **Nothing moves on the rank number.** Hover animates the row, render, name and region badge - never the number. | LOCKED |
| R-120 | **Profile follows MCTiers**: ringed circular bust (ring coloured by top-three rank) → name → amber title pill → region full name → `POSITION` block (slanted plate + trophy + board name + points) → `TIERS` block. No per-kit points breakdown, no NameMC link. | LOCKED |
| R-121 | The `POSITION` block reports the **currently selected board**, not always Overall - open a profile from the Sword tab and it reads `SWORD` with that tab's rank. | DEFAULT |
| R-122 | **Text selection and right-click are disabled**, except inside real text inputs so paste still works in search. Image dragging is off site-wide. | LOCKED |
| R-123 | Content width is **1180px** with 36px minimum side padding - sized for a 125%-scaled display, where the usable viewport is ~1536px. | LOCKED |

---

## Session 6 - 2026-07-30 · Mockup #6 · Poppins, hidden points, new titles

| ID | Rule | Status |
|----|------|--------|
| R-130 | **Poppins everywhere**, weights 400-800. Supersedes R-051 (Inter). One typeface, including the search box. | LOCKED |
| R-131 | Icons are lucide **with one exception: the Discord mark**, which is the real brand glyph. Lucide carries no brand icons and the gamepad stand-in was wrong. It is filled rather than stroked, so `icon()` renders it through a separate branch. Amends R-110. | LOCKED |
| R-132 | Kit icons: Sword (`sword`, mirrored), Axe (`axe`), UHC (`shield`), Shieldless UHC (`shield-ban`), SMP (`zap`). | LOCKED |
| R-133 | Lucide's `sword` points up-**left**. The mirror is applied inside the SVG viewBox via a `<g transform>`, not CSS - a CSS transform would be overwritten by the tab and cell hover animations. `flipX: true` on the kit in config drives it. | DEFAULT |
| R-134 | **Points are never displayed.** They order the board and pick the title; that is all. No "(N points)" in rows, in the profile, or anywhere else. | LOCKED |
| R-135 | Tier values are a flat 10→1 ladder: HT1 10, LT1 9, HT2 8, LT2 7, HT3 6, LT3 5, HT4 4, LT4 3, HT5 2, LT5 1. | LOCKED |
| R-136 | **Titles**: Legend 40+ (golden `#e5a93c`) · Master 30-39 (yellow `#ecd257`) · Ace 20-29 (dull purple `#9575b8`) · Novice 10-19 (brown `#a5703f`) · Casual 1-9 (grey `#9a9a9a`) · 0 points earns **no title** and the line is simply absent. Supersedes the Combat-* ladder entirely. | LOCKED |
| R-137 | The owner's original thresholds (0-3 / 4-7 / 8-10 / 11-13 / 13+) were written against a ~13-point ceiling, but five kits at HT1 give 50 - they made 23 of 24 players Legend. R-136's numbers are those bands stretched to the real range. **If the kit count changes, these thresholds must be restretched.** | LOCKED |
| R-138 | Title colour flows from `titles[].color` into `--tt`, colouring the medal glyph and the label in rows and the pill in the profile. Nothing else is amber any more. | DEFAULT |
| R-139 | **Search never filters.** Typing does nothing; Enter opens the matching player's profile (exact → starts-with → contains) or toasts if there's no match. The `/` hint chip is gone; the `/` focus shortcut still works. | LOCKED |
| R-140 | **No column header row.** No `#`, `PLAYER`, `REGION`, `TIERS` labels - the rows are self-evident. | LOCKED |
| R-141 | Nav links are all styled identically. `Rankings` gets no active treatment, no bold, no underline - it reads exactly like `Discord`. | LOCKED |
| R-142 | Rows render a **bust, fully inside the plate** - no breakout, so heads are never clipped. Row gap returns to 10px. Supersedes R-116 and R-117; the gap no longer has to match any overflow. | LOCKED |
| R-143 | The modal close button does not rotate on hover. | LOCKED |
| R-144 | The tier ladder and testing rules stay **removed**. Closes Q-24. | LOCKED |

---

## Session 7 - 2026-07-31 - Mockup #7 - Logo, tier palette, dash purge

| ID | Rule | Status |
|----|------|--------|
| R-150 | The logo is **`minecraft_title.png`** in the project root, 1024x207 pixel wordmark, rendered 36px tall with `image-rendering: pixelated`. Supersedes R-097's placeholder slot. | LOCKED |
| R-151 | **Tier colour mirrors the title ladder.** T1 gold, T2 yellow, T3 purple, T4 brown, T5 grey, with HT the brighter half of each pair. A row's tier hues and its title now read as one system. | LOCKED |
| R-152 | HT1 and LT1 are both gold. The owner asked for "gold and gold", so HT1 is a brighter gold (`#f3c34e`) and LT1 the deeper one (`#d99a2b`) - matching the light/dull split used on every other tier rather than making them identical. | DEFAULT |
| R-153 | **Rankings is the home page.** Its nav link scrolls to the top; it never toasts "coming soon". | LOCKED |
| R-154 | **Discord opens `discord.com` in a new tab** (`target="_blank" rel="noopener noreferrer"`). Placeholder URL until the real invite exists. | LOCKED |
| R-155 | The board lists at most **`config.maxRows` players (50)**. Ranks are assigned across the whole field before the cap, so row 50 is genuinely 50th. | LOCKED |
| R-156 | A profile looks its rank up in the **full** ranked list, not the capped one, so opening a player beyond row 50 still shows a real position. | DEFAULT |
| R-157 | Two-digit and three-digit ranks must never run under the bust. Plate widened to 196px, number dropped to 29px, bust centre pushed to 124px. Re-check this at every breakpoint when the plate is resized. | LOCKED |
| R-158 | **No em dashes or en dashes anywhere** - UI text, code comments, config, or these docs. Plain hyphens only. Unranked tier cells show `-`. | LOCKED |

### Deliberately deferred

| ID | Item | Note |
|----|------|------|
| D-07 | Auto-register a searched player | Searching a name that is not on the board toasts "not ranked yet". Registering unknown players on demand needs a backend, so it waits until the data stops being static (R-020). |

---

## Open questions for the owner

Answered so far: font (Poppins), data (JSON in repo), kits (5), stack (vanilla),
layout (1:1 MCTiers), title (`Critted Tiers`), grey (chrome only), name colour (white),
animation (all four), regions (NA + EU), width (1180px), row render (bust, contained),
profile art (circular crop), profile contents (region + position), points (hidden),
titles (5, scaled), info page (dropped).

| ID | Question |
|----|----------|
| Q-01 | **Rank tiebreaks** - two players on identical points sort alphabetically today. Should the higher Sword tier win instead? |
| Q-02 | **Kit weighting** - all five kits currently count equally toward Overall. Should Sword outweigh SMP? |
| Q-03 | ~~Per-region boards~~ - the region filter is gone entirely (R-094). Closed. |
| Q-04 | **Tier depth** - is five tiers enough, or should the ladder run to T6/T7 as the pool grows? |
| Q-05 | **Shieldless UHC** - a full peer kit today. Should it be a variant nested under UHC instead? |
| Q-06 | **UUIDs** - track Minecraft UUIDs alongside names? Names change, UUIDs don't. Cheap now, painful at 200 players. |
| Q-07 | ~~Skins~~ - now vzge.me 3D renders (R-113). Closed. |
| Q-23 | **Sample names** - 4 of the 24 (`Ghostpane`, `Mirevault`, `Nether_Ash`, `Vexlite`) aren't real accounts, so vzge 404s and they fall back to a default skin. Want me to swap in names that resolve, or leave it since real data replaces this anyway? |
| Q-24 | **The tier ladder and testing rules have no home now** that the Information button is gone. Put them on a separate page, back in a modal, or drop them entirely? |
| Q-25 | **Row density** - the breakout renders need a 28px gap, so the board is noticeably taller than before. Fine, or should renders be smaller to tighten it up? |
| Q-08 | **Density** - show all players, or paginate past ~50? |
| Q-09 | ~~Titles~~ - replaced by Legend/Master/Ace/Novice/Casual (R-136). Closed. |
| Q-26 | **Title thresholds** - R-136 stretched your bands to the 50-point ceiling. If you meant something else by "13+", give me the real numbers. |
| Q-27 | **Master vs Legend colour** - yellow `#ecd257` and golden `#e5a93c` sit close together at small sizes. Push them further apart? |
| Q-28 | **UHC = shield, Shieldless UHC = shield-ban** reads slightly backwards (shieldless has the shield with a line through it, which is right, but UHC owning the plain shield is arbitrary). Keep, or give UHC a different icon? |
| Q-10 | **Tier grouping** - MCTiers groups a kit page by tier with headers ("HT1", then "LT1"…). Want that on kit tabs, or keep the flat numbered list? |
| Q-11 | **Unranked** - an unranked kit shows a dimmed icon and `-`. Should the cell be blank instead? |
| Q-16 | **Tier colours** - I picked T1 white/gold, T2 purple, T3 orange, T4 blue, T5 grey to match the reference. If MCTiers uses different hues, give me the exact values and I'll drop them into `config.json`. |
| Q-17 | **Kit count** - the reference has ten tabs; we have six. Want more kits (Vanilla, Pot, NethOP, Crystal, Mace), or stay at five? |
| Q-18 | **Wordmark** - flat `CRIT` + cyan `TED` today. The reference logo is a glowing gradient in a pixel font. Want that treatment, or keep it flat? |
| Q-19 | ~~Retired toggle~~ - removed entirely under R-093. Closed. |
| Q-20 | **Logo** - what are the dimensions of the mark? The slot is 140×36; I'll resize once I see it. |
| Q-21 | **Region badge colour** - NA red / EU green survived the grey pass as signal. Want them grey too? |
| Q-22 | **Rank plates** - gold / silver / bronze are the only large blocks of colour left on the page. Keep, or grey those as well? |
| Q-12 | **Player pages** - the modal could become a real URL (`/player/Zephrix`) that's linkable and shareable. Worth it? Triggers the Next.js question (R-041). |
| Q-13 | **Region colour** - dropped under R-053. Bring back a small colour cue for scanning, or stay fully neutral? |
| Q-14 | **Light mode** - dark only, or should the site follow the OS theme? |
| Q-15 | **Placement dates** - R-028 says a placement is "a result, a tier, a date", but no date is stored. Add `tested` per kit and show "last tested" on the player card? |
