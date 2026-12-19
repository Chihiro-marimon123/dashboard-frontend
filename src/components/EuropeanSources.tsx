import ProfileSources from "./ProfileSources";

const bilateralOfficial = [
  ["German Federal Foreign Office · Germany–Italy relations", "https://www.auswaertiges-amt.de/en/aussenpolitik/laenderinformationen/italien-node/italy/227948"],
  ["German government · Merz and Meloni in Rome (German)", "https://www.bundesregierung.de/breg-de/aktuelles/merz-meloni-regierungskonsultationen-2403860"],
  ["German–Italian Plan of Action (PDF)", "https://www.bundesregierung.de/resource/blob/992814/2404236/b5f00c47bb43f51a6fc37acfa285048b/2026-01-27-protocol-on-a-german-italian-plan-of-action-for-strategic-bilateral-and-eu-cooperation-data.pdf?download=1"],
] as const;
const bilateralNews = [
  ["Euronews · Rome summit", "https://www.euronews.com/2026/01/23/italy-germany-summit-meloni-and-merz-push-for-an-autonomous-competitive-europe"],
  ["OSW · German–Italian consultations", "https://www.osw.waw.pl/en/publikacje/analyses/2026-01-27/a-reserve-tandem-german-italian-intergovernmental-consultations"],
] as const;

const Italy = [
  ["France", [
    ["Élysée · Joint statement, June 25, 2026", "https://www.elysee.fr/en/emmanuel-macron/2026/06/25/franco-italian-joint-statement"],
    ["Élysée · 36th Franco-Italian summit (French)", "https://www.elysee.fr/emmanuel-macron/2026/06/25/36e-sommet-franco-italien"],
  ], []],
  ["China", [
    ["Italian Foreign Ministry · China strategy, April 2026", "https://www.esteri.it/en/sala_stampa/archivionotizie/interviste/2026/04/stabilita-globale-ed-export-la-strategia-italiana-nelle-relazioni-con-la-cina-china-daily/"],
    ["Italian Foreign Ministry · Tajani meets Li Xi", "https://www.esteri.it/en/sala_stampa/archivionotizie/comunicati/2024/10/il-ministro-tajani-incontra-li-xi-membro-dellufficio-politico-del-pc-cinese/"],
  ], [
    ["Free Malaysia Today · Trade rebalancing and the 2027 deadline", "https://www.freemalaysiatoday.com/category/business/2026/04/17/china-touts-italy-trade-ties-even-as-data-casts-doubt-on-rebalancing-plan"],
    ["AP via Fortune · 2024 action plan", "https://fortune.com/europe/2024/07/29/italys-prime-minister-giorgia-meloni-vows-to-reset-relations-with-china-signs-three-year-action-plan-in-midst-of-eu-china-trade-war/"],
    ["China Observers · Italy–China relations", "https://chinaobservers.eu/?p=11243"],
  ]],
  ["Libya", [], [
    ["Al Jazeera · Italy’s response to strikes off Libya", "https://www.aljazeera.com/news/2026/11/26/why-is-italy-angry-with-ukraine-for-striking-russian-ships-off-libya"],
    ["Il Sole 24 Ore · Saddam Haftar in Rome", "https://en.ilsole24ore.com/art/saddam-haftar-in-rome-meets-tajani-piantedosi-and-crosetto-ukrainian-attacks-in-libya-AJc4BsaC"],
    ["Agenzia Nova · Dbeibah’s visit", "https://www.agenzianova.com/en/news/libia-il-premier-dabaiba-oggi-a-roma-domani-lincontro-con-meloni/"],
    ["Euronews Italia · May 7 meeting", "https://it.euronews.com/2026/05/07/energia-stabilita-della-libia-e-sicurezza-nel-sahel-meloni-si-coordina-con-dbeibeh-e-rubio"],
  ]],
  ["Germany", bilateralOfficial, bilateralNews],
  ["United States", [], [
    ["Al Jazeera · Rubio’s visit", "https://aljazeera.com/news/2026/5/8/italy-us-ties-strained-as-pope-and-iran-war-dominate-talks"],
    ["AP via PBS · Trump and Meloni", "https://www.pbs.org/newshour/world/trump-decries-italys-meloni-for-siding-with-the-pope-and-not-supporting"],
    ["Euronews · Military ties and the alliance", "https://www.euronews.com/my-europe/2026/05/06/us-troop-pullout-from-italy-military-interdependence-interests-in-europe-prevail"],
    ["Il Sole 24 Ore · Mending ties", "https://en.ilsole24ore.com/art/trump-crosetto-hegseth-tajani-and-rubio-italia-and-the-us-have-grown-apart-in-recent-times-AId1SyfD"],
  ]],
  ["Russia", [
    ["Italian Foreign Ministry · Support for Ukraine", "https://www.esteri.it/en/temi/aree_geografiche/europa/litalia-a-sostegno-dellucraina/"],
  ], [
    ["Reuters via Internazionale · Coalition split over Ukraine, Dec 9", "https://www.internazionale.it/ultime-notizie-reuters/2026/12/09/italy-vows-to-keep-backing-ukraine-despite-coalition-split"],
    ["Kyiv Independent · Italy summons Russian ambassador", "https://kyivindependent.com/italy-summons-russian-ambassador-after-pro-kremlin-tv-host-insults-meloni/"],
    ["ANSA · Meloni’s openness to talks", "https://www.ansa.it/english/news/politics/2026/12/02/kremlim-adopted-sly-interpretation-of-melonis-comments-on-talks-tajani_071a1c19-b0c2-4b97-82c5-39b1be2fc3ca.html"],
  ]],
] as const;

