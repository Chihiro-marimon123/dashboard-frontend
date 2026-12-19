export interface ConflictRecord {
  rank: number;
  name: string;
  country: string;
  deaths: string;
  gdpDrop?: string;
  economicLoss?: string;
  side1: string;
  side2: string;
  cause: string;
  period: string;
  lat: number;
  lon: number;
}

export interface TradeSnapshot {
  year: number;
  exports: number | null;
  imports: number | null;
}

export interface ConflictTradeData {
  rank: number;
  countryId: string;
  before: TradeSnapshot;
  after: TradeSnapshot;
  latest: TradeSnapshot;
}

export interface ConflictTradeRoute {
  rank: number;
  commodity: string;
  origin: string;
  destination: string;
  originCoords: [number, number];
  destinationCoords: [number, number];
  beforeYear: number;
  beforeValueUsd: number;
  afterYear: number;
  afterValueUsd: number;
}

export interface UnstableCountry {
  country: string;
  situation?: string;
  flag: string;
  detail: string;
}

// World Bank WGI 2026 workbook, pv sheet: 2023 governance estimate (column I).
// https://www.worldbank.org/content/dam/sites/govindicators/doc/wgidataset_with_sourcedata-2026.xlsx
// World Development Indicators, 2024 real GDP growth, December 16, 2026 snapshot.
// https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.KD.ZG?date=2024&format=json&per_page=400
// World Atlas map key, country/area, stability, GDP growth (%). Null means unavailable.
const mapRows: [string, string, number | null, number | null][] = [
  ["4", "Afghanistan", -2.4007188, 1.87319280045979],
  ["8", "Albania", 0.0216641, 4.02858420331542],
  ["12", "Algeria", -0.7587739, 3.69999999907979],
  ["24", "Angola", -0.3558091, 4.95267860400548],
  ["10", "Antarctica", null, null],
  ["32", "Argentina", -0.0238589, -1.36775735485594],
  ["51", "Armenia", -0.5084777, 5.90000000046228],
  ["36", "Australia", 0.8964165, 1.26061888280059],
  ["40", "Austria", 0.728081, -0.287296327975369],
  ["31", "Azerbaijan", -0.4222764, 4.15806800428062],
  ["44", "Bahamas", 1.049793, 4.24482719417918],
  ["50", "Bangladesh", -1.076963, 4.22325911250161],
  ["112", "Belarus", -0.4392567, 4.34999638140579],
  ["56", "Belgium", 0.2151024, 1.09775383828703],
  ["84", "Belize", 0.7820225, 2.85773878430413],
  ["204", "Benin", -0.2992131, 7.61236216316459],
  ["64", "Bhutan", 1.3382802, 7.84382374602264],
  ["68", "Bolivia", -0.2881062, -1.12335595517212],
  ["70", "Bosnia and Herzegovina", -0.2035932, 3.22679930198866],
  ["72", "Botswana", 1.0071665, -2.77988981666252],
  ["76", "Brazil", -0.5062568, 3.41931516501906],
  ["96", "Brunei", 1.3304436, 4.0525171132972],
  ["100", "Bulgaria", 0.3130296, 3.29805835523584],
  ["854", "Burkina Faso", -2.039031, 4.83395810163883],
  ["108", "Burundi", -1.3079798, 4.11227376394912],
  ["116", "Cambodia", 0.0953343, 6.0158145735446],
  ["120", "Cameroon", -1.609958, 3.52480101929731],
  ["124", "Canada", 0.6376543, 2.04626605401701],
  ["140", "Central African Republic", -1.8640995, 1.539626368523],
  ["148", "Chad", -1.6781962, 4.16725650501782],
  ["152", "Chile", 0.1150731, 2.80512637106611],
  ["156", "China", -0.1890204, 4.95830378787745],
  ["170", "Colombia", -0.7790359, 1.49330728771066],
  ["188", "Costa Rica", 1.204956, 4.08292444182048],
  ["191", "Croatia", 0.6874806, 3.89886828642186],
  ["192", "Cuba", 0.4089958, -1.06173273220524],
  ["196", "Cyprus", 0.3900608, 6.61345871919741],
  ["203", "Czech Republic", 1.0719822, 1.25131096245923],
  ["384", "Côte d'Ivoire", -0.7880703, 6.01953461939222],
  ["180", "DR Congo", -1.9749156, 6.1025294442863],
  ["208", "Denmark", 0.9158789, 3.86107524082766],
  ["262", "Djibouti", -0.4825406, 6.98049472010787],
  ["214", "Dominican Republic", 0.4589112, 4.95352204492849],
  ["218", "Ecuador", -0.3415776, -1.94409022506859],
  ["818", "Egypt", -0.9149023, 2.3991692678251],
  ["222", "El Salvador", 0.0691234, 2.59046385493403],
  ["226", "Equatorial Guinea", -0.3149119, 0.39622552095193],
  ["232", "Eritrea", -0.8154675, null],
  ["233", "Estonia", 0.8513272, 0.105304641606338],
  ["748", "Eswatini", -0.8009268, 3.01116354667161],
  ["231", "Ethiopia", -1.8676145, 7.61277447511073],
  ["238", "Falkland Islands", null, null],
  ["242", "Fiji", 0.7453104, 3.55536444960116],
  ["246", "Finland", 0.785055, 0.993820460428836],
  ["250", "France", 0.0023031, 1.50444596263419],
  ["260", "French Southern Territories", null, null],
  ["266", "Gabon", -0.2966299, 3.39403899521831],
  ["270", "Gambia", 0.1269335, 5.96758836129622],
  ["268", "Georgia", -0.1201682, 9.67979379712661],
  ["276", "Germany", 0.5343453, 0],
  ["288", "Ghana", -0.0555562, 5.84746849537289],
  ["300", "Greece", 0.3932461, 2.0865743380603],
  ["304", "Greenland", 1.25023, null],
  ["320", "Guatemala", -0.2068967, 3.71558453779777],
  ["324", "Guinea", -0.9014843, 6.46858596276097],
  ["624", "Guinea-Bissau", -0.3062149, 4.27291792398705],
  ["328", "Guyana", 0.1898379, 43.8193108024355],
  ["332", "Haiti", -0.9652276, -4.18495104762965],
  ["340", "Honduras", -0.3578061, 3.63240745450875],
  ["348", "Hungary", 0.5836532, 0.709070599066038],
  ["352", "Iceland", 1.2010458, -0.900955123151277],
  ["356", "India", -0.8208437, 7.19386279098725],
  ["360", "Indonesia", -0.5826003, 5.03257477088519],
  ["364", "Iran", -1.2784026, 3.72809306186241],
  ["368", "Iraq", -2.2184578, -1.0471019415814],
  ["372", "Ireland", 0.9026626, 3.62209814670527],
  ["376", "Israel", -1.0462617, 0.953618469238535],
  ["380", "Italy", 0.4941574, 1.06475651274425],
  ["388", "Jamaica", 0.4707602, -0.535039999999995],
  ["392", "Japan", 1.2835484, -0.240084236041696],
  ["400", "Jordan", -0.3318071, 2.55605891810194],
  ["398", "Kazakhstan", -0.2473808, 4.99999999996936],
  ["404", "Kenya", -0.9778015, 4.66019594571891],
  ["XKX", "Kosovo", -0.141819, 4.5730971681166],
  ["414", "Kuwait", 0.281997, -1.47401818168846],
  ["417", "Kyrgyzstan", -0.4694586, 11.5397119440779],
  ["418", "Laos", 0.7185802, 4.13019264438475],
  ["428", "Latvia", 0.8481082, 0.469770483110011],
  ["422", "Lebanon", -1.2880403, -5.16356579410623],
  ["426", "Lesotho", -0.1475706, 5.21887096774194],
  ["430", "Liberia", -0.1734707, 4.02185464964835],
  ["434", "Libya", -2.0394389, 4.19052670918273],
  ["440", "Lithuania", 0.9606746, 2.98315614768678],
  ["442", "Luxembourg", 1.0358298, 0.358614003982225],
  ["450", "Madagascar", -0.8408173, 4.32283728087992],
  ["454", "Malawi", -0.2436673, 1.67197468752944],
  ["458", "Malaysia", 0.2585656, 5.1629704626524],
  ["466", "Mali", -2.5569749, 5.0102830756737],
  ["478", "Mauritania", -0.5101785, 5.92422230031151],
  ["484", "Mexico", -0.6266097, 1.45993529688812],
  ["498", "Moldova", -0.2614804, 0.270670455512573],
  ["496", "Mongolia", 0.6355714, 5.12204539122661],
  ["499", "Montenegro", 0.2521734, 3.16409886329913],
  ["504", "Morocco", -0.544303, 4.36284820968874],
  ["508", "Mozambique", -1.4493165, 2.17007793981587],
  ["104", "Myanmar", -2.2074933, -0.972046413612759],
  ["N. Cyprus", "N. Cyprus", null, null],
  ["516", "Namibia", 0.4138972, 3.77851718198063],
  ["524", "Nepal", -0.327246, 3.67787459697703],
  ["528", "Netherlands", 0.64254, 1.06931811880759],
  ["540", "New Caledonia", 0.9168713, -13.4999999989747],
  ["554", "New Zealand", 1.3087681, -0.868722371893952],
  ["558", "Nicaragua", -0.0708767, 3.5812523596354],
  ["562", "Niger", -1.6547689, 8.32327058280728],
  ["566", "Nigeria", -1.9021059, 4.07106650143501],
  ["408", "North Korea", 0.2868494, null],
  ["807", "North Macedonia", 0.2255726, 3.8206935354174],
  ["578", "Norway", 0.9439468, 1.42372134524737],
  ["512", "Oman", 0.5375965, 1.60005772871703],
  ["586", "Pakistan", -1.9466079, 3.05592556737891],
  ["591", "Panama", 0.3628115, 2.7516248129396],
  ["598", "Papua New Guinea", -0.5791657, 3.88831279352262],
  ["600", "Paraguay", 0.0021307, 4.66914577981763],
  ["604", "Peru", -0.7248662, 3.5152749274832],
  ["608", "Philippines", -0.7173628, 5.71474171369888],
  ["616", "Poland", 0.5041776, 3.24870644955462],
  ["620", "Portugal", 0.7938435, 2.69743424086417],
  ["630", "Puerto Rico", 0.2837574, 3.17707554784896],
  ["634", "Qatar", 1.0121922, 2.94937695589019],
  ["178", "Republic of Congo", -0.2239219, 2.09998918002519],
  ["642", "Romania", 0.5036553, 1.10415919409795],
  ["643", "Russia", -0.8360173, 4.92167966206942],
  ["646", "Rwanda", 0.0192909, 7.22717103344534],
  ["682", "Saudi Arabia", -0.2642306, 2.64893068308965],
  ["686", "Senegal", -0.1617478, 6.27519768804974],
  ["688", "Serbia", 0.092496, 4.03751245793418],
  ["694", "Sierra Leone", -0.573655, 4.29322334404611],
  ["703", "Slovakia", 0.5780306, 1.93867445549446],
  ["705", "Slovenia", 0.8519364, 2.03472593380928],
  ["90", "Solomon Islands", 0.7416958, 2.99755987604104],
  ["706", "Somalia", -2.1695778, 4.03503867300346],
  ["Somaliland", "Somaliland", null, null],
  ["710", "South Africa", -0.6307956, 0.458708965890708],
  ["410", "South Korea", 0.9235136, 2.19314603044359],
  ["728", "South Sudan", -1.5363185, null],
  ["724", "Spain", 0.1644394, 3.67197696971175],
  ["144", "Sri Lanka", -0.675161, 4.9924161433166],
  ["729", "Sudan", -2.0682158, -13.9643375197179],
  ["740", "Suriname", 0.2872467, 1.04497922256017],
  ["752", "Sweden", 0.8025352, 1.99017174586122],
  ["756", "Switzerland", 1.0145269, 1.39033363875791],
  ["760", "Syria", -2.4456102, null],
  ["158", "Taiwan", 1.0582095, null],
  ["762", "Tajikistan", -0.3100113, 8.39999980983981],
  ["834", "Tanzania", -0.2537311, 5.68329250985835],
  ["764", "Thailand", -0.5010686, 2.94859986593323],
  ["626", "Timor-Leste", 0.4384158, -7.43505646880462],
  ["768", "Togo", -0.9308555, 6.52651376797853],
  ["780", "Trinidad and Tobago", 0.3402221, 2.59217103595945],
  ["788", "Tunisia", -0.7869675, 1.61444564976986],
  ["792", "Turkey", -0.8971265, 3.47567786486624],
  ["795", "Turkmenistan", 0.1963506, 6.28235647996578],
  ["784", "UAE", 0.788504, 6.56106408596433],
  ["800", "Uganda", -1.0456938, 6.05558075875589],
  ["804", "Ukraine", -0.5764835, 3.24811808469458],
  ["826", "United Kingdom", 0.3932444, 1.04241607295292],
  ["840", "United States", -0.1453812, 2.79318715363841],
  ["858", "Uruguay", 1.1899242, 3.32575905957381],
  ["860", "Uzbekistan", -0.2424511, 6.68982744965601],
  ["548", "Vanuatu", 0.9849467, 3.76564827114278],
  ["862", "Venezuela", -1.123142, 5.52486187845305],
  ["704", "Vietnam", 0.1009511, 7.03955197123018],
  ["275", "West Bank and Gaza", -1.6265534, -22.8573273913324],
  ["732", "Western Sahara", null, null],
  ["887", "Yemen", -2.6313914, null],
  ["894", "Zambia", -0.0141026, 3.82004825518591],
  ["716", "Zimbabwe", -0.9935509, 1.74206482472641],
];

