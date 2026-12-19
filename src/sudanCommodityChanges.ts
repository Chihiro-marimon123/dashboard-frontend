export interface SudanCommodityChange {
  countryId: string;
  countryName: string;
  goldBefore: number | null;
  goldAfter: number | null;
  sesameBefore: number | null;
  sesameAfter: number | null;
}

// Mapped partners only. Missing records are null. Values in current USD.
// UN Comtrade mirror imports from Sudan, HS 7108 gold and HS 120740 sesame seeds.
// Source years: 2022 and 2024. Values are partner-reported current US dollars.
export const SUDAN_COMMODITY_CHANGES: SudanCommodityChange[] = [
  { countryId: "156", countryName: "China", goldBefore: null, goldAfter: null, sesameBefore: 260778339.0, sesameAfter: 158602932.0 },
  { countryId: "276", countryName: "Germany", goldBefore: null, goldAfter: null, sesameBefore: 57905.964, sesameAfter: 172319.109 },
  { countryId: "300", countryName: "Greece", goldBefore: null, goldAfter: null, sesameBefore: 7508092.464, sesameAfter: 12711318.095 },
  { countryId: "392", countryName: "Japan", goldBefore: null, goldAfter: null, sesameBefore: 5674756.847, sesameAfter: 346655.743 },
  { countryId: "414", countryName: "Kuwait", goldBefore: null, goldAfter: null, sesameBefore: 2519799.325, sesameAfter: 2137641.0 },
  { countryId: "512", countryName: "Oman", goldBefore: null, goldAfter: 26763430.387, sesameBefore: 372499.349, sesameAfter: 5217508.444 },
  { countryId: "634", countryName: "Qatar", goldBefore: null, goldAfter: 4196065.111, sesameBefore: 14686.038, sesameAfter: 85166.207 },
  { countryId: "356", countryName: "India", goldBefore: null, goldAfter: null, sesameBefore: 24048732.889, sesameAfter: 27618437.18 },
  { countryId: "710", countryName: "South Africa", goldBefore: null, goldAfter: null, sesameBefore: 2040.493, sesameAfter: 104.427 },
  { countryId: "784", countryName: "UAE", goldBefore: 2288234815.883, goldAfter: null, sesameBefore: 19882716.531, sesameAfter: null },
  { countryId: "788", countryName: "Tunisia", goldBefore: null, goldAfter: null, sesameBefore: 13851467.073, sesameAfter: 20347685.114 },
  { countryId: "792", countryName: "Türkiye", goldBefore: 2197690.0, goldAfter: null, sesameBefore: 68456407.0, sesameAfter: 60238985.0 },
  { countryId: "818", countryName: "Egypt", goldBefore: 12480055.25, goldAfter: 17389620.527, sesameBefore: 74247161.78, sesameAfter: 72034590.09 },
];
