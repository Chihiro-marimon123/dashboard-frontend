import ProfileSources from "./ProfileSources";

const ukraineFactsheet = "https://www.gov.uk/government/publications/uk-support-to-ukraine-factsheet/uk-support-to-ukraine-factsheet";

const sources = [
  ["Germany", [
    ["UK government · Berlin joint statement, Oct 8", "https://www.gov.uk/government/news/joint-uk-germany-statement-berlin-8-october-2026"],
    ["German government · Kensington Treaty enters into force", "https://www.bundesregierung.de/breg-en/news/chancellor-merz-uk-pm-burnham-2456444"],
    ["German government · Joint statement", "https://www.bundesregierung.de/breg-de/aktuelles/joint-statement-germany-united-kingdom-2456348"],
  ], [
    ["Deutschland.de · Burnham’s offer of GCAP fighter jet cooperation", "https://www.deutschland.de/en/news/burnham-offers-merz-fighter-jet-cooperation"],
  ]],
  ["France", [
    ["UK Ministry of Defence · First joint nuclear exercise, Oct 20–21", "https://gov.uk/government/news/uk-france-deepen-nuclear-defence-ties-in-first-joint-exercise"],
    ["Élysée · UK–France Nuclear Steering Group", "https://www.elysee.fr/en/emmanuel-macron/2026/11/10/uk-france-nuclear-steering-group-advances-progress-under-northwood-declaration"],
    ["UK government · UK and France co-lead the Coalition of the Willing", ukraineFactsheet],
  ], [
    ["RUSI · Analysis of the joint exercise", "https://www.rusi.org/explore-our-research/publications/commentary/operation-rummy-franco-british-nuclear-cooperation-strengthens-european-deterrence"],
  ]],
  ["United States", [], [
    ["LBC · First Trump–Burnham meeting and Chagos", "https://www.lbc.co.uk/politics/uk-politics/burnham-meets-with-trump-for-first-time/"],
    ["Euronews · Review of the Chagos deal", "https://www.euronews.com/2026/09/23/uk-to-review-chagos-deal-after-trump-tells-burnham-it-is-terrible"],
    ["Gulf News · Trump’s “terrible deal” remark", "https://gulfnews.com/world/mena/trump-tells-uks-burnham-we-can-do-business-but-blasts-terrible-chagos-deal-1.500684385"],
    ["Reuters via AOL · Dispute over use of UK bases during the Iran war under Starmer (not rechecked in this review)", "https://www.aol.com/articles/uk-pm-starmer-address-press-130525834.html"],
  ]],
  ["Russia", [
    ["UK government · 31 new sanctions, Oct 1", "https://gov.uk/government/news/new-uk-sanctions-target-kremlin-war-chest-propagandists-and-torturers"],
    ["UK government · Up to £21.8 billion in Ukraine support", ukraineFactsheet],
  ], [
    ["Trade Compliance Resource Hub via LexBlog · 3,400+ designations", "https://www.lexblog.com/2026/10/05/uk-sanctions-update-new-russia-package-targets-lng-shadow-fleet-propagandists-and-human-rights-abusers/"],
    ["Al Jazeera · Russia’s threats to the UK", "https://www.aljazeera.com/news/2026/8/18/why-is-russia-threatening-uk-with-consequences-over-ukraine-drones"],
    ["The Guardian via The Irish Times · Russian warnings over drones", "https://www.irishtimes.com/world/europe/2026/08/18/russia-warns-uk-will-pay-price-for-supplying-drones-to-ukraine/"],
  ]],
  ["China", [
    ["UK government · Starmer’s January visit", "https://www.gov.uk/government/news/prime-minister-to-promise-a-consistent-pragmatic-partnership-with-china-to-make-uk-better-off"],
    ["China’s Foreign Ministry · Xi–Burnham call, Sept 8", "https://www.mfa.gov.cn/eng/xw/zyxw/202609/t20260908_12018669.html"],
  ], [
    ["NPR · Starmer–Xi talks and the proposed embassy", "https://www.npr.org/2026/01/29/g-s1-107743/starmer-and-xi-call-for-deeper-uk-ties"],
    ["Al Jazeera · Starmer’s objectives in China", "https://www.aljazeera.com/news/2026/1/29/why-is-the-uks-keir-starmer-in-china-and-what-does-he-want-to-achieve"],
    ["Chatham House · Beijing’s leverage", "https://www.chathamhouse.org/2026/01/starmers-china-visit-big-story-beijings-invisible-leverage-warrants-greater-scrutiny"],
    ["PA via The Irish News · Burnham promises “pragmatic co-operation”", "https://www.irishnews.com/news/uk/burnham-promises-frank-and-constructive-engagement-with-china-in-call-with-xi-GTBAAHWOWBL5FOVVISVSQ2XORI/"],
  ]],
  ["India", [
    ["Indian Ministry of External Affairs · India–UK relations (PDF)", "https://www.mea.gov.in/Portal/ForeignRelation/India-UK-2307.pdf"],
    ["Indian Ministry of Commerce · Trade agreement (PDF)", "https://www.commerce.gov.in/files/d-m-y/1.pdf"],
    ["Indian Prime Minister’s Office · Modi on CETA entering into force", "https://www.pmindia.gov.in/?p=16882761"],
  ], [
    ["The Tribune · Modi–Burnham call, July 31", "https://www.tribuneindia.com/news/world/pm-modi-speaks-with-uk-pm-burnham-says-will-work-closely-to-fully-harness-trade-opportunities-under-india-uk-ceta/"],
  ]],
] as const;

export default function UKSources({ fullscreen = false }) {
  return <ProfileSources sources={sources} fullscreen={fullscreen} showMissingOfficial={false} />;
}
