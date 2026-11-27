# Nusantara Stats — Portal Statistik Nasional Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dedypol22/best-national-statistics-site-entry/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dedypol22/best-national-statistics-site-entry/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An independent national statistics portal for Indonesia with real published figures from BPS (Statistics Indonesia) and World Bank, covering 2015–2024.

## Features

- **Home Dashboard**: 6 KPI cards, population trend, GDP growth, top 5 provinces, latest releases
- **Population**: Interactive year-range chart, age structure, province rankings
- **Economy**: GDP growth / inflation / both toggle, sector share donut, trade figures, top exports
- **Provinces**: Searchable, sortable table of all 38 provinces with detail panel
- **Labour**: Metric toggle for unemployment / poverty / HDI, labour force cards, Gini, life expectancy
- **About**: Data sources, methodology, disclaimer

## Run Locally

```bash
# Serve the app
node serve.ts --port=8080
# Open http://127.0.0.1:8080/
```

## Screenshots

Four real renders of the site (see `shots.json`):

- `1-home.jpg` — home dashboard, desktop 1280×800
- `2-economy.jpg` — economy page with sector donut + legend, desktop 1280×800
- `3-provinces.jpg` — provinces table + detail panel, desktop 1280×800
- `4-home-phone.jpg` — home dashboard, phone 390×844

## Build for Submission

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# Output written to /tmp/out/ with app/, screenshots/, dossier.json
```

## Data Sources

All figures are real published data:
- BPS (Statistics Indonesia): Population, GDP, Inflation, Labour, Poverty, Trade
- World Bank: Supplementary development indicators
- Period: 2015–2024 (population mid-year estimates based on 2020 Census)

## License

MIT — see [LICENSE](LICENSE)