'use strict';
/*
 * Super Markdown
 * Render charts from plain Markdown tables and lists placed inside a callout.
 *
 *   > [!chart] pie · Focus              > [!grafico] torta · Foco
 *   > | Area   | %  |                   > | Área   | %  |
 *   > |--------|----|                   > |--------|----|
 *   > | DevOps | 60 |                   > | DevOps | 60 |
 *
 * Without the plugin the note still reads as a normal table.
 * Chart types: cards, roadmap, gantt, pie, progress (Spanish aliases: tarjetas, ruta, torta, progreso).
 * Several types can share one table: "roadmap + gantt".
 */
const { Plugin, MarkdownRenderer, MarkdownRenderChild } = require('obsidian');

const CALLOUTS = { chart: 'en', grafico: 'es', 'gráfico': 'es' };
const TYPES = {
  cards: 'cards', tarjetas: 'cards',
  roadmap: 'roadmap', timeline: 'roadmap', ruta: 'roadmap',
  gantt: 'gantt',
  pie: 'pie', donut: 'pie', torta: 'pie', dona: 'pie',
  progress: 'progress', progreso: 'progress',
};
const COLORS = 8;
const DAY = 86400000;

const TEXT = {
  en: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    complete: p => `${p}% complete`,
    count: (done, total, label) => `${done} of ${total} ${label || 'tasks done'}`,
    unknown: t => `unknown chart type "${t}". Use: cards, roadmap, gantt, pie, progress.`,
    noList: 'cards: add a list like "- Label: Value — detail".',
    noStages: 'roadmap/gantt: add a table "Stage | Start | End | Area" with dates as YYYY-MM-DD.',
    noPie: 'pie: add a table "Name | Value" with numbers.',
  },
  es: {
    months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    complete: p => `${p}% completado`,
    count: (done, total, label) => `${done} de ${total} ${label || 'tareas hechas'}`,
    unknown: t => `tipo de gráfico "${t}" desconocido. Usa: tarjetas, roadmap, gantt, torta, progreso.`,
    noList: 'tarjetas: falta una lista como "- Etiqueta: Valor — detalle".',
    noStages: 'roadmap/gantt: falta una tabla "Etapa | Inicio | Fin | Área" con fechas AAAA-MM-DD.',
    noPie: 'torta: falta una tabla "Nombre | %" con números.',
  },
};

const COLS = {
  name: ['etapa', 'tarea', 'nombre', 'fase', 'stage', 'task', 'name', 'phase', 'step'],
  start: ['inicio', 'desde', 'empieza', 'start', 'from', 'begin'],
  end: ['fin', 'hasta', 'termina', 'end', 'until'],
  area: ['area', 'seccion', 'tipo', 'categoria', 'section', 'category', 'group', 'type'],
  desc: ['descrip', 'detalle', 'nota', 'detail', 'note'],
  label: ['area', 'nombre', 'categoria', 'concepto', 'name', 'category', 'label', 'item'],
  value: ['%', 'valor', 'porcentaje', 'cantidad', 'horas', 'value', 'percent', 'amount', 'hours', 'count'],
};

/* ---------- helpers ---------- */

const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();

function readTable(table) {
  if (!table) return { head: [], rows: [] };
  const rows = Array.from(table.querySelectorAll('tr'))
    .map(tr => Array.from(tr.querySelectorAll('th,td')).map(c => c.textContent.trim()));
  const head = (rows.shift() || []).map(norm);
  return { head, rows: rows.filter(r => r.some(Boolean)) };
}

function column(head, names, fallback) {
  const i = head.findIndex(h => names.some(n => h.startsWith(n)));
  return i >= 0 ? i : fallback;
}

function parseDate(s) {
  s = (s || '').trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3]);
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return Date.UTC(+m[3], +m[2] - 1, +m[1]);
  return NaN;
}
const iso = t => new Date(t).toISOString().slice(0, 10);
const ddmm = t => iso(t).slice(8, 10) + '/' + iso(t).slice(5, 7);
const toNumber = s => { const n = parseFloat(String(s).replace('%', '').replace(',', '.')); return isNaN(n) ? 0 : n; };
const colorClass = i => 'sm-c' + (i % COLORS);

function colorMap(keys) {
  const map = new Map();
  for (const k of keys) if (!map.has(k)) map.set(k, map.size);
  return map;
}

const paragraphs = c => Array.from(c.querySelectorAll(':scope > p')).map(p => p.textContent.trim()).filter(Boolean);

function legend(el, map) {
  const box = el.createDiv({ cls: 'sm-legend' });
  for (const [name, i] of map) {
    const item = box.createSpan({ cls: 'sm-legend-item' });
    item.createSpan({ cls: ['sm-dot', colorClass(i)] });
    item.createSpan({ text: name });
  }
}

/* ---------- cards: "- Label: Value — detail" ---------- */

