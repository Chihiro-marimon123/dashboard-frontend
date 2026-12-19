import ProfileSources from "./ProfileSources";

const sources = [
  ["Mexico", [
    ["PMO · Canada–Mexico partnership announcement", "https://www.pm.gc.ca/en/news/news-releases/2025/09/18/prime-minister-carney-announces-new-partnership-mexico-elevate-ties"],
    ["PMO · Meeting readout", "https://www.pm.gc.ca/en/node/51652"],
  ], []],
  ["France", [
    ["PMO · Paris visit, June 2026", "https://www.pm.gc.ca/en/news/news-releases/2026/06/12/prime-minister-carney-deepens-partnership-france-across-trade-defence-advanced-technologies"],
    ["PMO · Saint-Pierre-et-Miquelon meeting, Sept 20", "https://www.pm.gc.ca/en/node/54040"],
    ["PMO · G7 summit follow-ups", "https://www.pm.gc.ca/en/news/news-releases/2026/06/17/prime-minister-carney-secures-new-partnerships-defence-and-critical"],
  ], []],
  ["United Kingdom", [
    ["PMO · Carney–Burnham meeting", "https://www.pm.gc.ca/en/node/54087"],
    ["PMO · European visit", "https://www.pm.gc.ca/en/node/54092"],
    ["PMO · Source for the Canada–UK trade figure", "https://www.pm.gc.ca/en/node/53402"],
  ], []],
  ["Russia", [
    ["Global Affairs Canada · Sanctions against Russia", "https://www.international.gc.ca/world-monde/international_relations-relations_internationales/sanctions/russia-russie.aspx"],
    ["Canada Gazette · Sanctions regulation, September 2026", "https://gazette.gc.ca/rp-pr/p2/2026/2026-09-23/html/sor-dors188-eng.html"],
    ["Department of National Defence · Support for Ukraine", "https://www.canada.ca/en/department-national-defence/news/2026/02/government-of-canada-reaffirms-unwavering-support-for-ukraine-four-years-into-russias-full-scale-invasion.html"],
  ], []],
  ["United States", [
    ["US Congressional Research Service · US–Canada trade relations via EveryCRSReport", "https://www.everycrsreport.com/changes/2026-08-28_IF12595_74057215ccaa2953dcce172d0b724e1bea76429a__2026-09-16_IF12595_dbd896b9dffddbf3ab323fddf784bf32fa80ffaf.html"],
  ], [
    ["Al Jazeera · Trade talks, Nov 1", "https://www.aljazeera.com/news/2026/11/1/carney-signals-progress-on-canada-us-trade-deal-talks-as-midterms-loom"],
    ["AP via The Atlanta Journal-Constitution · Progress in trade talks, Nov 14", "https://www.ajc.com/news/2026/11/canadas-carney-reports-progress-in-trade-talks-with-trump-as-he-expands-ties-with-asia/"],
  ]],
  ["China", [], [
    ["Al Jazeera · January electric vehicle and canola agreement", "https://www.aljazeera.com/economy/2026/1/16/canada-china-strike-trade-deals-to-slash-tariffs-on-evs-canola"],
    ["Canadian Press via Advisor.ca · Tariffs and quotas", "https://www.advisor.ca/economy/policy/carney-reaches-landmark-tariff-quota-deal-with-china-on-evs-canola/"],
    ["Business Standard · Xi–Carney meeting at APEC", "https://www.business-standard.com/world-news/xi-carney-seek-closer-china-canada-ties-amid-strained-us-relations-126111700202_1.html"],
  ]],
] as const;

export default function CanadaSources({ fullscreen = false }) {
  return (
    <ProfileSources sources={sources} fullscreen={fullscreen} government="Canadian">
      <p>PMO refers to Canada’s Prime Minister’s Office. The US Congressional Research Service prepared the trade report for the US Congress.</p>
    </ProfileSources>
  );
}