const Germany = [
  ["France", [], [
    ["Euronews · Why FCAS failed", "https://www.euronews.com/2026/06/09/why-the-franco-german-fcas-fighter-jet-project-has-failed"],
    ["Euronews · July 17 defence talks", "https://www.euronews.com/2026/07/17/merz-hosts-macron-in-cologne-for-key-defence-talks-one-month-after-fcas-initiative-collaps"],
    ["Defense News · Nuclear deterrence offer", "https://www.defensenews.com/global/europe/2026/07/22/backed-by-france-macron-sees-germany-as-nuclear-deterrence-vanguard-in-europe/"],
    ["Ifri · France–Germany relations", "https://www.ifri.org/en/regions/europe/germany/france-germany-relations?page=0"],
  ]],
  ["Russia", [], [
    ["OSW · Merz’s Russia policy", "https://www.osw.waw.pl/en/publikacje/osw-commentary/2026-05-13/a-new-ostpolitik-ukraine-a-priority-merz-government"],
    ["Il Foglio · Taurus missile deliveries", "https://www.ilfoglio.it/en/world/2026/08/26/news/merz-puts-the-brakes-on-taurus-deliveries-to-ukraine-whilst-london-and-paris-step-up-missile-production--405590"],
    ["FPRI · Leipzig drone incident (PDF)", "https://www.fpri.org/wp-content/uploads/2026/10/germanys-defense-shift-oct-2026.pdf"],
  ]],
  ["United States", [
    ["Deutschland.de · Merz on NATO partnership, May 16", "https://www.deutschland.de/en/news/friedrich-merz-the-us-and-germany-are-strong-partners-in-nato"],
  ], [
    ["Al Jazeera · US–Germany tensions", "https://aljazeera.com/news/2026/5/6/a-stress-test-us-germany-rift-widens-as-iran-war-drags-on"],
    ["AP via Fortune · US troop withdrawal", "https://www.fortune.com/2026/05/01/us-troop-withdrawal-5000-germany-trump-merz-iran-war/"],
    ["Al Jazeera · Merz downplays the rift", "https://www.aljazeera.com/amp/economy/2026/5/3/germanys-merz-downplays-rift-with-washington-despite-us-troop-drawdown"],
  ]],
  ["Poland", [
    ["German government · 17th German–Polish consultations (German)", "https://www.bundesregierung.de/breg-de/aktuelles/pressekonferenzen/deutsch-polnische-regierungskonsultationen-2397042"],
  ], [
    ["Foreign Policy · Germany and Poland, January 2026", "https://foreignpolicy.com/2026/01/29/germany-poland-europe-eu-special-relationship/"],
    ["AP via WTOP · June defence deal", "https://wtop.com/europe/2026/06/germany-and-poland-to-sign-a-new-defense-deal-as-balance-of-power-in-europe-shifts/"],
    ["Euronews · December consultations", "https://www.euronews.com/2025/12/02/tensions-between-germany-and-poland-fuel-security-fears-amid-russian-aggression"],
    ["Notes from Poland · Bundestag debate", "https://notesfrompoland.com/2026/06/11/german-parliament-debates-relations-with-equal-partner-poland/"],
  ]],
  ["Italy", bilateralOfficial, bilateralNews],
  ["China", [], [
    ["NBC News · Merz’s Beijing visit", "https://www.nbcnews.com/world/asia/german-leader-friedrich-merz-hails-china-ties-seeks-reset-beijing-rcna260759"],
    ["OSW · Germany’s China policy", "https://www.osw.waw.pl/en/publikacje/analyses/2026-03-02/assertiveness-retreat-merz-visits-china"],
    ["Reuters via Dawn · Germany–China relations", "https://www.dawn.com/news/1975828"],
  ]],
] as const;

export default function EuropeanSources({ country, fullscreen = false }: {
  country: "Italy" | "Germany";
  fullscreen?: boolean;
}) {
  return <ProfileSources key={country} sources={country === "Italy" ? Italy : Germany}
    government={country === "Italy" ? "Italian" : "German"} fullscreen={fullscreen} />;
}
