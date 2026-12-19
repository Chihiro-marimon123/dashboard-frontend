const sources = [
  ["United States", [
    ["China’s Foreign Ministry · Xi–Trump meeting, Nov 19", "https://www.mfa.gov.cn/eng/xw/zyxw/202611/t20261119_12063139.html"],
    ["Xinhua via the Shenzhen government · Summit coverage", "https://www.sz.gov.cn/en_szgov/news/latest/content/post_13070710.html"],
  ], [
    ["FN News · Shenzhen summit and trade truce", "https://en.fnnews.com/news/202611191627592910"],
  ]],
  ["India", [
    ["China’s Foreign Ministry · Wang Yi on relations with India, Mar 8", "https://www.mfa.gov.cn/mfa_eng./wjbzhd/202603/t20260308_11870566.html"],
    ["China’s Foreign Ministry · Wang Yi and Jaishankar in Manila, Jul 22", "https://www.mfa.gov.cn/eng/wjbzhd/202607/t20260723_11990983.html"],
  ], [
    ["bdnews24 · Jaishankar, Wang Yi and border trade", "https://bdnews24.com/neighbours/d3e367164d03"],
    ["The Wire · Modi–Xi meeting at BRICS", "https://m.thewire.in/article/diplomacy/modi-xi-meet-at-brics-summit-chinese-leader-calls-ties-worth-cherishing/amp?utm=relatedarticles"],
    ["Carnegie · India’s path forward with China", "https://carnegieendowment.org/india/research/2026/07/threading-the-needle-indias-path-forward-with-china"],
  ]],
  ["Philippines", [], [
    ["Arab News · Water cannon at Scarborough Shoal", "https://www.arabnews.com/node/2651987/world"],
    ["AP via Las Vegas Sun · Philippine ships encounter water cannon", "https://lasvegassun.com/news/2026/jul/24/china-forces-fire-water-cannon-at-philippine-ships/"],
    ["Al Jazeera · South China Sea code of conduct", "https://www.aljazeera.com/news/2026/11/15/pact-on-south-china-sea-code-of-conduct-unlikely-as-asean-leaders-gather"],
    ["Chatham House · ASEAN and the proposed code", "https://www.chathamhouse.org/2026/11/philippines-did-not-deliver-south-china-sea-code-conduct-it-has-shown-what-asean-can"],
  ]],
  ["Russia", [
    ["Kremlin · May summit", "http://kremlin.ru/events/president/news/79787"],
  ], [
    ["AP via PBS · May summit in Beijing", "https://www.pbs.org/newshour/world/putin-and-xi-hail-their-friendship-and-growing-energy-trade-at-their-meeting-in-beijing"],
    ["Chatham House · Limits of strategic alignment", "https://www.chathamhouse.org/2026/05/china-and-russias-strategic-duo-endures-its-limits-are-clear"],
    ["AP via OPB · Trump, Xi and Putin in Shenzhen", "https://www.opb.org/article/2026/11/19/takeaways-from-the-historic-summit-among-trump-xi-and-putin/"],
  ]],
  ["Japan", [], [
    ["Jiji Press via Adnkronos · Relations one year on", "https://english.adnkronos.com/?p=31265"],
    ["Al Jazeera · Japan’s efforts to rebuild ties", "https://aljazeera.com/news/2026/8/26/is-japan-trying-to-build-bridges-with-china-after-taiwan-spat"],
    ["Asiae · Wang Yi rejects an indirect solution", "https://view.asiae.co.kr/en/article/2026100718034317698"],
  ]],
  ["South Korea", [
    ["Korea.net · Lee’s January state visit", "https://www.korea.net/NewsFocus/policies/view?articleId=285194"],
    ["Shanghai government · Xi–Lee talks", "https://en.shio.gov.cn/TrueCMS/shxwbgs/voices/content/20260106200142196.htm"],
  ], [
    ["Korea Herald · Shenzhen summit", "https://mbiz.heraldcorp.com/article/10941526"],
    ["Asiae · Conclusion of FTA services talks", "https://view.asiae.co.kr/en/article/2026111817543885996"],
    ["Al Jazeera · January summit", "https://www.aljazeera.com/news/2026/1/6/can-china-and-south-korea-reset-complex-ties-after-xi-lee-summit"],
  ]],
] as const;

export default function ChinaSources({ fullscreen = false }) {
  return (
    <details
      onClick={(event) => event.stopPropagation()}
      style={{
        color: "#dde4ee", background: "#111922", border: "1px solid #304258",
        borderRadius: 8, fontSize: 14, lineHeight: 1.6, textAlign: "left",
        ...(fullscreen ? { position: "absolute", top: 18, left: 12, zIndex: 1,
          maxWidth: "min(680px, calc(100vw - 110px))" } : { marginTop: 16 }),
      }}
    >
      <summary style={{ cursor: "pointer", padding: "9px 13px", color: "#f6d365", fontWeight: 600 }}>
        Sources and notes
      </summary>
      <div style={{ padding: "4px 16px 16px", maxHeight: fullscreen ? "70dvh" : undefined,
        overflowY: "auto", overscrollBehavior: "contain" }}>
        <p>The US and Russia summaries draw heavily on Chinese state accounts, which emphasize cooperation.
          Domestic media reported that India and China resumed border trade on August 1. The available official sources did not confirm that date.</p>
        <p style={{ marginTop: 10 }}>The US and China agreed in principle to extend the trade truce.
          At the time of writing, Xi and Trump planned to meet again at the G20 in Florida in December 2026.</p>
        {sources.map(([country, official, news]) => (
          <section key={country} style={{ borderTop: "1px solid #304258", marginTop: 16, paddingTop: 12 }}>
            <h4 style={{ fontSize: 16, fontWeight: 600 }}>{country}</h4>
            {official.length === 0 && <p>No official sources were available for this summary.</p>}
            {[official, news].map((links, index) => links.length > 0 && (
              <div key={index} style={{ marginTop: 8 }}>
                <strong>{index === 0 ? "Official sources" : "News and analysis"}</strong>
                {links.map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "block", color: "#94caff", textDecoration: "underline", padding: "3px 0" }}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </section>
        ))}
      </div>
    </details>
  );
}