export const countryNames: Record<string, string> = {};
export const politicalStabilityData: Record<string, number> = {};
export const gdpGrowthData: Record<string, number> = {};
for (const [id, name, stability, growth] of mapRows) {
  countryNames[id] = name;
  if (stability !== null) politicalStabilityData[id] = stability;
  if (growth !== null) gdpGrowthData[id] = growth;
}

export const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
};

export const conflictsByDeaths: ConflictRecord[] = [
  {
    rank: 1, name: "Syrian Civil War", country: "Syria", deaths: "310,000+",
    side1: "Syrian Government, Russia, Iran, Hezbollah",
    side2: "Syrian Opposition, HTS, ISIS, SDF",
    cause: "Political uprising, sectarian and ethnic tensions, regional proxy intervention",
    period: "Mar 2011 - present", lat: 34.8, lon: 38.9,
  },
  {
    rank: 2, name: "Tigray War", country: "Ethiopia", deaths: "300,000+",
    side1: "Ethiopian Federal Government, Eritrea",
    side2: "Tigray People's Liberation Front (TPLF)",
    cause: "Political marginalization, ethnic conflict, federal power struggle",
    period: "Nov 2020 - Nov 2022", lat: 13.5, lon: 39.5,
  },
  {
    rank: 3, name: "Russia-Ukraine War", country: "Ukraine", deaths: "250,000+",
    side1: "Russia",
    side2: "Ukraine, NATO-backed support",
    cause: "Full-scale invasion, territorial expansion, NATO enlargement dispute",
    period: "Feb 2022 - present", lat: 49.0, lon: 31.5,
  },
  {
    rank: 4, name: "Yemen Civil War", country: "Yemen", deaths: "150,000+",
    side1: "Houthi Movement (Ansar Allah), Iran",
    side2: "Saudi-led Coalition, Yemeni Government",
    cause: "Houthi insurgency, sectarian tensions, regional proxy war",
    period: "Mar 2015 - present", lat: 15.5, lon: 47.5,
  },
  {
    rank: 5, name: "Sudan Civil War", country: "Sudan", deaths: "150,000+",
    side1: "Sudanese Armed Forces (SAF)",
    side2: "Rapid Support Forces (RSF)",
    cause: "Military power struggle after 2021 coup; collapse of Khartoum",
    period: "Apr 2023 - present", lat: 15.6, lon: 32.5,
  },
  {
    rank: 6, name: "Afghanistan Conflict", country: "Afghanistan", deaths: "100,000+",
    side1: "Taliban, IS-K",
    side2: "Afghan National Forces, US-led Coalition (pre-2021), NRF",
    cause: "Islamist insurgency, Taliban reconquest after US withdrawal in Aug 2021",
    period: "2001 - present", lat: 33.9, lon: 67.7,
  },
  {
    rank: 7, name: "Israeli-Palestinian War (Gaza)", country: "Palestine / Israel", deaths: "55,000+",
    side1: "Israel Defense Forces (IDF)",
    side2: "Hamas, Palestinian Islamic Jihad, other armed factions",
    cause: "Hamas attack of Oct 7, 2023; Israeli military response in Gaza Strip",
    period: "Oct 2023 - present", lat: 31.4, lon: 34.4,
  },
  {
    rank: 8, name: "Iraqi Civil War (ISIS)", country: "Iraq", deaths: "67,000+",
    side1: "Iraqi Forces, Kurdish Peshmerga, US Coalition, Iran-backed PMF",
    side2: "Islamic State (ISIS/ISIL)",
    cause: "Power vacuum post-2003, sectarian tensions, Sunni marginalization",
    period: "2013 - 2017", lat: 33.2, lon: 43.7,
  },
  {
    rank: 9, name: "Myanmar Civil War", country: "Myanmar", deaths: "50,000+",
    side1: "Myanmar Military (Tatmadaw)",
    side2: "People's Defence Force (PDF), Three Brotherhood Alliance, EAOs",
    cause: "Military coup 2021, democratic resistance, ethnic autonomy",
    period: "Feb 2021 - present", lat: 19.7, lon: 96.1,
  },
  {
    rank: 10, name: "Nigerian Islamist Insurgency", country: "Nigeria", deaths: "50,000+",
    side1: "Nigerian Military, Multinational Joint Task Force",
    side2: "Boko Haram, ISWAP",
    cause: "Islamist insurgency, poverty, religious extremism in the northeast",
    period: "2009 - present", lat: 12.0, lon: 13.0,
  },
];

