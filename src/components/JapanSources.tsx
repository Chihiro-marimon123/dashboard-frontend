import ProfileSources from "./ProfileSources";

const sources = [
  ["United States", [
    ["Japan’s Foreign Ministry · Motegi–Rubio meeting", "https://www.mofa.go.jp/na/na1/us/pageite_000001_01481.html"],
    ["Japan’s Foreign Ministry · Japan–US relations", "https://www.mofa.go.jp/region/n-america/us/index.html"],
    ["Takaichi’s alliance message · Foreign Ministry text via World and Japan", "https://worldjpn.net/documents/texts/exdpm/20260219.S2E.html"],
  ], []],
  ["China", [
    ["Japan’s Foreign Ministry · Takaichi–Xi summit, Oct 31, 2025", "https://www.mofa.go.jp/a_o/c_m1/cn/pageite_000001_01352.html"],
    ["Japan’s Prime Minister’s Office · Summit summary", "https://japan.kantei.go.jp/104/diplomatic/202510/31china.html"],
    ["China’s Foreign Ministry · Summit readout", "https://www.mfa.gov.cn/eng/xw/zyxw/202511/t20251101_11745380.html"],
  ], [
    ["NPR · Taiwan dispute, December 2025", "https://www.npr.org/2025/12/05/g-s1-100860/china-japan-feud-over-taiwan"],
    ["Jiji Press via Adnkronos · Relations one year on", "https://english.adnkronos.com/?p=31265"],
    ["Al Jazeera · Japan’s efforts to rebuild ties, August 2026", "https://aljazeera.com/news/2026/8/26/is-japan-trying-to-build-bridges-with-china-after-taiwan-spat"],
  ]],
  ["South Korea", [
    ["Japan’s Foreign Ministry · Andong summit, May 19", "https://www.mofa.go.jp/a_o/na/kr/pageite_000001_01649.html"],
    ["Japan’s Foreign Ministry · Nara summit, Jan 13", "https://www.mofa.go.jp/a_o/na/kr/pageite_000001_01454.html"],
    ["South Korean Presidential Office · Joint press statement", "https://en.president.go.kr/president/statements-remarks/VWkmhWnq"],
    ["Japan’s Prime Minister’s Office · Remarks on the summit", "https://japan.kantei.go.jp/105/actions/202605/19korea2.html"],
  ], []],
  ["India", [
    ["Japan’s Foreign Ministry · Japan–India relations", "https://www.mofa.go.jp/s_sa/sw/in/pageite_000001_00005.html"],
    ["Japan’s Foreign Ministry · Outcomes of Takaichi’s visit (PDF)", "https://www.mofa.go.jp/files/101054641.pdf"],
    ["Indian Ministry of External Affairs · India–Japan brief (PDF)", "https://www.mea.gov.in/Portal/ForeignRelation/India-Japan-Bilateral-Brief-for-website.pdf"],
    ["India’s Press Information Bureau · July 1–3 summit", "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280587&lang=1"],
  ], []],
  ["Australia", [
    ["Japan’s Ministry of Defense · Ministerial statement, Aug 18", "https://www.mod.go.jp/en/article/2026/08/3b59625cce400f2b292741059785a188d789bb07.html"],
    ["Defence ministers’ joint statement, Apr 18 (PDF)", "https://www.mod.go.jp/en/images/d3aca158abd9dcc2a3502639acb5a06ea4df8fc7.pdf"],
    ["Mogami Memorandum (PDF)", "https://www.mod.go.jp/en/images/8f6c856ed83ff0a916494d84583d95bde62c5963.pdf"],
    ["Australia’s Defence Minister · Frigate contracts", "https://www.minister.defence.gov.au/media-releases/2026-04-18/australia-locks-delivery-our-first-three-general-purpose-frigates"],
  ], []],
  ["Russia", [
    ["Japan’s Prime Minister’s Office · Statement on Putin’s Etorofu visit", "https://japan.kantei.go.jp/105/speech/202608/0813kaiken.html"],
  ], [
    ["The Irish Times · Putin’s Etorofu visit", "https://www.irishtimes.com/world/europe/2026/08/13/absolutely-unacceptable-japan-condemns-visit-by-putin-to-disputed-islands/"],
    ["Nippon.com · Japan–Russia relations timeline", "https://www.nippon.com/en/features/h00338/japan-russia-and-the-northern-territories.html"],
    ["Hill Dickinson · Japan’s sanctions against Russia, Oct 2, 2026", "https://www.hilldickinson.com/our-view/articles/uk-sanctions-update-october-2026/"],
  ]],
] as const;

export default function JapanSources({ fullscreen = false }) {
  return <ProfileSources sources={sources} fullscreen={fullscreen} />;
}
