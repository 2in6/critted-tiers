/* ══════════════════════════════════════════════════════════════
   CRITTED TIERS - mockup #7
   Vanilla JS. No build step, no dependencies.
   Data source: /data/config.json + /data/players.json
   ══════════════════════════════════════════════════════════════ */

'use strict';

/* ---------- icons ----------
   Stroke paths are lucide (lucide.dev), unmodified. The one exception is the
   Discord mark, which lucide does not carry - a brand glyph has to come from
   the brand. It is filled, not stroked, so it renders through its own branch. */

const P = {
  trophy:    '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  search:    '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x:         '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  medal:     '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>',
  sword:     '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/>',
  axe:       '<path d="m14 12-8.5 8.5a2.12 2.12 0 1 1-3-3L11 9"/><path d="M15 13 9 7l4-4 6 6h3a8 8 0 0 1-7 7z"/>',
  shield:    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  shieldBan: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m4.243 5.21 14.39 12.472"/>',
  zap:       '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'
};

const DISCORD = '<path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.249a18.27 18.27 0 0 0-5.487 0 12.65 12.65 0 0 0-.617-1.25.077.077 0 0 0-.079-.036c-1.714.294-3.354.81-4.885 1.515a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.2 14.2 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127c-.598.35-1.22.644-1.873.891a.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.028M8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419s.955-2.419 2.157-2.419c1.211 0 2.176 1.096 2.157 2.42 0 1.332-.955 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.086-2.157-2.419s.955-2.419 2.157-2.419c1.211 0 2.176 1.096 2.157 2.42 0 1.332-.946 2.418-2.157 2.418"/>';

/** `flip` mirrors the glyph inside its own viewBox, so CSS transforms can't undo it. */
const icon = (name, flip) => {
  if (name === 'discord') {
    return `<svg viewBox="0 0 24 24" fill="currentColor">${DISCORD}</svg>`;
  }
  const body = P[name] || '';
  const inner = flip ? `<g transform="translate(24,0) scale(-1,1)">${body}</g>` : body;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
};

/* ---------- state ---------- */

const state = { cfg: null, players: [], kit: 'overall' };

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- scoring ---------- */

const tierPoints = (t) => (t && state.cfg.tiers.points[t]) || 0;
const tierColor  = (t) => (t && state.cfg.tiers.colors[t]) || '#6e6e6e';

/** Lower is better. Unranked sorts last. */
const tierWeight = (t) => {
  const i = state.cfg.tiers.order.indexOf(t);
  return i === -1 ? 999 : i;
};

/** Points order the board. They are never shown in the UI. */
const totalPoints = (p) =>
  state.cfg.kits.reduce((sum, k) => sum + tierPoints(p.tiers[k.id]), 0);

/** Returns the title object, or null below the lowest threshold. */
const titleFor = (pts) => state.cfg.titles.find((t) => pts >= t.min) || null;

/* ---------- skin renders (vzge.me) ---------- */

/* vzge full renders are 160×260, busts are square. Matching those keeps the
   last-resort placeholder from ballooning into an oversized grey box. */
const RENDER_ASPECT = { row: [160, 260], profile: [256, 256] };

/** Last-resort placeholder, only if even the default skin fails to load. */
function letterAvatar(name, which) {
  const [w, h] = RENDER_ASPECT[which] || [160, 260];
  let n = 0;
  for (const ch of name) n = (n * 31 + ch.charCodeAt(0)) % 360;
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="${w}" height="${h}" fill="hsl(${n} 12% 20%)"/>
    <text x="${w / 2}" y="${h * 0.6}" font-family="sans-serif" font-size="${w * 0.5}"
          font-weight="bold" fill="hsl(${n} 14% 66%)" text-anchor="middle"
          >${name[0].toUpperCase()}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
}

const renderUrl = (which, name) =>
  state.cfg.render[which]
    .replace('{size}', state.cfg.render[which + 'Size'])
    .replace('{name}', encodeURIComponent(name));

const skin = (which, name, cls) =>
  `<img class="${cls}" alt="" loading="lazy" draggable="false"
        data-which="${which}" data-name="${esc(name)}" src="${renderUrl(which, name)}">`;

/* vzge returns 404 for names it can't resolve, so step down:
   real skin → rendered default skin → generated letter tile. */
function wireImageFallbacks() {
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.dataset.which) return;
    const step = img.dataset.fb || '0';
    if (step === '0') {
      img.dataset.fb = '1';
      img.src = renderUrl(img.dataset.which, state.cfg.render.fallbackId);
    } else if (step === '1') {
      img.dataset.fb = '2';
      img.src = letterAvatar(img.dataset.name, img.dataset.which);
    }
  }, true);
}

/* ---------- tier cell ---------- */

