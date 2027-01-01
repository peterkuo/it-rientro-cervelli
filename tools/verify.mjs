import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="it"[^>]*\bdata-region="IT"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msNetVal"/);
  assert.match(html, /id="msSavingsVal"/);
  assert.match(html, /id="msExemptVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Trilingual it + en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const itKeys = Object.keys(messages.it).sort();
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(enKeys, itKeys);
  assert.deepStrictEqual(zhKeys, itKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.it[field], `Missing it.${field}`);
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.it[k] && messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT 2026 statutory regression guards: 33% IRPEF middle bracket & 2026 INPS caps (€122,295 / €56,224)', () => {
  // 2026 IRPEF 33% middle bracket on exact €50,000 taxable -> €6,440 + €7,260 = €13,700 (not 2025 €14,140)
  const irpef50k = calc.computeItRientroCervelli({ ...BASE_DEFAULTS, grossIncomeEur: '55060.02', yearsAbroadPrior: '2' }, { evaluationDate: '2026-06-01' });
  assert.equal(irpef50k.ok, true);
  assert.equal(irpef50k.eligibleIncomeEur, 5000000);
  assert.equal(irpef50k.irpefOrdinaryEur, 1370000, '2026 IRPEF on €50,000 must be €13,700.00 (33% middle bracket)');

  // 2026 INPS employee Tier-1 €56,224 & massimale €122,295 (not 2025 €55,448 / €120,607)
  const empCap = calc.computeItRientroCervelli({ ...BASE_DEFAULTS, grossIncomeEur: '150000.00', workType: 'employee' }, { evaluationDate: '2026-06-01' });
  assert.equal(empCap.ok, true);
  assert.equal(empCap.inpsEur, 1189962, '2026 employee INPS cap must be €11,899.62');

  // 2026 INPS Gestione Separata massimale €122,295 × 26.07% = €31,882.31
  const gsCap = calc.computeItRientroCervelli({ ...BASE_DEFAULTS, grossIncomeEur: '150000.00', workType: 'freelance' }, { evaluationDate: '2026-06-01' });
  assert.equal(gsCap.ok, true);
  assert.equal(gsCap.inpsEur, 3188231, '2026 GS INPS cap must be €31,882.31');
});

test('All 34 independent-hand-calculation Oracles match BOTH computeItRientroCervelli AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeItRientroCervelli(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3-decimal EUR, negative values, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, grossIncomeEur: '-1.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossIncomeEur: '5000000.01' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossIncomeEur: '85,000.00' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossIncomeEur: '85000.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, yearsAbroadPrior: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, yearsAbroadPrior: '51' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, yearsAbroadPrior: '3.5' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, workType: 'piva' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, hasMinorChild: 'yes' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, employerRelation: 'group6' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, region: 'milan' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2025-12-31'],
    [{ ...BASE_DEFAULTS }, '2027-01-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeItRientroCervelli(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('it-rientro-cervelli', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/it-rientro-cervelli/');
  assert.equal(shell.getCleanShareUrl('it-rientro-cervelli', { protocol: 'https:', origin: 'https://example.test', pathname: '/it-rientro-cervelli/' }), 'https://example.test/it-rientro-cervelli/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, workType: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeItRientroCervelli(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
