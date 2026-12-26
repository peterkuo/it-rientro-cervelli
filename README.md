# IT Impatriati Tax Regime (`it-rientro-cervelli`)

**Planned Live URL**: `https://peterkuo.github.io/it-rientro-cervelli/` · **Public Directory**: `https://peterkuo.github.io/webApps/`

A 100% client-side, offline-capable net income estimator for Italy's **2024+ Nuovo Regime Impatriati** (`D.Lgs. 209/2023`, Art. 5 — `IT` region only). Estimates annual & monthly net take-home pay, 5-year tax savings vs. ordinary Italian taxation, and the €600,000 statutory cap inflection.

> **Disclaimer**: Local estimate only (Italy 2025–2026 D.Lgs. 209/2023 model). Not official tax, legal, or financial advice. Always confirm individual eligibility and filings with an Italian Dottore Commercialista.

## Features

- **50% / 60% Exemption & €600k Cap**: Toggle standard 50% exemption or 60% exemption (with at least one minor child), with full-taxation treatment on net-of-INPS income above the €600,000 annual cap.
- **Prior Foreign Residency Rules**: Check eligibility across standard 3+ years abroad (new employer), 6+ years (same corporate group, new to Italy), 7+ years (same corporate group, previously employed in Italy), or <3 years (ineligible).
- **2025–2026 IRPEF & INPS Breakdown**: Models the 3-bracket IRPEF (23% / 35% / 43%), Art. 13 TUIR deductions on the reduced taxable base, regional/municipal addizionali presets (Milan / Lombardy, Rome / Lazio, National average), and full-gross INPS (Employee 9.19%/10.19% or Gestione Separata 26.07% up to the €120,607 post-1995 massimale).
- **Interactive Net Curve (€30k–€750k)**: Pure inline SVG comparing Impatriati vs. Ordinary net income with an interactive gross inspector and one-tap share/copy summary.
- **100% Local & Offline**: Preferences and inputs stay in browser `localStorage` on your device. Zero runtime CDN dependencies.
- **Languages**: Beta release supports Italian (`it`) and English (`en`) UI per `(A)`-class region-specific rules (`IT`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/it-rientro-cervelli/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