function cards(out, c, t) {
  const items = Array.from(c.querySelectorAll(':scope > ul > li, :scope > ol > li'));
  if (!items.length) throw new Error(t.noList);
  const grid = out.createDiv({ cls: 'sm-cards' });
  items.forEach((li, i) => {
    const text = li.textContent.trim();
    const m = text.match(/^([^:]+):\s*(.*?)(?:\s+[—–-]\s+(.*))?$/);
    const [label, value, detail] = m ? [m[1], m[2], m[3]] : ['', text, ''];
    const card = grid.createDiv({ cls: ['sm-card', colorClass(i)] });
    if (label) card.createDiv({ cls: 'sm-card-label', text: label.trim() });
    card.createDiv({ cls: 'sm-card-value', text: (value || '').trim() });
    if (detail) card.createDiv({ cls: 'sm-card-detail', text: detail.trim() });
  });
}

/* ---------- roadmap and gantt: "Stage | Start | End | Area | Description" ---------- */

function readStages(c, t) {
  const { head, rows } = readTable(c.querySelector('table'));
  const iN = column(head, COLS.name, 0);
  const iS = column(head, COLS.start, 1);
  const iE = column(head, COLS.end, 2);
  const iA = column(head, COLS.area, 3);
  const iD = column(head, COLS.desc, 4);
  const stages = rows
    .map(r => ({ name: r[iN] || '', start: parseDate(r[iS]), end: parseDate(r[iE]), area: r[iA] || '—', desc: r[iD] || '' }))
    .filter(s => s.name && !isNaN(s.start) && !isNaN(s.end));
  if (!stages.length) throw new Error(t.noStages);
  return stages;
}

function roadmap(out, c, t) {
  const stages = readStages(c, t);
  const colors = colorMap(stages.map(s => s.area));
  const first = Math.min(...stages.map(s => s.start));
  const last = Math.max(...stages.map(s => s.end)) + DAY;
  const span = last - first;
  const panel = out.createDiv({ cls: 'sm-panel' });
  const a = new Date(first), b = new Date(last - DAY);
  panel.createDiv({ cls: 'sm-range', text: `${t.months[a.getUTCMonth()]} ${a.getUTCFullYear()} — ${t.months[b.getUTCMonth()]} ${b.getUTCFullYear()}` });
  for (const s of stages) {
    const row = panel.createDiv({ cls: 'sm-stage' });
    const left = row.createDiv();
    left.createDiv({ cls: 'sm-stage-name', text: s.name });
    if (s.desc) left.createDiv({ cls: 'sm-stage-desc', text: s.desc });
    row.createSpan({ cls: 'sm-stage-dates', text: ddmm(s.start) + ' – ' + ddmm(s.end) });
    const bar = panel.createDiv({ cls: 'sm-track' }).createDiv({ cls: ['sm-bar', colorClass(colors.get(s.area))] });
    bar.style.setProperty('--sm-left', (100 * (s.start - first) / span) + '%');
    bar.style.setProperty('--sm-width', (100 * (s.end + DAY - s.start) / span) + '%');
  }
  legend(panel, colors);
}