export const conflictsByEconomicLoss: ConflictRecord[] = [
  {
    rank: 1, name: "Russia-Ukraine War", country: "Ukraine",
    deaths: "250,000+", gdpDrop: "-29.1% (2022); +3.5% (2024)", economicLoss: "~$1T cumulative",
    side1: "Russia", side2: "Ukraine",
    cause: "Full-scale invasion, infrastructure destruction, sanctions on Russia",
    period: "Feb 2022 - present", lat: 49.0, lon: 31.5,
  },
  {
    rank: 2, name: "Syrian Civil War", country: "Syria",
    deaths: "310,000+", gdpDrop: "~-60% cumulative (2011-2023)", economicLoss: "~$500B cumulative",
    side1: "Syrian Government + allies", side2: "Rebel groups, ISIS",
    cause: "Infrastructure destruction, sanctions, capital flight, brain drain",
    period: "Mar 2011 - present", lat: 34.8, lon: 38.9,
  },
  {
    rank: 3, name: "Venezuelan Political Crisis", country: "Venezuela",
    deaths: "5,000+", gdpDrop: "-35% cumulative (2014-2021)", economicLoss: "~$350B cumulative",
    side1: "Maduro Government", side2: "Opposition, US sanctions coalition",
    cause: "Political instability, economic mismanagement, US sanctions, oil collapse",
    period: "2013 - present", lat: 6.4, lon: -66.6,
  },
  {
    rank: 4, name: "Israeli-Palestinian War (Gaza)", country: "Palestine",
    deaths: "55,000+", gdpDrop: "-85%+ (Gaza, 2024)", economicLoss: "~$50B+ (Gaza reconstruction est.)",
    side1: "Israel Defense Forces (IDF)", side2: "Hamas, armed factions",
    cause: "Hamas Oct 7 attack; Israeli military campaign; near-total destruction of Gaza",
    period: "Oct 2023 - present", lat: 31.4, lon: 34.4,
  },
  {
    rank: 5, name: "Sudan Civil War", country: "Sudan",
    deaths: "150,000+", gdpDrop: "-20.3% (2024)", economicLoss: "~$120B cumulative",
    side1: "Sudanese Armed Forces (SAF)", side2: "Rapid Support Forces (RSF)",
    cause: "Military power struggle; collapse of banking and agriculture; 10M+ displaced",
    period: "Apr 2023 - present", lat: 15.6, lon: 32.5,
  },
  {
    rank: 6, name: "Libyan Civil War", country: "Libya",
    deaths: "18,000+", gdpDrop: "-62.1% (2011), cyclical", economicLoss: "~$200B cumulative",
    side1: "Government of National Unity (GNU)", side2: "Libyan National Army (LNA)",
    cause: "Post-Gaddafi power vacuum, tribal conflict, oil field blockades",
    period: "2011 - present", lat: 26.3, lon: 17.2,
  },
  {
    rank: 7, name: "Yemen Civil War", country: "Yemen",
    deaths: "150,000+", gdpDrop: "~-50% cumulative (2015-2023)", economicLoss: "~$150B cumulative",
    side1: "Houthi Movement (Ansar Allah)", side2: "Saudi-led Coalition",
    cause: "Houthi blockade of ports; destruction of oil infrastructure; currency collapse",
    period: "Mar 2015 - present", lat: 15.5, lon: 47.5,
  },
  {
    rank: 8, name: "Afghanistan Conflict", country: "Afghanistan",
    deaths: "100,000+", gdpDrop: "-20.7% (2021)", economicLoss: "~$95B cumulative",
    side1: "Taliban, IS-K", side2: "US-led Coalition, Afghan national forces",
    cause: "Taliban reconquest; $7B frozen reserves; collapse of aid and banking",
    period: "2001 - present", lat: 33.9, lon: 67.7,
  },
  {
    rank: 9, name: "Lebanese Collapse", country: "Lebanon",
    deaths: "N/A", gdpDrop: "-25.9% (2020); partial recovery 2024", economicLoss: "~$80B cumulative",
    side1: "Political factions, Hezbollah", side2: "Lebanese civil society, IMF",
    cause: "Political dysfunction, Hezbollah-state nexus, Beirut explosion, 2024 Israel-Hezbollah war",
    period: "2019 - present", lat: 33.9, lon: 35.9,
  },
  {
    rank: 10, name: "Myanmar Civil War", country: "Myanmar",
    deaths: "50,000+", gdpDrop: "-18.0% (2021); stagnation since", economicLoss: "~$45B cumulative",
    side1: "Myanmar Military (Tatmadaw)", side2: "People's Defence Force, EAOs",
    cause: "Junta losing territory to ethnic alliances; investor flight; Western sanctions",
    period: "Feb 2021 - present", lat: 19.7, lon: 96.1,
  },
];

