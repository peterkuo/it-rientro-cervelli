'use strict';

const el = id => document.getElementById(id);
const storageKey = 'it-rientro-cervelli.language';
const stateKey = 'it-rientro-cervelli.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  grossEur: 85000,
  workType: 'employee',
  hasMinorChild: false,
  residencyStatus: 'standard3',
  region: 'lombardy',
  inspectGross: 85000
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatEur(amount) {
  return '€' + Math.round(amount).toLocaleString('en-US');
}

function formatShortK(amount) {
  return '€' + Math.round(amount / 1000) + 'k';
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'it-rientro-cervelli', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(curve) {
  const svg = el('curveSvg');
  if (!svg) return;
  const W = 640;
  const H = 242;
  const pad = { top: 28, right: 20, bottom: 28, left: 56 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const minG = CHART_MIN_EUR;
  const maxG = CHART_MAX_EUR;
  const maxN = Math.max(550000, ...curve.points.map(p => p.impatriatiNet));

  const xOf = g => pad.left + ((Math.min(maxG, Math.max(minG, g)) - minG) / (maxG - minG)) * plotW;
  const yOf = n => pad.top + (1 - Math.min(maxN, Math.max(0, n)) / maxN) * plotH;

  const nodes = [];

  // Horizontal gridlines
  for (let val = 100000; val <= maxN; val += 100000) {
    const y = yOf(val);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
    }, formatShortK(val)));
  }

  // X-axis labels
  for (const val of [50000, 150000, 300000, 450000, 600000, 750000]) {
    const x = xOf(val);
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, formatShortK(val)));
  }

  // €600k statutory cap marker
  const capX = xOf(IMPATRIATI_CAP_EUR);
  nodes.push(svgEl('line', {
    x1: capX, y1: pad.top, x2: capX, y2: H - pad.bottom,
    stroke: '#9a5b13', 'stroke-width': 1.5, 'stroke-dasharray': '4 3'
  }));
  nodes.push(svgEl('text', {
    x: capX - 4, y: 16, 'text-anchor': 'end', fill: '#9a5b13', 'font-size': 11, 'font-weight': 700
  }, '€600k cap'));

  // Ordinary net dashed line
  const ordPts = curve.points.map(p => `${xOf(p.gross).toFixed(1)},${yOf(p.ordinaryNet).toFixed(1)}`).join(' ');
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#8f8b7d', 'stroke-width': 2, 'stroke-dasharray': '5 4',
    'stroke-linejoin': 'round', points: ordPts
  }));

  // Impatriati net solid line
  const impPts = curve.points.map(p => `${xOf(p.gross).toFixed(1)},${yOf(p.impatriatiNet).toFixed(1)}`).join(' ');
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#2f5746', 'stroke-width': 2.6,
    'stroke-linejoin': 'round', points: impPts
  }));

  // Inspected point crosshair + ring
  const insp = evaluateImpatriati(state.inspectGross, state);
  const ix = xOf(insp.impatriati.gross);
  const iy = yOf(insp.impatriati.netAnnual);
  nodes.push(svgEl('line', {
    x1: ix, y1: pad.top, x2: ix, y2: H - pad.bottom,
    stroke: '#252f28', 'stroke-width': 1, 'stroke-opacity': 0.35
  }));
  nodes.push(svgEl('circle', {
    cx: ix, cy: iy, r: 6,
    fill: '#fffef9', stroke: '#252f28', 'stroke-width': 2.5
  }));

  // Active user gross dot
  if (state.grossEur >= minG && state.grossEur <= maxG) {
    const cur = evaluateImpatriati(state.grossEur, state);
    const cx = xOf(state.grossEur);
    const cy = yOf(cur.impatriati.netAnnual);
    nodes.push(svgEl('circle', {
      cx, cy, r: 5,
      fill: cur.eligible ? '#2f5746' : '#a63429',
      stroke: '#fffef9', 'stroke-width': 1.8
    }));
  }

  svg.replaceChildren(...nodes);
}

