import ProfileSources from "./ProfileSources";

const sources = [
  ["China", [
    ["Kremlin · May Putin–Xi summit", "http://kremlin.ru/events/president/news/79787"],
  ], [
    ["AP via PBS · May summit in Beijing", "https://www.pbs.org/newshour/world/putin-and-xi-hail-their-friendship-and-growing-energy-trade-at-their-meeting-in-beijing"],
    ["Carnegie · Why the pipeline deal remains unsigned", "https://carnegieendowment.org/russia-eurasia/politika/2026/05/china-russia-no-pipeline"],
    ["Chatham House · Limits of the partnership", "https://www.chathamhouse.org/2026/05/china-and-russias-strategic-duo-endures-its-limits-are-clear"],
    ["AP via OPB · November summit in Shenzhen", "https://www.opb.org/article/2026/11/19/takeaways-from-the-historic-summit-among-trump-xi-and-putin/"],
  ]],
  ["India", [], [
    ["CBS News · Putin’s December 2025 visit", "https://www.cbsnews.com/amp/news/russia-ukraine-war-india-putin-trump-russian-fuel-energy-exports-sanctions"],
    ["Dawn · India–Russia summit", "https://www.dawn.com/news/1959331"],
    ["Antara · S-400 deliveries", "https://www.antaranews.com/berita/5722100/putin-modi-bahas-pengiriman-sistem-rudal-antipesawat-s-400-ke-india"],
  ]],
  ["Japan", [
    ["Japan’s Prime Minister’s Office · Statement on Putin’s Etorofu visit", "https://japan.kantei.go.jp/105/speech/202608/0813kaiken.html"],
  ], [
    ["The Irish Times · Putin’s Etorofu visit", "https://www.irishtimes.com/world/europe/2026/08/13/absolutely-unacceptable-japan-condemns-visit-by-putin-to-disputed-islands/"],
    ["Jiji Press · Takaichi–Putin talks", "https://english.adnkronos.com/2026/11/19/japanese-russian-leaders-hold-1st-direct-talks-in-7-years/"],
    ["Carnegie · Limited confrontation", "https://carnegieendowment.org/russia-eurasia/politika/2026/10/russia-japan-limited-confrontation"],
    ["Nippon.com · Japan–Russia relations timeline", "https://www.nippon.com/en/features/h00338/japan-russia-and-the-northern-territories.html"],
  ]],
  ["Ukraine", [], [
    ["Al Jazeera · Peace talks, Dec 10", "https://aljazeera.com/news/2026/12/10/ukraine-us-and-europe-weigh-peace-talks-with-russia"],
    ["Al Jazeera · US envoys in Moscow, Nov 12", "https://aljazeera.com/news/2026/11/12/us-envoys-arrive-in-moscow-for-russia-ukraine-talks-with-putin"],
    ["RFE/RL · Russia’s demand for the Donbas", "https://www.rferl.org/amp/33612090.html"],
  ]],
  ["United States", [], [
    ["The Moscow Times · Holiday ceasefire", "https://www.themoscowtimes.com/2026/12/11/putin-agrees-to-holiday-ceasefire-in-ukraine-a812512"],
    ["CBS News · Trump–Xi–Putin meeting", "https://www.cbsnews.com/news/trump-xi-putin-china-apec-summit/"],
    ["Reuters via Al-Monitor · US–China talks on Ukraine", "https://www.al-monitor.com/originals/2026/11/us-china-can-help-end-ukraine-war-trump-tells-xi-trilateral-putin"],
  ]],
  ["Germany", [], [
    ["OSW · Merz’s Russia policy", "https://www.osw.waw.pl/en/publikacje/osw-commentary/2026-05-13/a-new-ostpolitik-ukraine-a-priority-merz-government"],
    ["Il Foglio · Taurus missile deliveries", "https://www.ilfoglio.it/en/world/2026/08/26/news/merz-puts-the-brakes-on-taurus-deliveries-to-ukraine-whilst-london-and-paris-step-up-missile-production--405590"],
    ["ZDF · Zakharova’s warning", "https://www.zdfheute.de/politik/ausland/taurus-ukraine-krieg-russland-sacharowa-100.html"],
  ]],
] as const;

export default function RussiaSources({ fullscreen = false }) {
  return <ProfileSources sources={sources} fullscreen={fullscreen} />;
}
