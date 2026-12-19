import ProfileSources from "./ProfileSources";

const sources = [
  ["Japan", [
    ["Japan’s Foreign Ministry · Motegi–Rubio meeting", "https://www.mofa.go.jp/na/na1/us/pageite_000001_01481.html"],
    ["Japan’s Foreign Ministry · Japan–US relations", "https://www.mofa.go.jp/region/n-america/us/index.html"],
    ["Takaichi’s alliance message · Foreign Ministry text via World and Japan", "https://worldjpn.net/documents/texts/exdpm/20260219.S2E.html"],
  ], []],
  ["Canada", [
    ["CRS · August 2026 tariffs and the US decision against renewing USMCA", "https://www.everycrsreport.com/changes/2026-08-28_IF12595_74057215ccaa2953dcce172d0b724e1bea76429a__2026-09-16_IF12595_dbd896b9dffddbf3ab323fddf784bf32fa80ffaf.html"],
  ], []],
  ["Russia", [
    ["CRS · Russia’s war against Ukraine, diplomatic talks and sanctions", "https://www.everycrsreport.com/changes/2026-05-22_IN12534_76e09608bc7e32681ebf9aaf6ca067dacfc4cf7a__2026-08-07_IN12534_be31eb88b796c2e2e6fdb2c1f628c034f193019e.html"],
  ], [
    ["IDN Financials via Reuters · Peskov on stalled talks and contacts between leaders", "https://www.idnfinancials.com/news/68619/russia-hopes-us-mediated-peace-talks-with-ukraine-will-resume-soon"],
  ]],
  ["India", [
    ["Indian Ministry of External Affairs · India–Japan brief, used only for Quad context (PDF)", "https://www.mea.gov.in/Portal/ForeignRelation/India-Japan-Bilateral-Brief-for-website.pdf"],
  ], [
    ["The Express Tribune · Modi’s Sept 30 statement on the comprehensive global strategic partnership", "https://tribune.com.pk/story/2632291/modi-trump-discuss-india-us-trade-defense-energy-ties?amp=1"],
    ["Stimson Center · February 2026 trade deal", "https://www.stimson.org/?p=116167"],
    ["AP via Las Vegas Sun · Rubio’s India visit", "https://lasvegassun.com/news/2026/may/25/rubios-visit-to-india-focuses-on-us-trade-tensions/"],
  ]],
  ["China", [], [
    ["Business Today · White House closing statement on Xi’s visit", "https://www.businesstoday.com.my/2026/09/26/us-president-trump-president-xi-wrap-up-white-house-visit/"],
    ["Reuters via TimesLive · Beijing summit", "https://www.timeslive.co.za/news/world/2026-05-14-chinas-xi-hails-trade-progress-in-trump-summit-warns-on-taiwan/"],
    ["Brookings · Summit preview", "https://www.brookings.edu/articles/what-will-happen-when-trump-meets-xi/"],
  ]],
  ["United Kingdom", [], [
    ["Express & Star · Trump meets Burnham", "https://www.expressandstar.com/uk-news/us-uk-relationship-more-up-with-burnham-than-starmer-trump-claims-9147163"],
    ["Reuters via AOL · Starmer on the Iran war dispute", "https://www.aol.com/articles/uk-pm-starmer-address-press-130525834.html"],
  ]],
] as const;

export default function USSources({ fullscreen = false }) {
  return (
    <ProfileSources sources={sources} fullscreen={fullscreen} showMissingOfficial={false}>
      <p>Few original State Department or White House pages were available for this review. The summaries rely heavily on news reports and Congressional Research Service (CRS) briefs.</p>
      <p style={{ marginTop: 10 }}>The NATO and treaty ally labels for Canada and the UK reflect general background knowledge. This review did not independently verify those labels or the size of the Mogami frigate deal. The source notes omit the unverified deal size.</p>
    </ProfileSources>
  );
}
