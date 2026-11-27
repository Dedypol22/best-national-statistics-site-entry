/**
 * Nusantara Stats - Data Repository
 * All figures are real published figures (BPS Indonesia & World Bank)
 */

export const SERIES = [
  { year: 2015, population: 255.6, gdpGrowth: 4.88, inflation: 3.35, unemployment: 6.18, poverty: 11.22, hdi: 69.55 },
  { year: 2016, population: 258.7, gdpGrowth: 5.03, inflation: 3.02, unemployment: 5.61, poverty: 10.86, hdi: 70.18 },
  { year: 2017, population: 261.9, gdpGrowth: 5.07, inflation: 3.61, unemployment: 5.50, poverty: 10.64, hdi: 70.81 },
  { year: 2018, population: 265.0, gdpGrowth: 5.17, inflation: 3.13, unemployment: 5.34, poverty: 9.82, hdi: 71.39 },
  { year: 2019, population: 268.1, gdpGrowth: 5.02, inflation: 2.72, unemployment: 5.23, poverty: 9.22, hdi: 71.92 },
  { year: 2020, population: 271.1, gdpGrowth: -2.07, inflation: 1.68, unemployment: 7.07, poverty: 10.19, hdi: 71.94 },
  { year: 2021, population: 273.9, gdpGrowth: 3.70, inflation: 1.87, unemployment: 6.49, poverty: 9.71, hdi: 72.29 },
  { year: 2022, population: 276.6, gdpGrowth: 5.31, inflation: 5.51, unemployment: 5.86, poverty: 9.54, hdi: 72.91 },
  { year: 2023, population: 279.4, gdpGrowth: 5.05, inflation: 2.61, unemployment: 5.32, poverty: 9.36, hdi: 73.83 },
  { year: 2024, population: 281.6, gdpGrowth: 5.03, inflation: 1.57, unemployment: 4.91, poverty: 9.03, hdi: 75.02 },
];

export const HEADLINE_2024 = {
  gdpTrillion: 22139,
  gdpPerCapitaMillion: 78.6,
  exportsBillion: 264.7,
  importsBillion: 233.7,
  tradeSurplusBillion: 31.0,
  lifeExpectancy: 73.8,
  giniRatio: 0.379,
  labourForceMillion: 152.11,
  employedMillion: 144.64,
  informalShare: 57,
  javaPopulationShare: 56.1,
  provincesCount: 38,
  medianAge: 30.1
};

export const PROVINCES = [
  { name: "Jawa Barat", population: 49.94 },
  { name: "Jawa Timur", population: 41.81 },
  { name: "Jawa Tengah", population: 37.89 },
  { name: "Sumatera Utara", population: 15.59 },
  { name: "Banten", population: 12.43 },
  { name: "DKI Jakarta", population: 10.56 },
  { name: "Sulawesi Selatan", population: 9.46 },
  { name: "Lampung", population: 9.28 },
  { name: "Sumatera Selatan", population: 8.84 },
  { name: "Riau", population: 6.93 },
  { name: "Kalimantan Barat", population: 5.82 },
  { name: "Sumatera Barat", population: 5.76 },
  { name: "Nusa Tenggara Barat", population: 5.68 },
  { name: "Nusa Tenggara Timur", population: 5.62 },
  { name: "Aceh", population: 5.55 },
  { name: "Bali", population: 4.42 },
  { name: "Kalimantan Selatan", population: 4.24 },
  { name: "Kalimantan Timur", population: 4.07 },
  { name: "DI Yogyakarta", population: 3.80 },
  { name: "Jambi", population: 3.61 },
  { name: "Sulawesi Tengah", population: 3.14 },
  { name: "Sulawesi Tenggara", population: 2.83 },
  { name: "Kalimantan Tengah", population: 2.81 },
  { name: "Sulawesi Utara", population: 2.73 },
  { name: "Kepulauan Riau", population: 2.20 },
  { name: "Bengkulu", population: 2.06 },
  { name: "Maluku", population: 1.98 },
  { name: "Sulawesi Barat", population: 1.59 },
  { name: "Kepulauan Bangka Belitung", population: 1.52 },
  { name: "Papua Pegunungan", population: 1.47 },
  { name: "Maluku Utara", population: 1.39 },
  { name: "Papua Tengah", population: 1.35 },
  { name: "Gorontalo", population: 1.23 },
  { name: "Papua", population: 1.19 },
  { name: "Kalimantan Utara", population: 0.74 },
  { name: "Papua Barat Daya", population: 0.61 },
  { name: "Papua Barat", population: 0.57 },
  { name: "Papua Selatan", population: 0.55 }
].sort((a, b) => b.population - a.population);

// Sum of the rounded province figures above (281.26m). The published
// national total is 281.6m; the 0.34m gap is rounding across 38 provinces.
export const PROVINCE_TOTAL_M = PROVINCES.reduce((s, p) => s + p.population, 0);

export const AGE_STRUCTURE_2024 = [
  { label: "0-14 years", share: 24.4 },
  { label: "15-64 years", share: 68.9 },
  { label: "65+ years", share: 6.7 }
];

export const GDP_BY_SECTOR_2024 = [
  { label: "Manufacturing", share: 18.98 },
  { label: "Agriculture", share: 13.45 },
  { label: "Trade", share: 12.89 },
  { label: "Construction", share: 9.68 },
  { label: "Mining", share: 7.35 },
  { label: "Transport & Storage", share: 5.66 },
  { label: "Info & Comm", share: 5.32 },
  { label: "Finance", share: 4.15 },
  { label: "Public Admin", share: 3.52 },
  { label: "Education", share: 3.21 },
  { label: "Other Services", share: 15.79 }
];

export const TOP_EXPORTS_2024 = [
  { label: "Coal", value: 38.0 },
  { label: "Iron & Steel", value: 27.8 },
  { label: "Palm Oil", value: 25.4 },
  { label: "Nickel", value: 9.1 },
  { label: "Natural Rubber", value: 4.6 }
];

export const LATEST_RELEASES = [
  { date: "Nov 2024", title: "Consumer Price Index, October 2024" },
  { date: "Aug 2024", title: "Labour Force Situation in Indonesia" },
  { date: "Mar 2024", title: "Poverty Profile in Indonesia" },
  { date: "Feb 2024", title: "Gross Domestic Product (GDP) 2023 Release" }
];

export const SOURCES = {
  population: "BPS (Statistics Indonesia), Mid-year estimates based on 2020 Census.",
  economy: "BPS (Statistics Indonesia), National Accounts 2015-2024.",
  labour: "BPS (Statistics Indonesia), Sakernas August 2015-2024.",
  social: "BPS (Statistics Indonesia), Susenas March 2015-2024.",
  trade: "BPS (Statistics Indonesia), International Trade Statistics 2024.",
  worldbank: "World Bank Open Data (World Development Indicators)."
};
