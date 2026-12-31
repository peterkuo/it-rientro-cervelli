# LAW-SPEC: Italy 2026 Rientro dei Cervelli / Nuovo Regime Impatriati (D.Lgs. 209/2023 Art. 5, 2026 IRPEF 23%/33%/43%, 2026 INPS Caps) (`it-rientro-cervelli`)

## 1. Metadata & Effective Window
- **App Slug**: `it-rientro-cervelli`
- **Jurisdiction**: Italy (IT — Agenzia delle Entrate / INPS)
- **Statute / Scheme**: D.Lgs. 209/2023 Art. 5 (Nuovo Regime Impatriati: 50% standard / 60% minor child IRPEF exemption up to €600,000/yr cap, 5-year duration, ≥3/6/7 prior tax years abroad, 4-year Italian residency commitment) combined with 2026 Legge di Bilancio IRPEF brackets (23% / 33% / 43%, Art. 13 TUIR deductions) and 2026 INPS social security ceilings (Circolare INPS n. 6/2026 & n. 8/2026: €122,295 massimale, €56,224 employee 1% IVS tier, 26.07% Gestione Separata)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); exact integer cents (`€1.00 = 100 cents`) with `HALF_UP` rounding per step.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Agenzia delle Entrate (agenziaentrate.gov.it) | Nuovo regime agevolativo per i lavoratori impatriati (D.Lgs. n. 209/2023 Art. 5 — Esenzione 50% / 60% con figlio minore, tetto €600.000, 5 anni, 3/6/7 anni estero, impegno residenza 4 anni) | https://www.agenziaentrate.gov.it/portale/web/guest/lavoratori-rimpatriati-che-cos-%25c3%25a8-cittadini |
| S2 | Normattiva | Decreto Legislativo 27 dicembre 2023, n. 209 — Articolo 5 (Nuovo regime impatriati) | https://www.normattiva.it/ |
| S3 | Agenzia delle Entrate / Legge di Bilancio 2026 | Aliquote e scaglioni IRPEF 2026 (23% fino a €28.000, 33% da €28.001 a €50.000, 43% oltre €50.000) e Detrazioni Art. 13 TUIR | https://www.agenziaentrate.gov.it/portale/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef |
| S4 | INPS (inps.it) | Circolare INPS n. 6 del 30 gennaio 2026 (Massimale contributivo €122.295,00; prima fascia retributiva 1% aggiuntivo €56.224,00) e Circolare INPS n. 8 del 3 febbraio 2026 (Gestione Separata 26,07%, massimale €122.295,00) | https://www.inps.it/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `grossIncomeEur` | money (EUR, 2dp) | `0.00`..`5000000.00` | `85000.00` | Annual gross Italian employment (RAL) or self-employment (P.IVA) income before INPS. Ungrouped, unsigned, ≤2 decimals. |
| `workType` | enum | `employee` \| `freelance` | `employee` | `employee` (Dipendente private sector: 9.19%/10.19% INPS) or `freelance` (P.IVA Gestione Separata: 26.07% INPS). |
| `hasMinorChild` | enum | `false` \| `true` | `false` | `false`: `50%` exempt (`50%` taxable); `true`: `60%` exempt (`40%` taxable) with minor child. |
| `employerRelation` | enum | `new_employer` \| `same_group_new_it` \| `same_group_prior_it` | `new_employer` | Minimum prior tax years abroad: `3` (new employer), `6` (same group, never employed in IT by group), `7` (same group, prior IT employment with group). |
| `yearsAbroadPrior` | integer | `0`..`50` | `3` | Completed prior tax years of foreign tax residency. Eligible iff `yearsAbroadPrior >= minYearsRequired`. |
| `region` | enum | `lombardy` \| `lazio` \| `avg` | `lombardy` | Combined regional + municipal addizionali IRPEF proxy: `lombardy` (2.50%), `lazio` (4.20%), `avg` (2.20%). |