function buildSummaryText() {
  const code = currentLang();
  const t = messages[code];
  const res = evaluateImpatriati(state.grossEur, state);
  const rateLabel = !res.eligible ? '0% (' + t.resIneligible + ')'
    : state.hasMinorChild ? '60%' : '50%';
  const workLabel = state.workType === 'freelance' ? t.workFreelance : t.workEmployee;
  const regMap = { lombardy: t.regLombardy, lazio: t.regLazio, avg: t.regAvg };
  return t.summaryTemplate
    .replace('{rateLabel}', rateLabel)
    .replace('{gross}', Math.round(res.impatriati.gross).toLocaleString('en-US'))
    .replace('{workLabel}', workLabel)
    .replace('{regionLabel}', regMap[state.region])
    .replace('{net}', Math.round(res.impatriati.netAnnual).toLocaleString('en-US'))
    .replace('{mo}', Math.round(res.impatriati.netMonthly).toLocaleString('en-US'))
    .replace('{saved}', Math.round(res.annualSavings).toLocaleString('en-US'))
    .replace('{saved5y}', Math.round(res.fiveYearSavings).toLocaleString('en-US'));
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = evaluateImpatriati(state.grossEur, state);
  state = res.config;

  // Status pill
  const pill = el('statusPill');
  if (!res.eligible) {
    pill.dataset.status = 'ineligible';
    pill.textContent = t.statusIneligible;
  } else if (res.capExceeded) {
    pill.dataset.status = 'cap';
    pill.textContent = t.statusCapPartial;
  } else if (state.hasMinorChild) {
    pill.dataset.status = 'eligible';
    pill.textContent = t.statusEligible60;
  } else {
    pill.dataset.status = 'eligible';
    pill.textContent = t.statusEligible50;
  }

  // Hero numbers
  el('netAnnualValue').textContent = formatEur(res.impatriati.netAnnual);
  el('monthlySub').textContent = t.monthlyFormat
    .replace('{mo}', Math.round(res.impatriati.netMonthly).toLocaleString('en-US'))
    .replace('{rate}', res.impatriati.effectiveRate.toFixed(1));
  el('annualSavingsValue').textContent = '+' + formatEur(res.annualSavings);
  el('fiveYearNote').textContent = t.fiveYearNote
    .replace('{total}', Math.round(res.fiveYearSavings).toLocaleString('en-US'));

  // Controls state
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === state.grossEur));
  }
  for (const btn of document.querySelectorAll('[data-child]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.child === 'true') === state.hasMinorChild));
  }
  for (const btn of document.querySelectorAll('[data-res]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.res === state.residencyStatus));
  }
  for (const btn of document.querySelectorAll('[data-work]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.work === state.workType));
  }
  el('regionSelect').value = state.region;

  const grossInput = el('grossInput');
  if (document.activeElement !== grossInput) grossInput.value = String(state.grossEur);
  el('grossRange').value = String(Math.min(CHART_MAX_EUR, Math.max(CHART_MIN_EUR, state.grossEur)));

  // Inspector & breakdown
  const inspGross = Math.round(state.inspectGross / 10000) * 10000;
  el('inspectGross').value = String(inspGross);
  el('inspectVal').textContent = formatEur(inspGross);

  const insp = evaluateImpatriati(inspGross, state);
  el('bdGross').textContent = formatEur(insp.impatriati.gross);
  el('bdInps').textContent = '−' + formatEur(insp.impatriati.inps);
  el('bdTax').textContent = '−' + formatEur(insp.impatriati.totalTax);
  el('bdSavings').textContent = '+' + formatEur(insp.annualSavings);

  renderChart(computeComparisonCurve(state));
}

// Event wiring
function setGross(next) {
  const clamped = Math.round(Math.min(1200000, Math.max(10000, Number(next) || 85000)));
  const insp = Math.min(CHART_MAX_EUR, Math.max(CHART_MIN_EUR, Math.round(clamped / 10000) * 10000));
  state = normalizeConfig({ ...state, grossEur: clamped, inspectGross: insp });
  saveState();
  render();
}

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => setGross(Number(btn.dataset.preset));
}

el('grossDown').onclick = () => setGross(state.grossEur - 5000);
el('grossUp').onclick = () => setGross(state.grossEur + 5000);
el('grossInput').oninput = () => {
  const v = Number(el('grossInput').value);
  if (Number.isFinite(v) && v >= 10000) setGross(v);
};
el('grossInput').onblur = () => { el('grossInput').value = String(state.grossEur); };
el('grossRange').oninput = () => setGross(Number(el('grossRange').value));

for (const btn of document.querySelectorAll('[data-child]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, hasMinorChild: btn.dataset.child === 'true' });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-res]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, residencyStatus: btn.dataset.res });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-work]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, workType: btn.dataset.work });
    saveState();
    render();
  };
}

el('regionSelect').onchange = () => {
  state = normalizeConfig({ ...state, region: el('regionSelect').value });
  saveState();
  render();
};

el('inspectGross').oninput = () => {
  state = normalizeConfig({ ...state, inspectGross: Number(el('inspectGross').value) });
  saveState();
  render();
};

// Direct click/drag scrubbing on the SVG chart
function scrubSvg(clientX) {
  const svg = el('curveSvg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const svgX = ((clientX - rect.left) / rect.width) * 640;
  const ratio = Math.max(0, Math.min(1, (svgX - 56) / (640 - 56 - 20)));
  const g = Math.round((CHART_MIN_EUR + ratio * (CHART_MAX_EUR - CHART_MIN_EUR)) / 10000) * 10000;
  state = normalizeConfig({ ...state, inspectGross: g });
  saveState();
  render();
}

el('curveSvg').addEventListener('pointerdown', e => {
  scrubSvg(e.clientX);
});

async function copyText(text) {
  const t = messages[currentLang()];
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return true;
    }
  } catch {}
  showToast(t.copyFallback);
  return false;
}

el('share').onclick = async () => {
  const t = messages[currentLang()];
  const text = buildSummaryText();
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.shareTitle, text });
      showToast(t.shared);
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(text);
};

el('copySummary').onclick = async () => {
  await copyText(buildSummaryText());
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
