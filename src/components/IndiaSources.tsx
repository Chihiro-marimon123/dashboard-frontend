import ProfileSources from "./ProfileSources";

const sources = [
  ["United States", [
    ["White House via GovInfo · February 2026 interim trade framework", "https://www.govinfo.gov/content/pkg/DCPD-202600084/html/DCPD-202600084.htm"],
  ], [
    ["Dawn · Signing at the G20 summit", "https://www.dawn.com/news/2051374/us-india-sign-trade-deal-on-g20-summit-sidelines"],
    ["Al Jazeera · Trade agreement announcement", "https://www.aljazeera.com/economy/2026/12/14/us-and-india-announce-trade-deal-at-g20-summit"],
    ["Business Today · Rubio’s remarks before the summit", "https://www.businesstoday.in/amp/latest/economy/story/g20-summit-wont-announce-india-us-trade-deal-says-rubio-ahead-of-pm-modis-visit-572248-2026-12-10"],
  ]],
  ["China", [
    ["China’s Foreign Ministry · Wang Yi’s March remarks", "https://www.mfa.gov.cn/mfa_eng./wjbzhd/202603/t20260308_11870566.html"],
    ["China’s Foreign Ministry · Jaishankar meeting, July 22", "https://www.mfa.gov.cn/eng/wjbzhd/202607/t20260723_11990983.html"],
  ], [
    ["Reuters via bdnews24 · Jaishankar–Wang talks and border trade", "https://bdnews24.com/neighbours/d3e367164d03"],
    ["The Wire · Modi–Xi meeting", "https://m.thewire.in/article/diplomacy/modi-xi-meet-at-brics-summit-chinese-leader-calls-ties-worth-cherishing/amp?utm=relatedarticles"],
    ["Carnegie · India’s path forward with China", "https://carnegieendowment.org/india/research/2026/07/threading-the-needle-indias-path-forward-with-china"],
  ]],
  ["Japan", [
    ["Japan’s Foreign Ministry · Japan–India relations", "https://www.mofa.go.jp/s_sa/sw/in/pageite_000001_00005.html"],
    ["Japan’s Foreign Ministry · Outcomes of Takaichi’s visit (PDF)", "https://www.mofa.go.jp/files/101054641.pdf"],
    ["India’s Press Information Bureau · Japan visit", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280587&lang=1"],
    ["Indian Prime Minister’s Office · 16th annual summit joint statement", "https://www.pmindia.gov.in/en/news_updates/16th-india-japan-annual-summit-joint-statement/"],
  ], [
    ["Nippon.com · India–Japan analysis", "https://www.nippon.com/en/in-depth/d01260/"],
    ["AP via WTOP · Defence and economic security ties", "https://wtop.com/world/2026/07/indias-modi-and-japans-takaichi-expand-defense-and-economic-security-ties/"],
    ["Taipei Times · Economic relations", "https://www.taipeitimes.com/News/biz/archives/2026/07/05/2003860236"],
  ]],
  ["Pakistan", [
    ["US Congressional Research Service · 2025 conflict (PDF)", "https://www.congress.gov/crs_external_products/IF/PDF/IF13000/IF13000.2.pdf"],
  ], [
    ["ISAS · Indus Waters Treaty, August 2026", "https://www.isas.nus.edu.sg/papers/the-indus-waters-treaty-india-pakistan-tensions-persist/"],
    ["Business Today · India’s conditions for Pakistan", "https://www.businesstoday.in/india/story/indus-waters-treaty-wont-operate-in-current-form-india-lays-out-its-condition-for-pakistan-544101-2026-07-21?utm_source=rssfeed"],
    ["Dawn · No war, but no peace", "https://www.dawn.com/news/1999054"],
    ["Reuters via bdnews24 · India–Pakistan relations", "https://bdnews24.com/world/4e1a37edd712"],
  ]],
  ["Russia", [], [
    ["CBS News · Putin’s December 2025 visit", "https://www.cbsnews.com/amp/news/russia-ukraine-war-india-putin-trump-russian-fuel-energy-exports-sanctions"],
    ["Antara · S-400 deliveries, citing Sputnik", "https://www.antaranews.com/berita/5722100/putin-modi-bahas-pengiriman-sistem-rudal-antipesawat-s-400-ke-india"],
  ]],
  ["Australia", [
    ["Australian Prime Minister · Third annual summit joint statement", "https://www.pm.gov.au/media/australia-india-joint-statement"],
    ["Australian Prime Minister · Joint declaration on defence and security cooperation", "https://www.pm.gov.au/media/australia-india-joint-declaration-defence-security-cooperation"],
    ["India’s Press Information Bureau · Australia visit", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2282687&lang=1"],
    ["Indian Ministry of External Affairs · Bilateral brief (PDF)", "https://www.mea.gov.in/Portal/ForeignRelation/India-Australia-072026.pdf"],
  ], [
    ["Asialink · Modi’s Australia visit", "https://asialink.unimelb.edu.au/diplomacy/insights/modis-australia-visit-cementing-strategic-partnership-uncertain-indo-pacific/"],
  ]],
] as const;

export default function IndiaSources({ fullscreen = false }) {
  return (
    <ProfileSources sources={sources} fullscreen={fullscreen}>
      <p>The US summary may change as more details emerge. At the time of writing, coverage of the December 2026 trade deal was only a day or two old and did not include all the terms.</p>
      <p style={{ marginTop: 10 }}>The search found no recent Indian or Pakistani government pages on the dispute. The Pakistan summary draws mainly on analysts, Pakistani media and Indian officials quoted in the press.</p>
      <p style={{ marginTop: 10 }}>The Russia summary follows the Russia profile and relies on reporting sourced to Sputnik for the S-400 details.</p>
    </ProfileSources>
  );
}