### 3.2 Core Statutory Constants (2026, S1–S4)
1. **Impatriati Exemption Rate (D.Lgs. 209/2023 Art. 5, S1, S2)**: **`50%`** standard (`50%` taxable) or **`60%`** with minor child (`40%` taxable).
2. **Impatriati Annual Income Cap (S1, S2)**: **`€600,000.00`** applied to eligible income net of INPS; excess above `€600,000.00` is `100%` taxable.
3. **Prior Foreign Residency Requirement (S1, S2)**: `>= 3` tax years (new employer), `>= 6` tax years (same employer/group, new to IT), `>= 7` tax years (same employer/group, previously employed in IT by same group); `>= 4` subsequent tax years of Italian residency commitment.
4. **2026 INPS Contributions (Circolare INPS n. 6/2026 & n. 8/2026, S4)** — always levied on 100% of gross income (not reduced by Impatriati):
   - **Massimale contributivo (post-1995)**: **`€122,295.00`** (`12229500` cents)
   - **Employee (`employee`)**: `9.19%` up to **`€56,224.00`** (`5622400` cents), `10.19%` from `€56,224.01` to **`€122,295.00`**, `0%` above `€122,295.00`.
   - **Freelance (`freelance`, Gestione Separata senza cassa)**: `26.07%` up to **`€122,295.00`**, `0%` above `€122,295.00`.
5. **2026 IRPEF Progressive Brackets (Legge di Bilancio 2026, S3)**:
   - `€0.00` – `€28,000.00`: **`23%`**
   - `€28,000.01` – `€50,000.00`: **`33%`** *(reduced from 35% in 2025)*
   - Over `€50,000.00`: **`43%`**
6. **Art. 13 TUIR Base Work Tax Credit (`detrazione`, S3)** (applied on post-exemption taxable income `r`):
   - Employee: `r == 0 -> €0`; `0 < r <= €15,000 -> €1,955.00`; `€15,000 < r <= €28,000 -> €1,910 + €1,190 × (28,000 − r) / 13,000`; `€28,000 < r <= €50,000 -> €1,910 × (50,000 − r) / 22,000`; `r > €50,000 -> €0`.
   - Freelance: `r == 0 -> €0`; `0 < r <= €5,500 -> €1,265.00`; `€5,500 < r <= €28,000 -> €500 + €765 × (28,000 − r) / 22,500`; `€28,000 < r <= €50,000 -> €500 × (50,000 − r) / 22,000`; `r > €50,000 -> €0`.
7. **Regional + Municipal Surcharges (`Addizionali`)**: Applied to taxable income only when net IRPEF > €0 (`lombardy` 2.50%, `lazio` 4.20%, `avg` 2.20%).

### 3.3 Exact Calculation Algorithm
```text
inpsEur = progressiveTiers(grossIncomeEur, workType == 'employee' ? empInps2026 : gsInps2026)
eligibleIncomeEur = max(0, grossIncomeEur - inpsEur)
minYearsRequired = employerRelation == 'same_group_prior_it' ? 7 : (employerRelation == 'same_group_new_it' ? 6 : 3)
eligible = (yearsAbroadPrior >= minYearsRequired)
exemptRatePct = eligible ? (hasMinorChild ? 60 : 50) : 0
cappedEligibleBaseEur = min(eligibleIncomeEur, 600000.00)
excessAboveCapEur = max(0, eligibleIncomeEur - 600000.00)
exemptAmountEur = eligible ? roundHalfUp(cappedEligibleBaseEur * exemptRatePct / 100) : 0
taxableImpatriatiEur = eligibleIncomeEur - exemptAmountEur

// Both Impatriati (on taxableImpatriatiEur) and Ordinary (on eligibleIncomeEur):
irpef = max(0, progressiveIrpef2026(taxable) - art13Detrazione(taxable, workType))
localTax = irpef > 0 ? roundHalfUp(taxable * regionBps / 10000) : 0
totalTax = irpef + localTax
netAnnual = max(0, grossIncomeEur - inpsEur - totalTax)
annualSavingsEur = max(0, netAnnualImpatriatiEur - netAnnualOrdinaryEur)
fiveYearSavingsEur = annualSavingsEur * 5
```

