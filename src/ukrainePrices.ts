// World Bank Pink Sheet, 2 December 2026, Monthly Prices. Mean of monthly USD quotes.
// 2000–2025: full years. 2026: January–November. Keep precision for percentage calculations.
const book = "https://thedocs.worldbank.org/en/doc/b4ff84b2d5dc4d0963a5074102460cc1-0350012022/original/Commodity-Markets.pdf";
const sources = {
  energy: { title: "World Bank · Commodity Markets, Chapter 1", url: book },
  wheat: { title: "World Bank · Commodity Markets, Box 1.1", url: book },
  release: { title: "World Bank · The war in Ukraine and commodity markets", url: "https://www.worldbank.org/en/news/press-release/2022/04/26/food-and-energy-price-shocks-from-ukraine-war" },
  fert: { title: "World Bank · Fertilizer prices expected to remain higher for longer", url: "https://blogs.worldbank.org/en/opendata/fertilizer-prices-expected-remain-higher-longer" },
};

export const UKRAINE_PRICES = [
  {
    name: "Natural gas, Europe", unit: "($/mmbtu)",
    summary: "Europe relied heavily on Russian pipeline gas. After the invasion disrupted supplies, limited pipeline routes made it difficult to replace lost deliveries quickly.",
    source: sources.energy,
    values: [3.858333, 4.0575, 3.051667, 3.906667, 4.2775, 6.326667, 8.470833, 8.555, 13.406667, 8.71, 8.2875, 10.515, 11.473333, 11.785833, 10.051667, 6.820833, 4.563333, 5.716667, 7.6825, 4.803333, 3.2425, 16.116667, 40.338333, 13.114167, 10.9625, 11.961667, 19.010909],
  },
  {
    name: "Coal, Australian", unit: "($/mt)",
    summary: "Several countries banned Russian coal and sought supplies farther away. The shift put pressure on alternative suppliers and raised shipping costs for bulky coal. Australia is the benchmark shown here.",
    source: sources.release,
    values: [26.266667, 32.316667, 25.325, 26.1, 52.966667, 47.625, 49.108333, 65.733333, 127.125, 71.85, 98.983333, 121.458333, 96.375, 84.575, 70.125, 58.95, 66.125, 88.516667, 107.033333, 77.9, 60.783333, 138.05, 344.908333, 172.775, 136.15, 108.391667, 135.090909],
  },
  {
    name: "Potassium chloride", unit: "($/mt)",
    summary: "Russia and Belarus are major potash exporters. New sanctions after the invasion added to earlier restrictions on Belarus, leaving buyers uncertain about deliveries and tightening supplies. The price series switched from Vancouver to Brazil in January 2020, before the two years compared here.",
    source: sources.fert,
    values: [112.5, 112.5, 112.5, 112.5, 125.55, 155.0, 178.333333, 195.416667, 455.966667, 558.475, 332.15, 392.825, 465.375, 395, 296.625, 296.066667, 260.333333, 218.233333, 215.5, 255.5, 241.083333, 542.816667, 863.425, 383.233333, 295.108333, 347.516667, 380.963636],
  },
  {
    name: "Urea", unit: "($/mt)",
    summary: "High natural gas costs forced European nitrogen fertilizer plants to cut production. The war also disrupted Black Sea trade routes used by Russia, a major urea exporter.",
    source: sources.fert,
    values: [100.933333, 96.466667, 94.433333, 138.183333, 174.925, 217.358333, 222.141667, 307.116667, 514.983333, 251.1, 288.916667, 398.941667, 398.6, 339.608333, 308.441667, 277.941667, 194.15, 213.883333, 249.45, 245.283333, 229.1, 483.216667, 700.033333, 358.008333, 338.283333, 422.658333, 520.490909],
  },
  {
    name: "Crude oil, average", unit: "($/bbl)",
    summary: "After the invasion, Canada, the UK and the US announced bans or phaseouts of Russian oil imports. Disrupted Russian production and uncertainty over replacement supplies put upward pressure on oil prices.",
    source: sources.energy,
    values: [28.233333, 24.341667, 24.933333, 28.916667, 37.733333, 53.383333, 64.291667, 71.125, 96.991667, 61.758333, 79.033333, 103.991667, 105.025, 104.083333, 96.241667, 50.75, 42.808333, 52.816667, 68.358333, 61.416667, 41.25, 69.083333, 97.1, 80.766667, 78.725, 67.416667, 89.009091],
  },
  {
    name: "Wheat, US SRW", unit: "($/mt)",
    summary: "Blockades and damage to production disrupted Ukrainian wheat exports. Importers faced fewer offers from the Black Sea, increasing demand for wheat from other suppliers. The chart tracks US soft red winter wheat.",
    source: sources.wheat,
    values: [98.933333, 107.733333, 129.95, 138.591667, 144.433333, 135.725, 158.966667, 238.591667, 271.508333, 185.958333, 229.675, 285.908333, 295.366667, 276.725, 245.2, 206.383333, 176.316667, 178.191667, 203.875, 211.266667, 227.733333, 280.041667, 386.066667, 270.433333, 230.883333, 219.616667, 249.145455],
  },
].map(({ values, ...info }) => ({
  ...info,
  prices: values.map((value, index) => ({ year: 2000 + index, value })),
}));
