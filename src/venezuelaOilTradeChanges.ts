export interface VenezuelaOilTradeChange {
  countryId: string;
  countryName: string;
  crudeBefore: number | null;
  crudeAfter: number | null;
  petroleumBefore: number | null;
  petroleumAfter: number | null;
}

// Mapped partners only. Missing records are null. Values in current USD.
// UN Comtrade mirror imports from Venezuela, HS 2709 and HS 2710, 2012 vs 2014.
// Values are partner-reported import values in current US dollars, not Venezuela-reported exports.
export const VENEZUELA_OIL_TRADE_CHANGES: VenezuelaOilTradeChange[] = [
  { countryId: "56", countryName: "Belgium", crudeBefore: 314596547.654, crudeAfter: 346315435.01, petroleumBefore: 50484590.103, petroleumAfter: 13369162.679 },
  { countryId: "68", countryName: "Bolivia", crudeBefore: null, crudeAfter: null, petroleumBefore: 437507441.95, petroleumAfter: 699635.96 },
  { countryId: "76", countryName: "Brazil", crudeBefore: null, crudeAfter: null, petroleumBefore: 501468112.0, petroleumAfter: 712150670.0 },
  { countryId: "124", countryName: "Canada", crudeBefore: 177301213.0, crudeAfter: null, petroleumBefore: 27775443.0, petroleumAfter: 2348933.0 },
  { countryId: "156", countryName: "China", crudeBefore: 10492472800.0, crudeAfter: 8345378147.0, petroleumBefore: 3192975554.0, petroleumAfter: 2617677853.0 },
  { countryId: "170", countryName: "Colombia", crudeBefore: null, crudeAfter: null, petroleumBefore: 83017358.0, petroleumAfter: 47152886.0 },
  { countryId: "204", countryName: "Benin", crudeBefore: null, crudeAfter: null, petroleumBefore: 19848279.0, petroleumAfter: 3152455.0 },
  { countryId: "214", countryName: "Dominican Republic", crudeBefore: 561031175.0, crudeAfter: 556397767.316, petroleumBefore: 577224528.0, petroleumAfter: 361802414.344 },
  { countryId: "218", countryName: "Ecuador", crudeBefore: null, crudeAfter: null, petroleumBefore: 130395216.0, petroleumAfter: 53441.0 },
  { countryId: "222", countryName: "El Salvador", crudeBefore: null, crudeAfter: null, petroleumBefore: 207423181.23, petroleumAfter: 172891352.05 },
  { countryId: "250", countryName: "France", crudeBefore: 72956807.0, crudeAfter: 401.0, petroleumBefore: 48219826.0, petroleumAfter: 37668071.0 },
  { countryId: "320", countryName: "Guatemala", crudeBefore: null, crudeAfter: null, petroleumBefore: 35011962.0, petroleumAfter: 8111954.0 },
  { countryId: "328", countryName: "Guyana", crudeBefore: null, crudeAfter: null, petroleumBefore: 333833583.0, petroleumAfter: 207546853.0 },
  { countryId: "340", countryName: "Honduras", crudeBefore: null, crudeAfter: null, petroleumBefore: 1182864.0, petroleumAfter: 591680.0 },
  { countryId: "388", countryName: "Jamaica", crudeBefore: 761902032.0, crudeAfter: 549039042.153, petroleumBefore: 248275239.0, petroleumAfter: 133379416.15 },
  { countryId: "392", countryName: "Japan", crudeBefore: 240085485.0, crudeAfter: 292018461.0, petroleumBefore: null, petroleumAfter: null },
  { countryId: "410", countryName: "South Korea", crudeBefore: null, crudeAfter: 1436.0, petroleumBefore: 71035137.0, petroleumAfter: 3726054.0 },
  { countryId: "458", countryName: "Malaysia", crudeBefore: 749698840.0, crudeAfter: 858132659.0, petroleumBefore: null, petroleumAfter: null },
  { countryId: "504", countryName: "Morocco", crudeBefore: null, crudeAfter: null, petroleumBefore: 28597002.0, petroleumAfter: 83148340.0 },
  { countryId: "528", countryName: "Netherlands", crudeBefore: 150738295.307, crudeAfter: null, petroleumBefore: 154650661.104, petroleumAfter: 1402.028 },
  { countryId: "558", countryName: "Nicaragua", crudeBefore: 321132463.0, crudeAfter: 410830908.0, petroleumBefore: 472063116.0, petroleumAfter: 43778913.0 },
  { countryId: "591", countryName: "Panama", crudeBefore: null, crudeAfter: null, petroleumBefore: 88488.0, petroleumAfter: 28485.0 },
  { countryId: "600", countryName: "Paraguay", crudeBefore: null, crudeAfter: null, petroleumBefore: 130551983.0, petroleumAfter: 69856.0 },
  { countryId: "604", countryName: "Peru", crudeBefore: 140881894.91, crudeAfter: null, petroleumBefore: 1008077.0, petroleumAfter: 190125.76 },
  { countryId: "686", countryName: "Senegal", crudeBefore: null, crudeAfter: null, petroleumBefore: 59665847.0, petroleumAfter: 16242729.0 },
  { countryId: "724", countryName: "Spain", crudeBefore: 1581299713.253, crudeAfter: 1673986632.724, petroleumBefore: 208.012, petroleumAfter: 16258405.813 },
  { countryId: "740", countryName: "Suriname", crudeBefore: null, crudeAfter: null, petroleumBefore: 7572295.0, petroleumAfter: 12595804.0 },
  { countryId: "752", countryName: "Sweden", crudeBefore: 525081389.589, crudeAfter: 664685759.32, petroleumBefore: null, petroleumAfter: 28921.304 },
  { countryId: "768", countryName: "Togo", crudeBefore: null, crudeAfter: null, petroleumBefore: 25919721.528, petroleumAfter: 3967454.395 },
  { countryId: "826", countryName: "United Kingdom", crudeBefore: 428590681.0, crudeAfter: 267617698.0, petroleumBefore: 269605625.0, petroleumAfter: 50008175.0 },
  { countryId: "840", countryName: "United States", crudeBefore: 34643062347.0, crudeAfter: 26415977806.0, petroleumBefore: 3199491715.0, petroleumAfter: 3013359660.0 },
  { countryId: "854", countryName: "Burkina Faso", crudeBefore: null, crudeAfter: null, petroleumBefore: 26801836.684, petroleumAfter: 49713.171 },
  { countryId: "858", countryName: "Uruguay", crudeBefore: 813147922.0, crudeAfter: 423359750.0, petroleumBefore: 12428.0, petroleumAfter: 21708.0 },
];