async function gantt(out, c, title, t, plugin, ctx) {
  const stages = readStages(c, t);
  const clean = s => s.replace(/[:;#]/g, ' ').replace(/\s+/g, ' ').trim();
  const lines = ['gantt'];
  if (title) lines.push('    title ' + clean(title));
  lines.push('    dateFormat YYYY-MM-DD', '    axisFormat %d/%m');
  let n = 0;
  for (const area of new Set(stages.map(s => s.area))) {
    lines.push('    section ' + clean(area));
    for (const s of stages.filter(x => x.area === area)) {
      lines.push(`    ${clean(s.name)} :t${++n}, ${iso(s.start)}, ${iso(s.end + DAY)}`);
    }
  }
  const panel = out.createDiv({ cls: 'sm-panel sm-gantt' });
  const child = new MarkdownRenderChild(panel);
  ctx.addChild(child);
  await MarkdownRenderer.render(plugin.app, '```mermaid\n' + lines.join('\n') + '\n```', panel, ctx.sourcePath, child);
}

/* ---------- pie: "Name | %" ---------- */

function pie(out, c, title, t) {
  const { head, rows } = readTable(c.querySelector('table'));
  const iL = column(head, COLS.label, 0);
  const iV = column(head, COLS.value, 1);
  const data = rows.map(r => ({ label: r[iL], value: toNumber(r[iV]) })).filter(d => d.label && d.value > 0);
  if (!data.length) throw new Error(t.noPie);
  const percent = (head[iV] || '').includes('%');
  const fmt = v => percent ? v + '%' : String(v);
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let acc = 0;
  const slices = data.map((d, i) => {
    const from = acc; acc += d.value;
    return `var(--sm-color-${i % COLORS}) ${100 * from / total}% ${100 * acc / total}%`;
  });
  const panel = out.createDiv({ cls: 'sm-panel sm-pie' });
  const ring = panel.createDiv({ cls: 'sm-ring' });
  ring.style.setProperty('--sm-slices', `conic-gradient(${slices.join(', ')})`);
  ring.createDiv({ cls: 'sm-ring-center', text: fmt(Math.round(total * 10) / 10) });
  const side = panel.createDiv({ cls: 'sm-pie-data' });
  if (title) side.createDiv({ cls: 'sm-title', text: title });
  data.forEach((d, i) => {
    const row = side.createDiv({ cls: 'sm-pie-row' });
    row.createSpan({ cls: ['sm-dot', 'sm-dot-square', colorClass(i)] });
    row.createSpan({ text: d.label });
    row.createEl('strong', { text: fmt(d.value) });
  });
  for (const p of paragraphs(c)) side.createDiv({ cls: 'sm-note', text: p });
}

/* ---------- progress: counts the "- [ ]" tasks below, up to the next heading ---------- */

function progress(out, section, ctx, plugin, title, t) {
  const panel = out.createDiv({ cls: 'sm-panel' });
  const big = panel.createDiv({ cls: 'sm-progress-value' });
  const info = panel.createDiv({ cls: 'sm-progress-info' });
  const bar = panel.createDiv({ cls: 'sm-track sm-track-thick' }).createDiv({ cls: 'sm-bar sm-bar-progress' });
  const update = () => {
    const file = plugin.app.vault.getFileByPath(ctx.sourcePath);
    const cache = file && plugin.app.metadataCache.getFileCache(file);
    const all = ((cache && cache.listItems) || []).filter(li => li.task !== undefined);
    let tasks = all;
    const info2 = ctx.getSectionInfo(section);
    if (info2) {
      const next = ((cache && cache.headings) || []).find(h => h.position.start.line > info2.lineEnd);
      const until = next ? next.position.start.line : Infinity;
      const below = all.filter(x => x.position.start.line > info2.lineEnd && x.position.start.line < until);
      if (below.length) tasks = below;
    }
    const done = tasks.filter(x => x.task !== ' ').length;
    const pct = tasks.length ? Math.round(100 * done / tasks.length) : 0;
    big.setText(t.complete(pct));
    info.setText(t.count(done, tasks.length, title ? title.toLowerCase() : ''));
    bar.style.setProperty('--sm-width', pct + '%');
  };
  update();
  plugin.watch(ctx.sourcePath, panel, update);
}

/* ---------- plugin ---------- */

module.exports = class SuperMarkdownPlugin extends Plugin {
  async onload() {
    this.watchers = new Set();
    this.registerEvent(this.app.metadataCache.on('changed', file => {
      for (const w of this.watchers) {
        if (!w.el.isConnected) { this.watchers.delete(w); continue; }
        if (w.path === file.path) w.fn();
      }
    }));
    this.registerMarkdownPostProcessor((el, ctx) => this.process(el, ctx));
  }

  onunload() {
    this.watchers.clear();
  }

  watch(path, el, fn) { this.watchers.add({ path, el, fn }); }

  process(el, ctx) {
    const selector = Object.keys(CALLOUTS).map(k => `.callout[data-callout="${k}"]`).join(',');
    const callouts = el.matches && el.matches(selector) ? [el] : Array.from(el.querySelectorAll(selector));
    for (const callout of callouts) {
      if (callout.dataset.smDone) continue;
      callout.dataset.smDone = '1';
      const t = TEXT[CALLOUTS[callout.dataset.callout]] || TEXT.en;
      this.draw(callout, el, ctx, t).catch(err => this.fail(callout, err));
    }
  }

  async draw(callout, section, ctx, t) {
    const titleEl = callout.querySelector('.callout-title-inner');
    const header = (titleEl ? titleEl.textContent : '').trim();
    const [typesText, ...rest] = header.split(/\s+[·|—]\s+/);
    const title = rest.join(' · ').trim();
    const types = norm(typesText).split(/[\s+,&]+/).filter(Boolean);
    const content = callout.querySelector('.callout-content') || callout;

    const out = createDiv({ cls: 'sm-chart' });
    callout.insertAdjacentElement('afterend', out);
    try {
      for (const raw of types) {
        switch (TYPES[raw]) {
          case 'cards': cards(out, content, t); break;
          case 'roadmap': roadmap(out, content, t); break;
          case 'gantt': await gantt(out, content, title, t, this, ctx); break;
          case 'pie': pie(out, content, title, t); break;
          case 'progress': progress(out, section, ctx, this, title, t); break;
          default: throw new Error(t.unknown(raw));
        }
      }
      callout.addClass('sm-hidden');
    } catch (err) {
      out.remove();
      throw err;
    }
  }

  fail(callout, err) {
    console.error('[Super Markdown]', err);
    const box = createDiv({ cls: 'sm-error', text: '⚠ Super Markdown: ' + (err && err.message ? err.message : String(err)) });
    callout.insertAdjacentElement('beforebegin', box);
  }
};