// World Bank merchandise exports/imports, current US$ billions.
// The three snapshots are the year before onset, the year after onset, and the latest year available.
export const conflictTradeData: ConflictTradeData[] = [
  { rank: 1, countryId: "804", before: { year: 2021, exports: 68.073, imports: 72.843 }, after: { year: 2023, exports: 37.585, imports: 63.765 }, latest: { year: 2025, exports: 40.368, imports: 83.575 } },
  { rank: 2, countryId: "760", before: { year: 2010, exports: 12.796, imports: 17.562 }, after: { year: 2012, exports: 3.059, imports: 12.583 }, latest: { year: 2025, exports: 2.225, imports: 8.460 } },
  { rank: 3, countryId: "862", before: { year: 2012, exports: 97.340, imports: 51.331 }, after: { year: 2014, exports: 74.714, imports: 43.169 }, latest: { year: 2025, exports: 8.625, imports: 13.650 } },
  { rank: 4, countryId: "275", before: { year: 2022, exports: null, imports: null }, after: { year: 2024, exports: null, imports: null }, latest: { year: 2025, exports: null, imports: null } },
  { rank: 5, countryId: "729", before: { year: 2022, exports: 4.357, imports: 11.095 }, after: { year: 2024, exports: 3.134, imports: 4.911 }, latest: { year: 2025, exports: 2.639, imports: 6.496 } },
  { rank: 6, countryId: "434", before: { year: 2010, exports: 48.745, imports: 26.324 }, after: { year: 2012, exports: 59.944, imports: 21.595 }, latest: { year: 2025, exports: 29.003, imports: 19.040 } },
  { rank: 7, countryId: "887", before: { year: 2014, exports: 2.417, imports: 12.042 }, after: { year: 2016, exports: 0.411, imports: 3.059 }, latest: { year: 2025, exports: 0.528, imports: 4.256 } },
  { rank: 8, countryId: "004", before: { year: 2000, exports: 0.137, imports: 1.176 }, after: { year: 2002, exports: 0.100, imports: 2.452 }, latest: { year: 2025, exports: 0.699, imports: 3.381 } },
  { rank: 9, countryId: "422", before: { year: 2018, exports: 3.830, imports: 20.396 }, after: { year: 2020, exports: 4.085, imports: 11.355 }, latest: { year: 2025, exports: 4.670, imports: 21.672 } },
  { rank: 10, countryId: "104", before: { year: 2020, exports: 16.692, imports: 17.947 }, after: { year: 2022, exports: 17.085, imports: 17.403 }, latest: { year: 2025, exports: 15.322, imports: 14.296 } },
];