## 4. Independent Ground-Truth Spot Checks (7 Cases)
1. **Case 1 (Standard employee €85,000 gross, no minor child, 3y abroad, Lombardy -> 50% exempt, 2026 INPS & 33% IRPEF)**: `grossIncomeEur=85000.00, inpsEur=8099.26` (`56224×9.19% + 28776×10.19% = 5166.99 + 2932.27`), `eligibleIncomeEur=76900.74`, `exemptAmountEur=38450.37`, `taxableImpatriatiEur=38450.37`, `irpefImpatriatiEur=8885.90` (`6440.00 + 3448.62 - 1002.72`), `localTaxImpatriatiEur=961.26`, `netAnnualImpatriatiEur=67053.58`, `irpefOrdinaryEur=25267.32`, `localTaxOrdinaryEur=1922.52`, `netAnnualOrdinaryEur=49710.90`, `annualSavingsEur=17342.68`, `fiveYearSavingsEur=86713.40` (S1, S3, S4).
2. **Case 2 (With minor child €85,000 gross, employee, 3y abroad, Lombardy -> 60% exempt)**: `eligibleIncomeEur=76900.74`, `exemptAmountEur=46140.44`, `taxableImpatriatiEur=30760.30`, `irpefImpatriatiEur=5680.54` (`6440.00 + 910.90 - 1670.36`), `localTaxImpatriatiEur=769.01`, `netAnnualImpatriatiEur=70451.19`, `annualSavingsEur=20740.29` (S1, S3, S4).
3. **Case 3 (At €600,000 eligible cap: employee gross €611,899.62 -> INPS capped at €11,899.62 -> eligible €600,000.00, 50% exempt)**: `inpsEur=11899.62`, `eligibleIncomeEur=600000.00`, `cappedEligibleBaseEur=600000.00`, `excessAboveCapEur=0.00`, `capExceeded=false`, `exemptAmountEur=300000.00`, `taxableImpatriatiEur=300000.00` (S1, S2, S4).
4. **Case 4 (Above €600,000 cap: employee gross €711,899.62 -> eligible €700,000.00, no minor child -> exempt capped at €300,000.00 -> taxable €400,000.00)**: `inpsEur=11899.62`, `eligibleIncomeEur=700000.00`, `cappedEligibleBaseEur=600000.00`, `excessAboveCapEur=100000.00`, `capExceeded=true`, `exemptAmountEur=300000.00`, `taxableImpatriatiEur=400000.00` (S1, S2, S4).
5. **Case 5 (Only 2 years abroad < 3 -> ineligible, €0 exempt, €0 savings)**: `grossIncomeEur=85000.00, yearsAbroadPrior=2, eligible=false, exemptRatePct=0, exemptAmountEur=0.00, taxableImpatriatiEur=76900.74, annualSavingsEur=0.00` (S1, S2).
6. **Case 6 (2026 IRPEF 33% middle bracket verification: €50,000 taxable employee)**: At `taxable=€50,000.00`, 2026 gross IRPEF is `€6,440.00 + €7,260.00 = €13,700.00` (vs €14,140.00 under 2025 35% rate; Art. 13 deduction is €0 at €50,000) (S3).
7. **Case 7 (2026 INPS Gestione Separata ceiling €122,295.00)**: `grossIncomeEur=150000.00, workType='freelance' -> inpsEur=31882.31` (`122295.00 × 26.07%`), `eligibleIncomeEur=118117.69` (S4).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `implementation-bug` | Independent R0 audit found D.Lgs. 209/2023 50%/60% relief and €600k cap match all 5 spot checks, but `calc.js` hardcodes 2025 IRPEF (35% 2nd tier) and 2025 INPS caps. | S1, S2 |
| 2026-12-31 | T1-URGENT #30 v1.2 Upgrade | `verified-enacted-in-force` | Upgraded to calculator-kit v1.2 single-source-of-truth DAG (`descriptor.json`), updated to 2026 IRPEF (23%/33%/43%) and 2026 INPS caps (€122,295 ceiling, €56,224 tier-1, 26.07% GS), verified with 34 independent hand-calculated Oracles. | S1, S2, S3, S4 |