function tierCell(kit, tier, delay) {
  const d = delay == null ? '' : `style="animation-delay:${delay}ms"`;
  return `<div class="tier ${tier ? '' : 'tier--none'}" ${d}
               title="${esc(kit.name)} - ${tier || 'Unranked'}">
            <span class="tier__icon" style="color:${kit.color}">${icon(kit.icon, kit.flipX)}</span>
            <span class="tier__lab" style="--tc:${tierColor(tier)}">${tier || '-'}</span>
          </div>`;
}

/* ---------- ranking pipeline ---------- */

function rankedList() {
  let list = state.players.map((p) => ({ ...p, points: totalPoints(p) }));

  if (state.kit !== 'overall') list = list.filter((p) => p.tiers[state.kit]);

  list.sort((a, b) => {
    if (state.kit === 'overall') return b.points - a.points || a.name.localeCompare(b.name);
    // Inside a kit: that kit's tier first, overall points as the tiebreak.
    return tierWeight(a.tiers[state.kit]) - tierWeight(b.tiers[state.kit])
        || b.points - a.points
        || a.name.localeCompare(b.name);
  });

  list.forEach((p, i) => { p.rank = i + 1; });
  return list;
}

/** What the board actually shows. Ranks are assigned before the cap is applied. */
const visibleList = () => rankedList().slice(0, state.cfg.maxRows || 50);

/* ---------- render ---------- */

function renderNav() {
  $('#navLinks').innerHTML = state.cfg.nav.map((n) => {
    const attrs = n.external
      ? 'target="_blank" rel="noopener noreferrer"'
      : (n.top ? 'data-top' : '');
    return `<a class="nav__link" href="${esc(n.href)}" ${attrs}>
      ${icon(n.icon)}<span>${esc(n.label)}</span>
    </a>`;
  }).join('');

  $('#searchIcon').innerHTML = icon('search');
  $('#closeIcon').innerHTML  = icon('x');
}

function renderTabs() {
  const tabs = [{ id: 'overall', name: 'Overall', icon: 'trophy', color: '#f0b429' }, ...state.cfg.kits];
  $('#kitTabs').innerHTML = tabs.map((k) => `
    <button class="tab ${k.id === state.kit ? 'is-active' : ''}" role="tab"
            aria-selected="${k.id === state.kit}" data-kit="${k.id}">
      <span style="color:${k.color}">${icon(k.icon, k.flipX)}</span>
      <span>${esc(k.name)}</span>
    </button>`).join('');

  // only square off the panel corner when the leftmost tab is the active one
  $('.panel').classList.toggle('is-first', state.kit === 'overall');
  moveIndicator();
}

/** Slides the tab underline to whichever tab is active. */
function moveIndicator() {
  const tab = $('.tab.is-active');
  const ind = $('#tabInd');
  if (!tab || !ind) return;
  ind.style.width = `${tab.offsetWidth}px`;
  ind.style.transform = `translateX(${tab.offsetLeft}px)`;
}

/**
 * @param {boolean} stagger  cascade the rows in. On for tab switches and first
 *                           paint, off while typing so the board doesn't flicker.
 */
function renderRows(stagger = true) {
  const list = visibleList();
  const rows = $('#rows');

  rows.classList.toggle('rows--anim', stagger);
  rows.innerHTML = list.map((p, i) => {
    const region = state.cfg.regions.find((r) => r.id === p.region) || { color: '#9b9b9b' };
    const delay = stagger ? `style="animation-delay:${Math.min(i * 26, 460)}ms"` : '';
    const title = titleFor(p.points);
    return `
    <li class="row" data-player="${esc(p.name)}" tabindex="0" ${delay}>
      <div class="rank ${p.rank <= 3 ? 'rank--' + p.rank : ''}">
        <span class="rank__plate"></span>
        <span class="rank__num">${p.rank}.</span>
      </div>
      ${skin('row', p.name, 'row__render')}
      <div class="who">
        <div class="who__name">${esc(p.name)}</div>
        ${title ? `<div class="who__title" style="--tt:${title.color}">
          ${icon('medal')}<b>${esc(title.name)}</b>
        </div>` : ''}
      </div>
      <span class="region" style="--rg:${region.color}">${esc(p.region)}</span>
      <div class="tiers">
        ${state.cfg.kits.map((k) => tierCell(k, p.tiers[k.id])).join('')}
      </div>
    </li>`;
  }).join('');

  $('#empty').hidden = list.length > 0;
}

/** Fades the board out, swaps the rows, fades back in. */
function swapRows() {
  const rows = $('#rows');
  rows.classList.add('is-out');
  setTimeout(() => {
    renderRows(true);
    rows.classList.remove('is-out');
  }, 160);
}

/* ---------- profile ---------- */