// Verified bilateral changes from UN Comtrade annual HS records.
export const conflictTradeRoutes: ConflictTradeRoute[] = [
  { rank: 1, commodity: "Wheat and meslin", origin: "Ukraine", destination: "Türkiye", originCoords: [30.5, 50.5], destinationCoords: [32.9, 39.9], beforeYear: 2021, beforeValueUsd: 384667531.98, afterYear: 2023, afterValueUsd: 447241597.29 },
  { rank: 10, commodity: "Natural gas (HS 271121)", origin: "Myanmar", destination: "Thailand", originCoords: [96.1, 19.7], destinationCoords: [100.99, 15.87], beforeYear: 2020, beforeValueUsd: 1817971890.631, afterYear: 2022, afterValueUsd: 2466267959.858 },
];

const countryProfiles: UnstableCountry[] = [
  {
    country: "Afghanistan", flag: "🇦🇫",
    situation: "Taliban rule since 2021; IS-K attacks ongoing; $7B reserves frozen; economy near-total collapse",
    detail: "Afghanistan is a landlocked country in Central Asia, shaped by the Hindu Kush and the ancient Silk Road routes. Under Taliban rule, women’s education and labor participation are heavily restricted, while groups such as IS-K continue to threaten security. The Bamiyan Buddhas and the birthplace of Rumi make it a country of major cultural and historical significance.",
  },
  {
    country: "West Bank and Gaza", flag: "🇵🇸",
    situation: "Gaza destroyed in Israeli military campaign (Oct 2023-present); 55,000+ killed; 85% displaced; famine",
    detail: "Gaza is a small coastal territory in Western Asia, under blockade by Israel and Egypt. The October 2023 Hamas attack triggered a sharp escalation between Israeli forces and Hamas, producing mass displacement and a severe humanitarian crisis. Gaza has long been a hub of trade and maritime exchange, with deep Islamic and historical urban heritage.",
  },
  {
    country: "Syria", flag: "🇸🇾",
    situation: "Assad government fell Dec 2024; HTS and factions control territory; 13+ years of war, economy collapsed",
    detail: "Syria sits at the eastern edge of the Mediterranean and on the crossroads of ancient trade routes linking North Africa and the Middle East. A civil war that began with Assad’s repression of protests continues amid rivalries among HTS and other armed factions, leaving reconstruction highly uncertain. Damascus and Palmyra are among the country’s most important ancient cities, and its religious and ethnic diversity is exceptionally high.",
  },
  {
    country: "Somalia", flag: "🇸🇴",
    situation: "Al-Shabaab controls large rural areas; federal government fragile; 34+ years without stable central governance",
    detail: "Somalia sits on the Horn of Africa, facing the Indian Ocean and Arabian Sea trade routes. Al-Shabaab fights the federal government and controls large areas of territory, weakening state authority and security. Mogadishu is an ancient maritime trading city, and Somali culture is rich in oral tradition and regional commerce.",
  },
  {
    country: "Sudan", flag: "🇸🇩",
    situation: "Civil war since Apr 2023 between SAF and RSF; Khartoum destroyed; 10M+ displaced; famine declared 2024",
    detail: "Sudan is located in northeastern Africa on the boundary between the Nile and the Sahel. The SAF and RSF military conflict has split the country, destroying Khartoum and triggering mass displacement. It is also the site of ancient Nubian civilization and one of the world’s greatest concentrations of pyramids.",
  },
  {
    country: "Yemen", flag: "🇾🇪",
    situation: "Houthi attacks on Red Sea shipping since 2023; Saudi ceasefire fragile; catastrophic humanitarian crisis ongoing",
    detail: "Yemen is located at the southern edge of the Arabian Peninsula, controlling strategic access to the Red Sea and Gulf of Aden. The Houthis and a Saudi-led coalition remain in conflict, with attacks on Red Sea shipping affecting global trade. Shibam’s towering mud-brick city and Socotra Island’s dragon blood trees make it geologically and culturally distinctive.",
  },
  {
    country: "Pakistan", flag: "🇵🇰",
    situation: "TTP attacks at 10-year high; Imran Khan imprisoned; civil-military tensions; IMF dependency; economic fragility",
    detail: "Pakistan lies in South Asia and borders both India and Afghanistan. Ongoing conflict with the TTP and tensions between civilian government and the military have weakened political stability and economic resilience. Its geography includes the Karakoram Highway and the ancient Indus Valley site of Mohenjo-daro, alongside some of the world’s highest peaks.",
  },
  {
    country: "Haiti", flag: "🇭🇹",
    situation: "Gang syndicates control 80% of Port-au-Prince; Kenyan MSS mission overwhelmed; GDP fell 5.5% in 2024",
    detail: "Haiti is on the island of Hispaniola in the Caribbean and has a distinctive history as a Black republic founded after a successful slave revolt. Gangs and security forces now contest control of Port-au-Prince, leaving the state severely weakened. The Citadelle Laferrière and Vodou traditions make it a country of major historical and cultural importance.",
  },
  {
    country: "DR Congo", flag: "🇨🇩",
    situation: "M23 captured Goma (Jan 2025) with Rwandan backing; 7M+ displaced; 100+ armed groups in the east",
    detail: "The Democratic Republic of the Congo is in Central Africa and contains the vast Congo River basin. East of the country, M23 and other armed groups continue fighting the government and Rwanda-backed forces, displacing millions. It holds some of the world’s largest cobalt reserves, while the Congo River and Virunga National Park make it exceptionally important for biodiversity and geography.",
  },
  {
    country: "Libya", flag: "🇱🇾",
    situation: "Split between GNU (Tripoli) and LNA (east); Russian Wagner/Turkish proxies active; oil blockades cyclical",
    detail: "Libya is in North Africa at the intersection of the Mediterranean and the Sahara. The Government of National Unity and the eastern Libyan National Army remain in conflict, while external actors such as Russia and Turkey deepen the proxy dynamics. Its Roman ruins at Leptis Magna and its oil wealth make it strategically important, but weak governance has left the country fragmented.",
  },
  {
    country: "Myanmar", flag: "🇲🇲",
    situation: "Tatmadaw controls under 50% of territory; Three Brotherhood Alliance seized major towns in 2024; 3.4M displaced",
    detail: "Myanmar lies in Southeast Asia and is shaped by major rivers and mountain ranges. Democratic forces and ethnic armed groups continue to fight the military, leaving much of the country in conflict. Bagan’s temple complex and the country’s ethnic diversity make it one of the region’s most culturally significant states.",
  },
  {
    country: "Venezuela", flag: "🇻🇪",
    situation: "Maduro stole July 2024 election; 7.7M refugees fled; GDP contracted 75% since 2013; opposition leaders arrested",
    detail: "Venezuela sits on the world's largest proven oil reserves but has suffered a deep economic and humanitarian crisis since the early 2010s. State control, price caps, and dependence on oil weakened public institutions and left the economy badly damaged, with severe contraction, shortages, and mass migration. The disputed 2024 election and continued repression have deepened the political crisis and kept the country in a state of instability.",
  },
  {
    country: "Lebanon", flag: "🇱🇧",
    situation: "Israel-Hezbollah war Oct-Nov 2024 destroyed south Lebanon; new president elected Jan 2025; IMF deal pending",
    detail: "Lebanon is on the eastern Mediterranean coast in Western Asia and is often seen as a crossroads of Middle Eastern culture. Ongoing conflict between Hezbollah and Israel, combined with political fragmentation and financial collapse, has weakened the state. Beirut remains a historic trading city known for literature, cuisine, and regional cultural influence.",
  },
  {
    country: "Nigeria", flag: "🇳🇬",
    situation: "Boko Haram/ISWAP insurgency in northeast; farmer-herder violence; Naira collapsed 70% in 2023-2024",
    detail: "Nigeria is in West Africa and is Africa’s most populous country with one of its largest economies. Boko Haram and ISWAP continue to fight the state in the northeast, while farmer-herder conflict remains a serious rural security problem. Lagos is the country’s economic and cultural center, driving major growth in film, music, and business.",
  },
  {
    country: "Niger", flag: "🇳🇪",
    situation: "Military coup Jul 2023; Wagner Group arrived; French military expelled; uranium exports disrupted; coup belt",
    detail: "Niger is in the Sahel region of West Africa and is rich in uranium and other mineral resources. After a military coup in 2023, ties with France and the West weakened as Wagner-linked influence and regional jihadist groups expanded. It sits on historic trans-Saharan trade routes and is home to Tuareg culture and important desert heritage sites.",
  },
  { country: "Mali", flag: "🇲🇱", detail: "Military rule and armed conflict in northern and central Mali marked 2023. The UN peacekeeping mission withdrew that year." },
  { country: "Iraq", flag: "🇮🇶", detail: "In 2023, attacks by Islamic State remnants and tensions among armed groups continued to threaten security in Iraq." },
  { country: "Burkina Faso", flag: "🇧🇫", detail: "Burkina Faso faced widespread displacement and attacks by armed groups in 2023 following two military coups in 2022." },
  { country: "Ethiopia", flag: "🇪🇹", detail: "After the 2022 agreement to end the war in Tigray, fighting continued in Oromia and escalated in Amhara in 2023." },
  { country: "Central African Republic", flag: "🇨🇫", detail: "Armed groups contested government control in parts of the Central African Republic in 2023. Insecurity limited movement and access to humanitarian aid." },
];

const rankedIds = Object.keys(politicalStabilityData).sort(
  (a, b) => politicalStabilityData[a] - politicalStabilityData[b],
);

export const unstableCountriesIndex = countryProfiles.map((profile) => {
  const id = rankedIds.find(key => countryNames[key] === profile.country);
  if (!id) throw new Error("Missing stability estimate for " + profile.country);
  return { ...profile, id, rank: rankedIds.indexOf(id) + 1, score: politicalStabilityData[id] };
}).sort((a, b) => a.rank - b.rank);
