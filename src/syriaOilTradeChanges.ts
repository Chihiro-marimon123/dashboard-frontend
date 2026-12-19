export interface SyriaOilTradeChange {
  countryId: string;
  countryName: string;
  crudeBefore: number | null;
  crudeAfter: number | null;
  petroleumBefore: number | null;
  petroleumAfter: number | null;
}

// Mapped partners only. Missing records are null. Values in current USD.
// UN Comtrade mirror imports from Syria, HS 2709 and HS 2710, 2010 vs 2012.
// Values are partner-reported import values in current US dollars, not Syria-reported exports.
export const SYRIA_OIL_TRADE_CHANGES: SyriaOilTradeChange[] = [
  { countryId: "12", countryName: "Algeria", crudeBefore: null, crudeAfter: null, petroleumBefore: 1035426.0, petroleumAfter: 687888.0 },
  { countryId: "156", countryName: "China", crudeBefore: 1007.0, crudeAfter: 4339.0, petroleumBefore: null, petroleumAfter: null },
  { countryId: "288", countryName: "Ghana", crudeBefore: null, crudeAfter: null, petroleumBefore: 82067.552, petroleumAfter: 280.0 },
  { countryId: "384", countryName: "Côte d'Ivoire", crudeBefore: null, crudeAfter: null, petroleumBefore: 392683.426, petroleumAfter: 291076.47 },
  { countryId: "400", countryName: "Jordan", crudeBefore: null, crudeAfter: null, petroleumBefore: 111948.0, petroleumAfter: 23687.0 },
  { countryId: "422", countryName: "Lebanon", crudeBefore: null, crudeAfter: null, petroleumBefore: 1428368.0, petroleumAfter: 1369197.0 },
  { countryId: "642", countryName: "Romania", crudeBefore: null, crudeAfter: null, petroleumBefore: 50.0, petroleumAfter: 30.0 },
  { countryId: "356", countryName: "India", crudeBefore: 58264296.0, crudeAfter: 137587281.0, petroleumBefore: null, petroleumAfter: 42049.0 },
  { countryId: "784", countryName: "UAE", crudeBefore: null, crudeAfter: null, petroleumBefore: 112260.0, petroleumAfter: 214449.0 },
  { countryId: "792", countryName: "Türkiye", crudeBefore: null, crudeAfter: null, petroleumBefore: 89961568.0, petroleumAfter: 38115.0 },
];
