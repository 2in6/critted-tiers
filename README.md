# Critted Tiers

A Minecraft PvP tier list. Static, no build step, no dependencies.

**Mockup #7** - an MCTiers-style layout, fully neutral grey chrome, Poppins throughout.
Sample data, placeholder Discord link. See [RULES.md](RULES.md) for every decision made so far
and the open questions.

### The logo

`minecraft_title.png` in the project root, rendered at 36px tall with `image-rendering: pixelated`
so the pixel edges stay crisp. To swap it, replace the file or point `.logo__img` at a new path.

---

## Run it locally

`fetch()` is blocked on `file://`, so double-clicking `index.html` won't work - it has to be served
over HTTP.

```
node serve.js
```

Then open **http://localhost:5173**. Pass a port to change it: `node serve.js 8080`.

VS Code's *Live Server* extension works too, as does `python -m http.server 5173` if you install Python.

`serve.js` is a dev convenience only - the site itself is pure static files and needs no server runtime.

---

## Files

```
index.html            page structure
minecraft_title.png   the logo
assets/css/style.css  all styling
assets/js/app.js      rendering, scoring, search, profile modal
data/config.json      kits, tier ladder, point values, titles, regions, nav
data/players.json     the players
serve.js              dev-only static server
RULES.md              decision log - read before changing anything
```

---

## Editing the rankings

Everything lives in `data/players.json`. One object per player:

```json
{
  "name": "Zephrix",
  "region": "NA",
  "tiers": {
    "sword": "HT1",
    "axe": "HT1",
    "uhc": "HT1",
    "shieldless": "HT1",
    "smp": "LT1"
  }
}
```

- `name` - exact Minecraft username (drives the skin lookup).
- `region` - `NA` or `EU`.
- `tiers` - a key per kit. Value is a tier string or `null` for unranked.

Valid tiers, best to worst:

```
HT1  LT1  HT2  LT2  HT3  LT3  HT4  LT4  HT5  LT5
 10   9    8    7    6    5    4    3    2    1
```

**Points, titles and rank order are all computed at runtime.** You never write a point total or a
rank into the file - change a tier and everything downstream updates.

Points are internal only: they sort the board and pick a player's title, and are never shown
anywhere in the UI.

### Titles

| Title | Points | Colour |
|-------|--------|--------|
| Legend | 40+ | golden |
| Master | 30-39 | yellow |
| Ace | 20-29 | dull purple |
| Novice | 10-19 | brown |
| Casual | 1-9 | grey |
| *(none)* | 0 | - |

Thresholds are scaled to five kits (max 5 × 10 = 50). **If you add or remove a kit, restretch
them** in `config.json` - otherwise everyone drifts into the top or bottom band.

### Changing the scoring or the look

`data/config.json` holds everything structural:

- `tiers.points` - what each tier is worth. Edit a number, the whole site rescores.
- `tiers.colors` - the colour of each of the ten tier labels. These mirror the title ladder:
  T1 gold, T2 yellow, T3 purple, T4 brown, T5 grey, with HT the brighter half of each pair.
- `kits` - add, rename or reorder kits. Each has an `icon` (a key in the `P` map in `app.js`) and a
  `color`. Add the kit's key to every player and the tab and cell appear on their own.
- `titles` - the point threshold and colour for each rank title.
- `maxRows` - how many players the board lists at once. Currently 50.
- `render` - the vzge.me URL templates for row and profile skins.
- `nav` - the links in the top bar. `external: true` opens in a new tab, `top: true` scrolls home.

No code changes needed for any of that.

### House style

**No em dashes or en dashes anywhere** - in the UI, in code comments, or in these docs. Plain
hyphens only. Unranked tiers show `-`.

---

## Not affiliated with Mojang or Microsoft.
