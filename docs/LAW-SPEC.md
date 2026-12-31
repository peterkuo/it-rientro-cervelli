# LAW-SPEC: Italy 2026 Rientro dei Cervelli / Impatriati Regime (D.Lgs. 209/2023 — 50% / 60% Exempt, €600k Cap) (`it-rientro-cervelli`)

## 1. Metadata & Effective Window
- **App Slug**: `it-rientro-cervelli`
- **Jurisdiction**: Italy (IT — Agenzia delle Entrate)
- **Statute / Scheme**: D.Lgs. 209/2023 Art. 5 (Effective 2024–2026) — 50% IRPEF Exemption (50% Taxable) Standard or 60% Exemption (40% Taxable) With Minor Child; Annual Income Cap €600,000 (Excess Taxed 100%); 5-Year Duration; Minimum 3 Prior Tax Years Abroad & 4-Year Italian Residency Commitment
- **Active Law Window**: `2024-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Agenzia delle Entrate (agenziaentrate.gov.it) | Nuovo regime agevolativo per i lavoratori impatriati (D.Lgs. n. 209/2023 — Esenzione 50 % / 60 % con figlio minore, tetto €600.000, 5 anni, impegno residenza 4 anni) | https://www.agenziaentrate.gov.it/portale/web/guest/lavoratori-rimpatriati-che-cos-%25c3%25a8-cittadini |
| S2 | Normattiva | Decreto Legislativo 27 dicembre 2023, n. 209 — Articolo 5 (Nuovo regime impatriati) | https://www.normattiva.it/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `eligibleIncomeEur` | number | `>= 0` | `80000` | Annual Italian employment or self-employment income (net of INPS) eligible for impatriati relief. |
| `hasMinorChild` | boolean | `true` \| `false` | `false` | `false`: `50%` exempt (`50%` taxable); `true`: `60%` exempt (`40%` taxable). |
| `yearsAbroadPrior` | integer | `>= 0` | `3` | Minimum `3` tax years non-resident (6 or 7 if returning to same employer/group). |

### 3.2 Core Statutory Constants (D.Lgs. 209/2023 Art. 5, S1, S2)
1. **Exemption Rate**: **`50%`** standard (`50%` taxable) or **`60%`** with minor child (`40%` taxable).
2. **Annual Cap**: **`€600,000`** — relief applies ONLY up to `€600,000`; income above `€600,000` is `100%` taxable.
3. **Residency Requirements**: `>= 3` prior tax years abroad (new employer); `>= 4` years subsequent Italian tax residency commitment.

### 3.3 Exact Calculation Algorithm
```text
eligible = (yearsAbroadPrior >= 3)
exemptRate = hasMinorChild ? 0.60 : 0.50
cappedIncome = min(eligibleIncomeEur, 600000)
exemptAmountEur = eligible ? round2(cappedIncome * exemptRate) : 0
taxableImpatriatiEur = round2(eligibleIncomeEur - exemptAmountEur)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Standard €80,000, no minor child, 3y abroad -> 50% exempt = €40,000 exempt, €40,000 taxable)**: `eligibleIncomeEur=80000, hasMinorChild=false, yearsAbroadPrior=3, exemptAmountEur=40000, taxableImpatriatiEur=40000` (S1).
2. **Case 2 (With minor child €80,000 -> 60% exempt = €48,000 exempt, €32,000 taxable)**: `eligibleIncomeEur=80000, hasMinorChild=true, yearsAbroadPrior=3, exemptAmountEur=48000, taxableImpatriatiEur=32000` (S1).
3. **Case 3 (At €600,000 cap, no minor child -> 50% = €300,000 exempt, €300,000 taxable)**: `eligibleIncomeEur=600000, hasMinorChild=false, yearsAbroadPrior=4, exemptAmountEur=300000, taxableImpatriatiEur=300000` (S1, S2).
4. **Case 4 (Above €600,000 cap: €700,000, no minor child -> exempt capped at €300,000 -> taxable €400,000)**: `eligibleIncomeEur=700000, hasMinorChild=false, yearsAbroadPrior=4, exemptAmountEur=300000, taxableImpatriatiEur=400000` (S1, S2).
5. **Case 5 (Only 2 years abroad < 3 -> ineligible, €0 exempt, €80,000 taxable)**: `eligibleIncomeEur=80000, yearsAbroadPrior=2, eligible=false, exemptAmountEur=0, taxableImpatriatiEur=80000` (S1).

## 5. Uncertainties & Open Questions
- **Runtime Audit (`OUTDATED_YEAR`, `HIGH`)**: D.Lgs. 209/2023 `50%`/`60%` relief, `€600k` cap, and `>= 3y` residency match all 5 spot checks, but `calc.js` hardcodes 2025 IRPEF `35%` (`23%`/`35%`/`43%`, missing 2026 `33%`) and 2025 INPS caps (`€120,607` ceiling, `€55,448` tier1, `26.07%` GS).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found D.Lgs. 209/2023 50%/60% relief and €600k cap match all 5 spot checks, but `calc.js` hardcodes 2025 IRPEF (35% 2nd tier) and 2025 INPS caps. | S1, S2 |
