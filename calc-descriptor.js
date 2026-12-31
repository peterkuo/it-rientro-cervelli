'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "it-rientro-cervelli",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "C"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "IT",
    "jurisdiction": "Italy — Agenzia delle Entrate & INPS",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Agenzia delle Entrate (D.Lgs. 209/2023 Art. 5 & Legge di Bilancio 2026 IRPEF) / INPS (Circolari n. 6 & n. 8 del 2026)",
    "officialUrl": "https://www.agenziaentrate.gov.it/portale/web/guest/lavoratori-rimpatriati-che-cos-%25c3%25a8-cittadini",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Rome",
    "sources": [
      "Agenzia delle Entrate — Nuovo regime agevolativo per i lavoratori impatriati (D.Lgs. n. 209/2023 Art. 5: 50% standard / 60% minor child exemption, €600,000 annual cap, 5 years, 3/6/7 prior foreign tax years, 4-year Italian residency commitment).",
      "Legge di Bilancio 2026 — IRPEF 3-bracket schedule: 23% up to €28,000, 33% from €28,001 to €50,000 (reduced from 35%), 43% above €50,000; Art. 13 TUIR work tax deductions.",
      "INPS Circolare n. 6 (30 Jan 2026) & Circolare n. 8 (3 Feb 2026) — 2026 massimale contributivo €122,295.00, employee 1% IVS additional rate threshold €56,224.00 (9.19% / 10.19%), Gestione Separata professionisti senza cassa 26.07%."
    ],
    "exclusions": [
      "Excludes Art. 13 co. 1-bis €65 micro-bonus, taglio del cuneo fiscale credits, >€200k detrazioni sterilization, and pre-1996 uncapped INPS regimes.",
      "Regional and municipal addizionali IRPEF use representative combined rates (Lombardy 2.50%, Lazio 4.20%, Italy average 2.20%)."
    ],
    "assumptions": [
      "All EUR amounts are computed in exact integer cents (€1.00 = 100 cents; zero IEEE-754 floats) with HALF_UP rounding per step.",
      "INPS contributions are levied on 100% of gross income before applying Impatriati IRPEF relief; the €600,000 cap applies to eligible income net of INPS."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "it-rientro-cervelli-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "it2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "grossIncomeEur",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "85000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "workType",
      "type": "enum",
      "options": [
        "employee",
        "freelance"
      ],
      "default": "employee",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasMinorChild",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "employerRelation",
      "type": "enum",
      "options": [
        "new_employer",
        "same_group_new_it",
        "same_group_prior_it"
      ],
      "default": "new_employer",
      "privacy": "private",
      "required": true
    },
    {
      "id": "yearsAbroadPrior",
      "type": "integer",
      "min": "0",
      "max": "50",
      "default": "3",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "region",
      "type": "enum",
      "options": [
        "lombardy",
        "lazio",
        "avg"
      ],
      "default": "lombardy",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "it2026": {
      "zero": "0",
      "one": "1",
      "five": "5",
      "twelve": "12",
      "fifty": "50",
      "sixty": "60",
      "hundred": "100",
      "tenThousand": "10000",
      "impatriatiCapCents": "60000000",
      "empInpsTiers": [
        {
          "upTo": "5622400",
          "rateNum": "919"
        },
        {
          "upTo": "12229500",
          "rateNum": "1019"
        },
        {
          "upTo": null,
          "rateNum": "0"
        }
      ],
      "gsInpsTiers": [
        {
          "upTo": "12229500",
          "rateNum": "2607"
        },
        {
          "upTo": null,
          "rateNum": "0"
        }
      ],
      "irpef2026Tiers": [
        {
          "upTo": "2800000",
          "rateNum": "2300"
        },
        {
          "upTo": "5000000",
          "rateNum": "3300"
        },
        {
          "upTo": null,
          "rateNum": "4300"
        }
      ],
      "empDedTier1Limit": "1500000",
      "empDedTier2Limit": "2800000",
      "empDedTier3Limit": "5000000",
      "empDedTier1Val": "195500",
      "empDedBase": "191000",
      "empDedAdd": "119000",
      "empDedDen2": "1300000",
      "empDedDen3": "2200000",
      "freeDedTier1Limit": "550000",
      "freeDedTier2Limit": "2800000",
      "freeDedTier3Limit": "5000000",
      "freeDedTier1Val": "126500",
      "freeDedBase": "50000",
      "freeDedAdd": "76500",
      "freeDedDen2": "2250000",
      "freeDedDen3": "2200000",
      "validWorkTypeTable": {
        "employee": "1",
        "freelance": "1"
      },
      "isFreelanceTable": {
        "employee": "0",
        "freelance": "1"
      },
      "validMinorChildTable": {
        "false": "1",
        "true": "1"
      },
      "isMinorChildTable": {
        "false": "0",
        "true": "1"
      },
      "minYearsTable": {
        "new_employer": "3",
        "same_group_new_it": "6",
        "same_group_prior_it": "7"
      },
      "regionBpsTable": {
        "lombardy": "250",
        "lazio": "420",
        "avg": "220"
      }
    }
  },
  "nodes": [
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.grossIncomeEur"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "grossIncomeEur"
    },
    {
      "id": "guardYears",
      "op": "round.clamp",
      "args": [
        "$in.yearsAbroadPrior"
      ],
      "hardMin": "0",
      "hardMax": "50",
      "errorField": "yearsAbroadPrior"
    },
    {
      "id": "workTypeValid",
      "op": "lookup.exact",
      "args": [
        "$p.validWorkTypeTable",
        "$in.workType"
      ]
    },
    {
      "id": "guardWorkType",
      "op": "round.clamp",
      "args": [
        "$n.workTypeValid"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "workType"
    },
    {
      "id": "minorChildValid",
      "op": "lookup.exact",
      "args": [
        "$p.validMinorChildTable",
        "$in.hasMinorChild"
      ]
    },
    {
      "id": "guardMinorChild",
      "op": "round.clamp",
      "args": [
        "$n.minorChildValid"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasMinorChild"
    },
    {
      "id": "minYearsRequired",
      "op": "lookup.exact",
      "args": [
        "$p.minYearsTable",
        "$in.employerRelation"
      ],
      "errorField": "employerRelation"
    },
    {
      "id": "guardEmployerRel",
      "op": "round.clamp",
      "args": [
        "$n.minYearsRequired"
      ],
      "hardMin": "3",
      "hardMax": "7",
      "errorField": "employerRelation"
    },
    {
      "id": "regionBps",
      "op": "lookup.exact",
      "args": [
        "$p.regionBpsTable",
        "$in.region"
      ],
      "errorField": "region"
    },
    {
      "id": "guardRegion",
      "op": "round.clamp",
      "args": [
        "$n.regionBps"
      ],
      "hardMin": "1",
      "hardMax": "10000",
      "errorField": "region"
    },
    {
      "id": "isFreelanceNum",
      "op": "lookup.exact",
      "args": [
        "$p.isFreelanceTable",
        "$in.workType"
      ],
      "requires": [
        "$n.guardWorkType",
        "$n.guardGross",
        "$n.guardYears",
        "$n.guardMinorChild",
        "$n.guardEmployerRel",
        "$n.guardRegion"
      ]
    },
    {
      "id": "isFreelanceBool",
      "op": "logic.eq",
      "args": [
        "$n.isFreelanceNum",
        "$p.one"
      ]
    },
    {
      "id": "isMinorChildNum",
      "op": "lookup.exact",
      "args": [
        "$p.isMinorChildTable",
        "$in.hasMinorChild"
      ],
      "requires": [
        "$n.guardMinorChild"
      ]
    },
    {
      "id": "isMinorChildBool",
      "op": "logic.eq",
      "args": [
        "$n.isMinorChildNum",
        "$p.one"
      ]
    },
    {
      "id": "inpsEmpRaw",
      "op": "tier.progressive",
      "args": [
        "$n.guardGross",
        "$p.empInpsTiers"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier"
    },
    {
      "id": "inpsGsRaw",
      "op": "tier.progressive",
      "args": [
        "$n.guardGross",
        "$p.gsInpsTiers"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier"
    },
    {
      "id": "inpsEur",
      "op": "logic.if",
      "args": [
        "$n.isFreelanceBool",
        "$n.inpsGsRaw",
        "$n.inpsEmpRaw"
      ]
    },
    {
      "id": "eligibleIncomeRaw",
      "op": "math.sub",
      "args": [
        "$n.guardGross",
        "$n.inpsEur"
      ]
    },
    {
      "id": "eligibleIncomeEur",
      "op": "math.max",
      "args": [
        "$n.eligibleIncomeRaw",
        "$p.zero"
      ]
    },
    {
      "id": "eligible",
      "op": "logic.gte",
      "args": [
        "$n.guardYears",
        "$n.guardEmployerRel"
      ]
    },
    {
      "id": "eligibleRatePct",
      "op": "logic.if",
      "args": [
        "$n.isMinorChildBool",
        "$p.sixty",
        "$p.fifty"
      ]
    },
    {
      "id": "exemptRatePctRaw",
      "op": "logic.if",
      "args": [
        "$n.eligible",
        "$n.eligibleRatePct",
        "$p.zero"
      ]
    },
    {
      "id": "exemptRatePct",
      "op": "math.add",
      "args": [
        "$n.exemptRatePctRaw",
        "$p.zero"
      ]
    },
    {
      "id": "cappedEligibleBaseEur",
      "op": "math.min",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.impatriatiCapCents"
      ]
    },
    {
      "id": "excessAboveCapRaw",
      "op": "math.sub",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.impatriatiCapCents"
      ]
    },
    {
      "id": "excessAboveCapEur",
      "op": "math.max",
      "args": [
        "$n.excessAboveCapRaw",
        "$p.zero"
      ]
    },
    {
      "id": "capExceeded",
      "op": "logic.gt",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.impatriatiCapCents"
      ]
    },
    {
      "id": "exemptAmountEur",
      "op": "math.mulDivRound",
      "args": [
        "$n.cappedEligibleBaseEur",
        "$n.exemptRatePct",
        "$p.hundred"
      ]
    },
    {
      "id": "taxableImpatriatiEur",
      "op": "math.sub",
      "args": [
        "$n.eligibleIncomeEur",
        "$n.exemptAmountEur"
      ]
    },
    {
      "id": "impGrossIrpef",
      "op": "tier.progressive",
      "args": [
        "$n.taxableImpatriatiEur",
        "$p.irpef2026Tiers"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier"
    },
    {
      "id": "impTaxPos",
      "op": "logic.gt",
      "args": [
        "$n.taxableImpatriatiEur",
        "$p.zero"
      ]
    },
    {
      "id": "impEmpLe15",
      "op": "logic.lte",
      "args": [
        "$n.taxableImpatriatiEur",
        "$p.empDedTier1Limit"
      ]
    },
    {
      "id": "impEmpLe28",
      "op": "logic.lte",
      "args": [
        "$n.taxableImpatriatiEur",
        "$p.empDedTier2Limit"
      ]
    },
    {
      "id": "impEmpLe50",
      "op": "logic.lte",
      "args": [
        "$n.taxableImpatriatiEur",
        "$p.empDedTier3Limit"
      ]
    },
    {
      "id": "impEmpDiff28",
      "op": "math.sub",
      "args": [
        "$p.empDedTier2Limit",
        "$n.taxableImpatriatiEur"
      ]
    },
    {
      "id": "impEmpDiff28Pos",
      "op": "math.max",
      "args": [
        "$n.impEmpDiff28",
        "$p.zero"
      ]
    },
    {
      "id": "impEmpDed2Var",
      "op": "math.mulDivRound",
      "args": [
        "$p.empDedAdd",
        "$n.impEmpDiff28Pos",
        "$p.empDedDen2"
      ]
    },
    {
      "id": "impEmpDed2",
      "op": "math.add",
      "args": [
        "$p.empDedBase",
        "$n.impEmpDed2Var"
      ]
    },
    {
      "id": "impEmpDiff50",
      "op": "math.sub",
      "args": [
        "$p.empDedTier3Limit",
        "$n.taxableImpatriatiEur"
      ]
    },
    {
      "id": "impEmpDiff50Pos",
      "op": "math.max",
      "args": [
        "$n.impEmpDiff50",
        "$p.zero"
      ]
    },
    {
      "id": "impEmpDed3",
      "op": "math.mulDivRound",
      "args": [
        "$p.empDedBase",
        "$n.impEmpDiff50Pos",
        "$p.empDedDen3"
      ]
    },
    {
      "id": "impEmpDedB3",
      "op": "logic.if",
      "args": [
        "$n.impEmpLe50",
        "$n.impEmpDed3",
        "$p.zero"
      ]
    },
    {
      "id": "impEmpDedB2",
      "op": "logic.if",
      "args": [
        "$n.impEmpLe28",
        "$n.impEmpDed2",
        "$n.impEmpDedB3"
      ]
    },
    {
      "id": "impEmpDedB1",
      "op": "logic.if",
      "args": [
        "$n.impEmpLe15",
        "$p.empDedTier1Val",
        "$n.impEmpDedB2"
      ]
    },
    {
      "id": "impEmpDed",
      "op": "logic.if",
      "args": [
        "$n.impTaxPos",
        "$n.impEmpDedB1",
        "$p.zero"
      ]
    },
    {
      "id": "impFreeLe55",
      "op": "logic.lte",
      "args": [
        "$n.taxableImpatriatiEur",
        "$p.freeDedTier1Limit"
      ]
    },
    {
      "id": "impFreeDed2Var",
      "op": "math.mulDivRound",
      "args": [
        "$p.freeDedAdd",
        "$n.impEmpDiff28Pos",
        "$p.freeDedDen2"
      ]
    },
    {
      "id": "impFreeDed2",
      "op": "math.add",
      "args": [
        "$p.freeDedBase",
        "$n.impFreeDed2Var"
      ]
    },
    {
      "id": "impFreeDed3",
      "op": "math.mulDivRound",
      "args": [
        "$p.freeDedBase",
        "$n.impEmpDiff50Pos",
        "$p.freeDedDen3"
      ]
    },
    {
      "id": "impFreeDedB3",
      "op": "logic.if",
      "args": [
        "$n.impEmpLe50",
        "$n.impFreeDed3",
        "$p.zero"
      ]
    },
    {
      "id": "impFreeDedB2",
      "op": "logic.if",
      "args": [
        "$n.impEmpLe28",
        "$n.impFreeDed2",
        "$n.impFreeDedB3"
      ]
    },
    {
      "id": "impFreeDedB1",
      "op": "logic.if",
      "args": [
        "$n.impFreeLe55",
        "$p.freeDedTier1Val",
        "$n.impFreeDedB2"
      ]
    },
    {
      "id": "impFreeDed",
      "op": "logic.if",
      "args": [
        "$n.impTaxPos",
        "$n.impFreeDedB1",
        "$p.zero"
      ]
    },
    {
      "id": "impDetrazione",
      "op": "logic.if",
      "args": [
        "$n.isFreelanceBool",
        "$n.impFreeDed",
        "$n.impEmpDed"
      ]
    },
    {
      "id": "impIrpefSub",
      "op": "math.sub",
      "args": [
        "$n.impGrossIrpef",
        "$n.impDetrazione"
      ]
    },
    {
      "id": "irpefImpatriatiEur",
      "op": "math.max",
      "args": [
        "$n.impIrpefSub",
        "$p.zero"
      ]
    },
    {
      "id": "impIrpefPos",
      "op": "logic.gt",
      "args": [
        "$n.irpefImpatriatiEur",
        "$p.zero"
      ]
    },
    {
      "id": "impLocalRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableImpatriatiEur",
        "$n.guardRegion",
        "$p.tenThousand"
      ]
    },
    {
      "id": "localTaxImpatriatiRaw",
      "op": "logic.if",
      "args": [
        "$n.impIrpefPos",
        "$n.impLocalRaw",
        "$p.zero"
      ]
    },
    {
      "id": "localTaxImpatriatiEur",
      "op": "math.add",
      "args": [
        "$n.localTaxImpatriatiRaw",
        "$p.zero"
      ]
    },
    {
      "id": "totalTaxImpatriatiEur",
      "op": "math.add",
      "args": [
        "$n.irpefImpatriatiEur",
        "$n.localTaxImpatriatiEur"
      ]
    },
    {
      "id": "totalDedImpEur",
      "op": "math.add",
      "args": [
        "$n.inpsEur",
        "$n.totalTaxImpatriatiEur"
      ]
    },
    {
      "id": "netAnnualImpRaw",
      "op": "math.sub",
      "args": [
        "$n.guardGross",
        "$n.totalDedImpEur"
      ]
    },
    {
      "id": "netAnnualImpatriatiEur",
      "op": "math.max",
      "args": [
        "$n.netAnnualImpRaw",
        "$p.zero"
      ]
    },
    {
      "id": "netMonthlyImpatriatiEur",
      "op": "math.divRound",
      "args": [
        "$n.netAnnualImpatriatiEur",
        "$p.twelve"
      ]
    },
    {
      "id": "grossPos",
      "op": "logic.gt",
      "args": [
        "$n.guardGross",
        "$p.zero"
      ]
    },
    {
      "id": "grossSafeDen",
      "op": "logic.if",
      "args": [
        "$n.grossPos",
        "$n.guardGross",
        "$p.one"
      ]
    },
    {
      "id": "effRateImpRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalDedImpEur",
        "$p.tenThousand",
        "$n.grossSafeDen"
      ]
    },
    {
      "id": "effectiveRateImpatriatiRaw",
      "op": "logic.if",
      "args": [
        "$n.grossPos",
        "$n.effRateImpRaw",
        "$p.zero"
      ]
    },
    {
      "id": "effectiveRateImpatriatiBps",
      "op": "math.add",
      "args": [
        "$n.effectiveRateImpatriatiRaw",
        "$p.zero"
      ]
    },
    {
      "id": "ordGrossIrpef",
      "op": "tier.progressive",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.irpef2026Tiers"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier"
    },
    {
      "id": "ordTaxPos",
      "op": "logic.gt",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.zero"
      ]
    },
    {
      "id": "ordEmpLe15",
      "op": "logic.lte",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.empDedTier1Limit"
      ]
    },
    {
      "id": "ordEmpLe28",
      "op": "logic.lte",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.empDedTier2Limit"
      ]
    },
    {
      "id": "ordEmpLe50",
      "op": "logic.lte",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.empDedTier3Limit"
      ]
    },
    {
      "id": "ordEmpDiff28",
      "op": "math.sub",
      "args": [
        "$p.empDedTier2Limit",
        "$n.eligibleIncomeEur"
      ]
    },
    {
      "id": "ordEmpDiff28Pos",
      "op": "math.max",
      "args": [
        "$n.ordEmpDiff28",
        "$p.zero"
      ]
    },
    {
      "id": "ordEmpDed2Var",
      "op": "math.mulDivRound",
      "args": [
        "$p.empDedAdd",
        "$n.ordEmpDiff28Pos",
        "$p.empDedDen2"
      ]
    },
    {
      "id": "ordEmpDed2",
      "op": "math.add",
      "args": [
        "$p.empDedBase",
        "$n.ordEmpDed2Var"
      ]
    },
    {
      "id": "ordEmpDiff50",
      "op": "math.sub",
      "args": [
        "$p.empDedTier3Limit",
        "$n.eligibleIncomeEur"
      ]
    },
    {
      "id": "ordEmpDiff50Pos",
      "op": "math.max",
      "args": [
        "$n.ordEmpDiff50",
        "$p.zero"
      ]
    },
    {
      "id": "ordEmpDed3",
      "op": "math.mulDivRound",
      "args": [
        "$p.empDedBase",
        "$n.ordEmpDiff50Pos",
        "$p.empDedDen3"
      ]
    },
    {
      "id": "ordEmpDedB3",
      "op": "logic.if",
      "args": [
        "$n.ordEmpLe50",
        "$n.ordEmpDed3",
        "$p.zero"
      ]
    },
    {
      "id": "ordEmpDedB2",
      "op": "logic.if",
      "args": [
        "$n.ordEmpLe28",
        "$n.ordEmpDed2",
        "$n.ordEmpDedB3"
      ]
    },
    {
      "id": "ordEmpDedB1",
      "op": "logic.if",
      "args": [
        "$n.ordEmpLe15",
        "$p.empDedTier1Val",
        "$n.ordEmpDedB2"
      ]
    },
    {
      "id": "ordEmpDed",
      "op": "logic.if",
      "args": [
        "$n.ordTaxPos",
        "$n.ordEmpDedB1",
        "$p.zero"
      ]
    },
    {
      "id": "ordFreeLe55",
      "op": "logic.lte",
      "args": [
        "$n.eligibleIncomeEur",
        "$p.freeDedTier1Limit"
      ]
    },
    {
      "id": "ordFreeDed2Var",
      "op": "math.mulDivRound",
      "args": [
        "$p.freeDedAdd",
        "$n.ordEmpDiff28Pos",
        "$p.freeDedDen2"
      ]
    },
    {
      "id": "ordFreeDed2",
      "op": "math.add",
      "args": [
        "$p.freeDedBase",
        "$n.ordFreeDed2Var"
      ]
    },
    {
      "id": "ordFreeDed3",
      "op": "math.mulDivRound",
      "args": [
        "$p.freeDedBase",
        "$n.ordEmpDiff50Pos",
        "$p.freeDedDen3"
      ]
    },
    {
      "id": "ordFreeDedB3",
      "op": "logic.if",
      "args": [
        "$n.ordEmpLe50",
        "$n.ordFreeDed3",
        "$p.zero"
      ]
    },
    {
      "id": "ordFreeDedB2",
      "op": "logic.if",
      "args": [
        "$n.ordEmpLe28",
        "$n.ordFreeDed2",
        "$n.ordFreeDedB3"
      ]
    },
    {
      "id": "ordFreeDedB1",
      "op": "logic.if",
      "args": [
        "$n.ordFreeLe55",
        "$p.freeDedTier1Val",
        "$n.ordFreeDedB2"
      ]
    },
    {
      "id": "ordFreeDed",
      "op": "logic.if",
      "args": [
        "$n.ordTaxPos",
        "$n.ordFreeDedB1",
        "$p.zero"
      ]
    },
    {
      "id": "ordDetrazione",
      "op": "logic.if",
      "args": [
        "$n.isFreelanceBool",
        "$n.ordFreeDed",
        "$n.ordEmpDed"
      ]
    },
    {
      "id": "ordIrpefSub",
      "op": "math.sub",
      "args": [
        "$n.ordGrossIrpef",
        "$n.ordDetrazione"
      ]
    },
    {
      "id": "irpefOrdinaryEur",
      "op": "math.max",
      "args": [
        "$n.ordIrpefSub",
        "$p.zero"
      ]
    },
    {
      "id": "ordIrpefPos",
      "op": "logic.gt",
      "args": [
        "$n.irpefOrdinaryEur",
        "$p.zero"
      ]
    },
    {
      "id": "ordLocalRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.eligibleIncomeEur",
        "$n.guardRegion",
        "$p.tenThousand"
      ]
    },
    {
      "id": "localTaxOrdinaryRaw",
      "op": "logic.if",
      "args": [
        "$n.ordIrpefPos",
        "$n.ordLocalRaw",
        "$p.zero"
      ]
    },
    {
      "id": "localTaxOrdinaryEur",
      "op": "math.add",
      "args": [
        "$n.localTaxOrdinaryRaw",
        "$p.zero"
      ]
    },
    {
      "id": "totalTaxOrdinaryEur",
      "op": "math.add",
      "args": [
        "$n.irpefOrdinaryEur",
        "$n.localTaxOrdinaryEur"
      ]
    },
    {
      "id": "totalDedOrdEur",
      "op": "math.add",
      "args": [
        "$n.inpsEur",
        "$n.totalTaxOrdinaryEur"
      ]
    },
    {
      "id": "netAnnualOrdRaw",
      "op": "math.sub",
      "args": [
        "$n.guardGross",
        "$n.totalDedOrdEur"
      ]
    },
    {
      "id": "netAnnualOrdinaryEur",
      "op": "math.max",
      "args": [
        "$n.netAnnualOrdRaw",
        "$p.zero"
      ]
    },
    {
      "id": "annualSavingsRaw",
      "op": "math.sub",
      "args": [
        "$n.netAnnualImpatriatiEur",
        "$n.netAnnualOrdinaryEur"
      ]
    },
    {
      "id": "annualSavingsEur",
      "op": "math.max",
      "args": [
        "$n.annualSavingsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "fiveYearSavingsEur",
      "op": "math.mul",
      "args": [
        "$n.annualSavingsEur",
        "$p.five"
      ]
    }
  ],
  "outputs": [
    {
      "id": "inpsEur",
      "ref": "$n.inpsEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "eligibleIncomeEur",
      "ref": "$n.eligibleIncomeEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "minYearsRequired",
      "ref": "$n.guardEmployerRel",
      "type": "integer",
      "primary": false
    },
    {
      "id": "eligible",
      "ref": "$n.eligible",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "exemptRatePct",
      "ref": "$n.exemptRatePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "cappedEligibleBaseEur",
      "ref": "$n.cappedEligibleBaseEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "excessAboveCapEur",
      "ref": "$n.excessAboveCapEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "capExceeded",
      "ref": "$n.capExceeded",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "exemptAmountEur",
      "ref": "$n.exemptAmountEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "taxableImpatriatiEur",
      "ref": "$n.taxableImpatriatiEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "irpefImpatriatiEur",
      "ref": "$n.irpefImpatriatiEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "localTaxImpatriatiEur",
      "ref": "$n.localTaxImpatriatiEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalTaxImpatriatiEur",
      "ref": "$n.totalTaxImpatriatiEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "netAnnualImpatriatiEur",
      "ref": "$n.netAnnualImpatriatiEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "netMonthlyImpatriatiEur",
      "ref": "$n.netMonthlyImpatriatiEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveRateImpatriatiBps",
      "ref": "$n.effectiveRateImpatriatiBps",
      "type": "integer",
      "primary": false
    },
    {
      "id": "irpefOrdinaryEur",
      "ref": "$n.irpefOrdinaryEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "localTaxOrdinaryEur",
      "ref": "$n.localTaxOrdinaryEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalTaxOrdinaryEur",
      "ref": "$n.totalTaxOrdinaryEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "netAnnualOrdinaryEur",
      "ref": "$n.netAnnualOrdinaryEur",
      "type": "money",
      "primary": false
    },
    {
      "id": "annualSavingsEur",
      "ref": "$n.annualSavingsEur",
      "type": "money",
      "primary": true
    },
    {
      "id": "fiveYearSavingsEur",
      "ref": "$n.fiveYearSavingsEur",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
