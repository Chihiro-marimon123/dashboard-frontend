export type RelationshipTier = "alliance" | "partnership" | "strained" | "confrontation" | "war";

export interface PartnerRelationship {
  partner: string;
  flag: string;
  tier: RelationshipTier;
  status: string;
  summary: string;
}

export const TIER_META: Record<RelationshipTier, { label: string; color: string; soft: string; rank: number }> = {
  alliance: { label: "Alliance", color: "#22a37a", soft: "rgba(34,163,122,0.14)", rank: 0 },
  partnership: { label: "Partnership", color: "#4a90e2", soft: "rgba(74,144,226,0.14)", rank: 1 },
  strained: { label: "Strained", color: "#d4912a", soft: "rgba(212,145,42,0.14)", rank: 2 },
  confrontation: { label: "Confrontation", color: "#e05252", soft: "rgba(224,82,82,0.14)", rank: 3 },
  war: { label: "War", color: "#b01e2f", soft: "rgba(176,30,47,0.2)", rank: 4 },
};

export const COUNTRY_RELATIONSHIPS: Record<string, PartnerRelationship[]> = {
  "United States": [
    { partner: "United Kingdom", flag: "🇬🇧", tier: "alliance", status: "Ally with friction", summary: "NATO ally; intel sharing. Iran-war base dispute (Mar); Trump: ties “more up” with PM Burnham; Chagos deal spat" },
    { partner: "Japan", flag: "🇯🇵", tier: "alliance", status: "Alliance", summary: "Security-treaty ally; leaders call 2026 a “new chapter”. Joint work on China, N. Korea, Quad and trilateral groupings" },
    { partner: "India", flag: "🇮🇳", tier: "partnership", status: "Close partnership", summary: "Strategic partner; Quad ties. 50% tariffs in 2025 strained ties; interim trade deal Feb 2026, wider deal unresolved" },
    { partner: "Canada", flag: "🇨🇦", tier: "strained", status: "Strained", summary: "Treaty ally, but in a trade dispute: 50% tariffs on some goods (Aug 2026). USMCA not extended; review continues" },
    { partner: "China", flag: "🇨🇳", tier: "strained", status: "Managed rivalry", summary: "Trade truce since Oct 2025; Trump state visit to Beijing, Xi at White House Sep 2026. Taiwan, tech still contested" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Sanctions largely remain in place over the Ukraine war. Mediated peace talks stalled; leader contacts continue" },
  ],
  Canada: [
    { partner: "France", flag: "🇫🇷", tier: "alliance", status: "Alliance", summary: "NATO allies; new defence-industrial agreement (Jun). Sep 20 Carney–Macron talks: space, energy, minerals, tech" },
    { partner: "United Kingdom", flag: "🇬🇧", tier: "alliance", status: "Alliance", summary: "NATO ally; applied to join the UK-led Joint Expeditionary Force (Sep 2026). Trade C$85bn a year, up a third since 2024" },
    { partner: "Mexico", flag: "🇲🇽", tier: "partnership", status: "Close partnership", summary: "Comprehensive Strategic Partnership and Action Plan 2025–28; CUSMA partners, both facing US tariff pressure" },
    { partner: "China", flag: "🇨🇳", tier: "partnership", status: "Pragmatic cooperation", summary: "Reset since Jan 2026: EV and canola tariff deal. Carney and Xi met again at APEC, Nov 17. Ontario’s Ford opposed EV cut" },
    { partner: "United States", flag: "🇺🇸", tier: "strained", status: "Strained", summary: "Allies, but in a trade war: 50% US tariffs on ~$20bn of goods since Aug; Canada hit back; talks show progress" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Backs Ukraine: $2.8bn military aid so far in 2026. Sanctioned 3,400+ individuals/entities, 600 vessels; latest Sep 2026" },
  ],
  "United Kingdom": [
    { partner: "Germany", flag: "🇩🇪", tier: "alliance", status: "Alliance", summary: "NATO ally; Kensington Treaty in force since Oct 8, 2026 (defence, security, growth). UK open to Germany in GCAP" },
    { partner: "France", flag: "🇫🇷", tier: "alliance", status: "Alliance", summary: "Lancaster House 2.0 defence pact; nuclear coordination; co-leads Ukraine “coalition of the willing”; joint drill, Oct" },
    { partner: "United States", flag: "🇺🇸", tier: "alliance", status: "Ally with friction", summary: "Iran-war rift under Starmer; Trump calls Chagos deal “terrible” but says ties are “more up” with PM Burnham" },
    { partner: "India", flag: "🇮🇳", tier: "partnership", status: "Close partnership", summary: "Comprehensive Strategic Partnership; CETA trade deal in force Jul 15, 2026; Vision 2035 roadmap; leaders’ call Jul" },
    { partner: "China", flag: "🇨🇳", tier: "partnership", status: "Cautious reset", summary: "Starmer’s Jan visit began a reset; Chinese mega-embassy approved. Burnham continues the cautious line; spy fears" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Ukraine aid up to £21.8bn; 3,400+ sanctions designations; 31 new measures on Oct 1. Moscow threatens UK facilities" },
  ],
  France: [
    { partner: "United Kingdom", flag: "🇬🇧", tier: "alliance", status: "Alliance", summary: "Lancaster House 2.0 defence pact; nuclear steering group; co-lead Ukraine coalition; first joint nuclear drill Oct" },
    { partner: "Germany", flag: "🇩🇪", tier: "alliance", status: "Ally with friction", summary: "EU core partners; FCAS fighter jet scrapped Jun 2026. Jul 17 talks revived defence and nuclear-deterrence cooperation" },
    { partner: "Italy", flag: "🇮🇹", tier: "partnership", status: "Close partnership", summary: "Quirinal Treaty is the base. Jun 25 Antibes summit: seven accords (defence, space, nuclear) after past friction" },
    { partner: "China", flag: "🇨🇳", tier: "partnership", status: "Cautious cooperation", summary: "Macron’s Dec 2025 state visit: pledges on trade and Ukraine, but few deals. Cognac, pork, EV tariff disputes persist" },
    { partner: "United States", flag: "🇺🇸", tier: "strained", status: "Strained", summary: "Ally, but clashes: Greenland, tariffs, Iran-war overflights. Trump threatened French wine tariffs; cordial at June G7" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Co-leads Ukraine’s “coalition of the willing”; navy boarded 5+ shadow-fleet tankers since Sep 2025; presses EU sanctions" },
  ],
  Germany: [
    { partner: "France", flag: "🇫🇷", tier: "alliance", status: "Ally with friction", summary: "EU core partners; FCAS fighter jet scrapped Jun 2026. Jul 17 talks revived defence and nuclear-deterrence cooperation" },
    { partner: "Italy", flag: "🇮🇹", tier: "partnership", status: "Close partnership", summary: "Jan 23 Rome summit: security-defence pact and action plan; 75 years of ties; aligned on EU competitiveness, Mercosur" },
    { partner: "Poland", flag: "🇵🇱", tier: "partnership", status: "Partner with friction", summary: "Govt consultations (Dec 2025) and a defence deal (Jun 2026). Friction: WWII reparations claim and German border checks" },
    { partner: "China", flag: "🇨🇳", tier: "partnership", status: "Cautious cooperation", summary: "Merz’s Feb 2026 Beijing visit: partnership talk, but ~€90bn deficit, rare-earth curbs and overcapacity worries remain" },
    { partner: "United States", flag: "🇺🇸", tier: "strained", status: "Strained", summary: "Iran-war spat with Trump led to a 5,000-troop US pullout (announced May) and 25% EU car tariffs; NATO ties hold" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Named Germany’s top security threat. Backs sanctions; no Taurus sent. Suspected Russian sabotage: Leipzig drone, Aug" },
  ],
  Italy: [
    { partner: "France", flag: "🇫🇷", tier: "partnership", status: "Close partnership", summary: "Quirinal Treaty is the base. Jun 25 Antibes summit: seven accords (defence, space, nuclear) after past friction" },
    { partner: "Germany", flag: "🇩🇪", tier: "partnership", status: "Close partnership", summary: "Jan 23 Rome summit: security-defence pact and action plan; 75 years of ties; aligned on EU competitiveness, Mercosur" },
    { partner: "China", flag: "🇨🇳", tier: "partnership", status: "Pragmatic cooperation", summary: "Left Belt and Road (2023) but signed a 3-year action plan (2024). Trade ~€75bn in 2025, tilted to Beijing; 2027 goal" },
    { partner: "Libya", flag: "🇱🇾", tier: "partnership", status: "Pragmatic partner", summary: "Dialogue with rival camps: Dbeibah in Rome (May), Saddam Haftar (Dec). Migration and energy (≈¼ of crude imports)" },
    { partner: "United States", flag: "🇺🇸", tier: "strained", status: "Strained", summary: "Iran-war rift: Rome refused offensive use of Sigonella; Trump hit Meloni and the pope; Rome: ties remain “solid”" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Backs EU sanctions and Kyiv; 13 aid packages, but only one in 2026; League opposes more. Rome summoned envoy (Apr)" },
  ],
  Japan: [
    { partner: "United States", flag: "🇺🇸", tier: "alliance", status: "Alliance", summary: "Security-treaty ally and core of Japan’s foreign policy. Teamwork on China, N. Korea, Quad and trilateral groupings" },
    { partner: "South Korea", flag: "🇰🇷", tier: "partnership", status: "Close partnership", summary: "Strategic partner; frequent leader “shuttle diplomacy”. Japan-U.S.-ROK coordination on North Korea and security" },
    { partner: "India", flag: "🇮🇳", tier: "partnership", status: "Close partnership", summary: "Special Strategic & Global Partnership (since 2014). Jul 2026 summit: AI, defence, economic security; no treaty" },
    { partner: "Australia", flag: "🇦🇺", tier: "partnership", status: "Close partnership", summary: "“Special Strategic Partner”. Reciprocal Access Agreement. Mogami frigate deal signed Apr 2026; joint exercises" },
    { partner: "China", flag: "🇨🇳", tier: "strained", status: "Strained", summary: "PM’s Nov 2025 Taiwan remarks sparked a rift; trade curbs, Senkaku and East China Sea tensions. Dialogue still open" },
    { partner: "Russia", flag: "🇷🇺", tier: "confrontation", status: "Confrontation", summary: "Condemns Ukraine invasion; joins G7 sanctions. Northern Territories dispute; Putin visited Etorofu Aug 2026" },
  ],
  Russia: [
    { partner: "China", flag: "🇨🇳", tier: "alliance", status: "Strategic alignment", summary: "Xi–Putin summit (May 20): 40+ deals, trade up ~20% in 2026, but no Power of Siberia 2 deal. Met again at APEC, Nov 18" },
    { partner: "India", flag: "🇮🇳", tier: "partnership", status: "Close partnership", summary: "Decades-old arms and oil ties; Putin visited Delhi Dec 2025. Oil buying cut under US sanctions; S-400s still due" },
    { partner: "United States", flag: "🇺🇸", tier: "strained", status: "Strained, but talking", summary: "Met at APEC (Nov 19); Dec 11 call set holiday truces and a prisoner swap. Sanctions stay; Ukraine deal still elusive" },
    { partner: "Japan", flag: "🇯🇵", tier: "strained", status: "Strained", summary: "Japan sanctions Russia, backs Ukraine. Putin visited Etorofu (Aug); Takaichi–Putin 30-min talks at APEC, Nov 18" },
    { partner: "Germany", flag: "🇩🇪", tier: "confrontation", status: "Confrontation", summary: "Berlin calls Russia its top threat; arms Ukraine, backs sanctions. Putin warned Merz Taurus use = joining the war" },
    { partner: "Ukraine", flag: "🇺🇦", tier: "war", status: "War", summary: "Full-scale war since Feb 2022; Putin demands all of Donbas. US-mediated talks continue; holiday truce set (Dec 11)" },
  ],
  China: [
    { partner: "Russia", flag: "🇷🇺", tier: "alliance", status: "Strategic alignment", summary: "Putin–Xi summit May 20: 40+ deals; trade up ~20% early 2026; no gas pipeline deal. Met again at APEC, Nov 18" },
    { partner: "South Korea", flag: "🇰🇷", tier: "partnership", status: "Warming partnership", summary: "Third Xi–Lee summit in 10 months (Nov 18): FTA services talks concluded; panda pair coming; Yellow Sea unresolved" },
    { partner: "India", flag: "🇮🇳", tier: "partnership", status: "Cautious thaw", summary: "Xi–Modi met Sep 12 at BRICS; flights back, border trade reopened Aug 1. Trade $151bn, India’s deficit above $100bn" },
    { partner: "United States", flag: "🇺🇸", tier: "strained", status: "Managed détente", summary: "3rd Xi–Trump meeting of 2026 (Nov 19): “strategic stability” pledge; truce extension agreed in principle. Taiwan, AI tense" },
    { partner: "Japan", flag: "🇯🇵", tier: "strained", status: "Strained", summary: "Deep freeze since Takaichi’s Nov 2025 Taiwan remarks: seafood ban, travel warning, no government talks yet" },
    { partner: "Philippines", flag: "🇵🇭", tier: "confrontation", status: "Confrontation", summary: "Jul clashes at Second Thomas and Scarborough; baton blow, water cannon. ASEAN–China sea code missed 2026 target" },
  ],
  India: [
    { partner: "United States", flag: "🇺🇸", tier: "partnership", status: "Close partnership", summary: "Trade deal signed at the G20 (Dec 14) after 2025 tariffs of up to 50%. Quad talks revived in 2026" },
    { partner: "Japan", flag: "🇯🇵", tier: "partnership", status: "Close partnership", summary: "Special Strategic & Global Partnership. Jul 1–3 summit: first defence co-development deal, ¥10tn investment goal" },
    { partner: "Russia", flag: "🇷🇺", tier: "partnership", status: "Close partnership", summary: "Decades-old arms and oil ties; Putin visited Delhi Dec 2025. Oil buying cut under US sanctions; S-400s still due" },
    { partner: "Australia", flag: "🇦🇺", tier: "partnership", status: "Close partnership", summary: "Comprehensive Strategic Partnership; 3rd summit in Melbourne (Jul 8–10): defence pact; CECA trade deal pending" },
    { partner: "China", flag: "🇨🇳", tier: "partnership", status: "Cautious thaw", summary: "Xi–Modi met Sep 12 at BRICS in Delhi; flights and border trade resumed. $100bn+ deficit, border and Tibet issues remain" },
    { partner: "Pakistan", flag: "🇵🇰", tier: "confrontation", status: "Confrontation", summary: "Ceasefire since May 2025, but Indus Waters Treaty remains in abeyance, border shut, trade suspended; only hotlines work" },
  ],
};

/** Split a summary into short, scannable points. Avoids splitting on initials such as "N. Korea". */
export function summaryToPoints(summary: string): string[] {
  return summary
    .split(/;\s+|(?<!\b[A-Z])\.\s+(?=[A-Z0-9$£€¥“])/)
    .map((part) => part.trim().replace(/\.$/, ""))
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
}
