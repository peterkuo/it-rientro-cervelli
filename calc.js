'use strict';

// 2024+ Nuovo Regime Impatriati (D.Lgs. 209/2023 Art. 5, valid 2025-2026) net income estimator.
// All monetary values are in EUR internally.
const IMPATRIATI_CAP_EUR = 600000;
const INPS_CEILING_EUR = 120607; // Post-1995 massimale contributivo (2025 reference)
const INPS_EMP_TIER1_EUR = 55448; // 1% IVS additional rate threshold (2025 reference)
const CHART_MIN_EUR = 30000;
const CHART_MAX_EUR = 750000;
const CHART_STEP_EUR = 10000;
const GROSS_PRESETS = [60000, 90000, 150000, 300000, 650000];

const REGION_RATES = Object.freeze({
  lombardy: 0.025, // Milan / Lombardy ~1.7% reg + ~0.8% mun
  lazio: 0.042,    // Rome / Lazio ~3.3% reg + ~0.9% mun
  avg: 0.022       // Typical mid-rate municipality
});

const RESIDENCY_MODES = Object.freeze(['standard3', 'group6', 'group7', 'ineligible']);
const WORK_TYPES = Object.freeze(['employee', 'freelance']);

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const grossEur = Math.round(clampNumber(input.grossEur, 10000, 1200000, 85000));
  const workType = WORK_TYPES.includes(input.workType) ? input.workType : 'employee';
  const hasMinorChild = Boolean(input.hasMinorChild);
  const residencyStatus = RESIDENCY_MODES.includes(input.residencyStatus) ? input.residencyStatus : 'standard3';
  const region = Object.hasOwn(REGION_RATES, input.region) ? input.region : 'lombardy';
  const inspectGross = Math.round(clampNumber(input.inspectGross, CHART_MIN_EUR, CHART_MAX_EUR, Math.min(CHART_MAX_EUR, Math.max(CHART_MIN_EUR, grossEur))));
  return { grossEur, workType, hasMinorChild, residencyStatus, region, inspectGross };
}

// Compute mandatory employee / Gestione Separata INPS contributions (always on 100% gross, not exempted).
function calculateInps(gross, workType) {
  const g = Math.max(0, gross);
  if (workType === 'freelance') {
    // Gestione Separata (2025 rate ~26.07% up to €120,607 cap)
    return Math.round(Math.min(g, INPS_CEILING_EUR) * 0.2607);
  }
  // Standard private-sector Dipendente: 9.19% up to €55,448 + 10.19% up to €120,607 cap
  const capped = Math.min(g, INPS_CEILING_EUR);
  const tier1 = Math.min(capped, INPS_EMP_TIER1_EUR);
  const tier2 = Math.max(0, capped - INPS_EMP_TIER1_EUR);
  return Math.round(tier1 * 0.0919 + tier2 * 0.1019);
}

// 2025-2026 permanent 3-bracket IRPEF (23% / 35% / 43%)
function grossIrpef(taxableIncome) {
  const r = Math.max(0, taxableIncome);
  if (r <= 28000) return r * 0.23;
  if (r <= 50000) return 28000 * 0.23 + (r - 28000) * 0.35;
  return 28000 * 0.23 + 22000 * 0.35 + (r - 50000) * 0.43;
}

// Standard Art. 13 TUIR tax deduction computed on post-exemption taxable income.
function art13Deduction(taxableIncome, workType) {
  const r = Math.max(0, taxableIncome);
  if (r <= 0) return 0;
  if (workType === 'freelance') {
    if (r <= 5500) return 1265;
    if (r <= 28000) return 500 + 765 * (28000 - r) / 22500;
    if (r <= 50000) return 500 * (50000 - r) / 22000;
    return 0;
  }
  if (r <= 15000) return 1955;
  if (r <= 28000) return 1910 + 1190 * (28000 - r) / 13000;
  if (r <= 50000) return 1910 * (50000 - r) / 22000;
  return 0;
}

function computeTaxScenario(gross, inps, taxableIncome, workType, regionRate) {
  const irpefBeforeDed = grossIrpef(taxableIncome);
  const detrazione = art13Deduction(taxableIncome, workType);
  const irpef = Math.max(0, Math.round(irpefBeforeDed - detrazione));
  const addizionali = irpef > 0 ? Math.round(taxableIncome * regionRate) : 0;
  const totalTax = irpef + addizionali;
  const totalDeduction = inps + totalTax;
  const netAnnual = Math.max(0, Math.round(gross - totalDeduction));
  const netMonthly = Math.round(netAnnual / 12);
  const effectiveRate = gross > 0 ? (totalDeduction / gross) * 100 : 0;
  return {
    gross,
    inps,
    taxableIncome: Math.round(taxableIncome),
    irpef,
    addizionali,
    totalTax,
    totalDeduction,
    netAnnual,
    netMonthly,
    effectiveRate
  };
}

function evaluateImpatriati(grossInput, options = {}) {
  const cfg = normalizeConfig({ ...options, grossEur: grossInput });
  const gross = cfg.grossEur;
  const inps = calculateInps(gross, cfg.workType);
  const netOfInps = Math.max(0, gross - inps);
  const regionRate = REGION_RATES[cfg.region];

  const eligible = cfg.residencyStatus !== 'ineligible';
  const exemptRate = eligible ? (cfg.hasMinorChild ? 0.60 : 0.50) : 0;

  const eligibleBase = Math.min(netOfInps, IMPATRIATI_CAP_EUR);
  const excessBase = Math.max(0, netOfInps - IMPATRIATI_CAP_EUR);
  const exemptAmount = Math.round(eligibleBase * exemptRate);
  const impatriatiTaxable = eligibleBase * (1 - exemptRate) + excessBase;

  const impatriati = computeTaxScenario(gross, inps, impatriatiTaxable, cfg.workType, regionRate);
  const ordinary = computeTaxScenario(gross, inps, netOfInps, cfg.workType, regionRate);

  const annualSavings = Math.max(0, impatriati.netAnnual - ordinary.netAnnual);
  const fiveYearSavings = annualSavings * 5;
  const capExceeded = netOfInps > IMPATRIATI_CAP_EUR;

  return {
    config: cfg,
    eligible,
    exemptRate,
    exemptAmount,
    capExceeded,
    excessBase: Math.round(excessBase),
    impatriati,
    ordinary,
    annualSavings,
    fiveYearSavings
  };
}

function computeComparisonCurve(options = {}) {
  const cfg = normalizeConfig(options);
  const points = [];
  for (let g = CHART_MIN_EUR; g <= CHART_MAX_EUR; g += CHART_STEP_EUR) {
    const ev = evaluateImpatriati(g, cfg);
    points.push({
      gross: g,
      impatriatiNet: ev.impatriati.netAnnual,
      ordinaryNet: ev.ordinary.netAnnual,
      savings: ev.annualSavings
    });
  }
  return {
    points,
    capGross: IMPATRIATI_CAP_EUR
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    IMPATRIATI_CAP_EUR,
    INPS_CEILING_EUR,
    CHART_MIN_EUR,
    CHART_MAX_EUR,
    GROSS_PRESETS,
    REGION_RATES,
    normalizeConfig,
    calculateInps,
    evaluateImpatriati,
    computeComparisonCurve
  };
}