function openPlayer(name) {
  const p = state.players.find((x) => x.name === name);
  if (!p) return;

  const pts = totalPoints(p);
  // the full board, not the capped one, so a player past row 50 still has a rank
  const rank = (rankedList().find((x) => x.name === name) || {}).rank;
  const board = state.kit === 'overall'
    ? 'Overall'
    : state.cfg.kits.find((k) => k.id === state.kit).name;
  const region = state.cfg.regions.find((r) => r.id === p.region);
  const medal = rank <= 3 ? `rank--${rank}` : '';
  const title = titleFor(pts);

  $('#playerBody').innerHTML = `
    <div class="pf">
      <div class="pf__avatar ${rank <= 3 ? 'pf__avatar--' + rank : ''}">
        ${skin('profile', p.name, '')}
      </div>
      <h2 class="pf__name" id="pfName">${esc(p.name)}</h2>
      ${title ? `<div class="pf__title" style="--tt:${title.color}">
        ${icon('medal')}${esc(title.name)}
      </div>` : ''}
      <div class="pf__region">${esc(region ? region.name : p.region)}</div>

      <div class="pf__section">
        <h3>Position</h3>
        <div class="pf__pos">
          <span class="pf__plate ${medal}"><i>${rank}.</i></span>
          ${icon('trophy')}
          <b>${esc(board.toUpperCase())}</b>
        </div>
      </div>

      <div class="pf__section">
        <h3>Tiers</h3>
        <div class="pf__tiers">
          ${state.cfg.kits.map((k, i) => tierCell(k, p.tiers[k.id], 80 + i * 45)).join('')}
        </div>
      </div>
    </div>`;

  $('#playerModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

const closeModals = () => {
  $$('.modal').forEach((m) => { m.hidden = true; });
  document.body.style.overflow = '';
};

/* ---------- toast ---------- */

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 1800);
}

/* ---------- events ---------- */

function wireEvents() {
  $('#kitTabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-kit]');
    if (!b || b.dataset.kit === state.kit) return;
    state.kit = b.dataset.kit;
    renderTabs();
    swapRows();
  });

  // The search box never filters the board. Enter opens that player's profile.
  $('#search').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const q = e.target.value.trim().toLowerCase();
    if (!q) return;

    const hit = state.players.find((p) => p.name.toLowerCase() === q)
             || state.players.find((p) => p.name.toLowerCase().startsWith(q))
             || state.players.find((p) => p.name.toLowerCase().includes(q));

    if (hit) {
      e.target.blur();
      openPlayer(hit.name);
    } else {
      // Auto-registering an unlisted player needs a backend; see RULES D-07.
      toast(`${e.target.value.trim()} is not ranked yet`);
    }
  });

  addEventListener('resize', moveIndicator);

  document.addEventListener('click', (e) => {
    const row = e.target.closest('[data-player]');
    if (row) openPlayer(row.dataset.player);

    if (e.target.closest('[data-close]')) closeModals();

    // Rankings is the home page, so its nav link just returns to the top
    const top = e.target.closest('[data-top]');
    if (top) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      $('#search').focus();
    }
    if (e.key === 'Enter') {
      const row = document.activeElement?.closest?.('[data-player]');
      if (row) openPlayer(row.dataset.player);
    }
  });

  // right-click is off everywhere except real text inputs, so paste still works there
  document.addEventListener('contextmenu', (e) => {
    if (!e.target.closest('input, textarea')) e.preventDefault();
  });
  document.addEventListener('dragstart', (e) => e.preventDefault());
}

/* ---------- boot ---------- */

async function init() {
  try {
    const [cfg, players] = await Promise.all([
      fetch('data/config.json').then((r) => r.json()),
      fetch('data/players.json').then((r) => r.json())
    ]);
    state.cfg = cfg;
    state.players = players;
  } catch (err) {
    document.body.innerHTML = `
      <div style="max-width:620px;margin:14vh auto;padding:28px;font-family:Poppins,system-ui;color:#ededed;
                  border:1px solid #363636;border-radius:14px;background:#151515">
        <h1 style="margin-top:0;font-size:20px">Data couldn't load</h1>
        <p style="color:#9b9b9b;line-height:1.6">Browsers block <code>fetch()</code> on <code>file://</code> URLs,
        so opening <code>index.html</code> by double-clicking won't work. Serve the folder over HTTP instead:</p>
        <pre style="background:#0d0d0d;padding:12px 14px;border-radius:8px;overflow:auto">node serve.js</pre>
        <p style="color:#9b9b9b">Then open <b>http://localhost:5173</b>.</p>
        <p style="color:#6e6e6e;font-size:12px">Original error: ${esc(err.message)}</p>
      </div>`;
    return;
  }

  $('#footUpdated').textContent = `Rankings last updated ${state.cfg.site.lastUpdated}`;
  document.documentElement.style.setProperty('--kits', state.cfg.kits.length);

  wireImageFallbacks();
  renderNav();
  renderTabs();
  renderRows(true);
  wireEvents();

  // fonts change tab widths, so re-place the underline once they've loaded
  document.fonts?.ready.then(moveIndicator);
}

init();
