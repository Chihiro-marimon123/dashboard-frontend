import { editions, weekAt } from "./weekly";
import QuizContext from "./QuizContext";
import TradeHome, { tradeIndex } from "./components/TradeHome";
import { reviews, type Question } from "./reviews";
import { pages } from "./pages";
import "./directory.css";
import EuropeanSources from "./components/EuropeanSources";
import ChinaSources from "./components/ChinaSources";
import RussiaSources from "./components/RussiaSources";
import CanadaSources from "./components/CanadaSources";
import IndiaSources from "./components/IndiaSources";
import USSources from "./components/USSources";
import UKSources from "./components/UKSources";
import JapanSources from "./components/JapanSources";
import { useState, useEffect } from "react";
import ConflictSection from "./components/ConflictSection";
import TradeSection from "./components/TradeSection";
import StabilitySection from "./components/StabilitySection";
import RelationshipSection from "./components/RelationshipSection";
import RelationshipSpectrum from "./components/RelationshipSpectrum";

const currentPage = tradeIndex >= 0 ? pages.find(page => page.slug === "trade") : pages.find(page => location.pathname === "/" + page.slug + "/" || location.pathname === "/" + page.slug);
const NAV_LINKS = pages.map(page => ({ href: "/" + page.slug + "/", label: page.label }));

// Keep bookmarks from the original scrolling site working.
const legacySlug = location.hash === "#index" ? "topics" : location.hash.slice(1);
if (location.pathname === "/" && pages.some(page => page.slug === legacySlug)) {
  location.replace("/" + legacySlug + "/" + location.search);
}

const SECTIONS = [
  {
    href: "/conflicts/",
    num: "01",
    title: "Which conflict is the most harmful?",
    desc: "Ranked by battle deaths and economic loss. Sourced from UCDP and World Bank data.",
  },
  {
    href: "/trade/",
    num: "02",
    title: "How does conflict affect global trade?",
    desc: "Animated flowline maps showing trade volume changes before and after the Russia-Ukraine war.",
  },
  {
    href: "/stability/",
    num: "03",
    title: "Is the country stable?",
    desc: "Three choropleth maps: WGI Political Stability, GDP Growth (2024), and a four-quadrant country classification.",
  },
  {
    href: "/relationships/",
    num: "04",
    title: "How do major countries build relationships?",
    desc: "Interactive geopolitical network for G7 nations, Russia, China, and India.",
  },
];

const RELATIONSHIP_INFOGRAPHICS = [
  { country: "Japan" },
  { country: "United States" },
  { country: "Canada" },
  { country: "United Kingdom" },
  { country: "France" },
  { country: "Germany" },
  { country: "Italy" },
  { country: "Russia" },
  { country: "China" },
  { country: "India" },
];

const PROFILED_COUNTRIES = RELATIONSHIP_INFOGRAPHICS.map((item) => item.country);

const COUNTRY_CAPITAL_POSITIONS = [
  { country: "United States", flag: "🇺🇸", x: 180, y: 215 },
  { country: "Canada", flag: "🇨🇦", x: 120, y: 140 },
  { country: "United Kingdom", flag: "🇬🇧", x: 290, y: 120 },
  { country: "France", flag: "🇫🇷", x: 366, y: 162 },
  { country: "Germany", flag: "🇩🇪", x: 420, y: 122 },
  { country: "Italy", flag: "🇮🇹", x: 455, y: 202 },
  { country: "Japan", flag: "🇯🇵", x: 770, y: 170 },
  { country: "Russia", flag: "🇷🇺", x: 610, y: 110 },
  { country: "China", flag: "🇨🇳", x: 690, y: 258 },
  { country: "India", flag: "🇮🇳", x: 605, y: 340 },
] as const;

const COUNTRY_BRIEF_DESCRIPTIONS: Record<string, string[]> = {
  Canada: [
    "Mostly Christian, with a strong secular public culture.",
    "GDP: about US$2.1T; population: about 40M.",
  ],
  "United States": [
    "Christianity remains the largest tradition, though the country is highly religiously diverse.",
    "GDP: about US$27T; population: about 335M.",
  ],
  "United Kingdom": [
    "Christianity remains influential, alongside an increasingly secular and multifaith society.",
    "GDP: about US$3.3T; population: about 68M.",
  ],
  France: [
    "France is majority Catholic, but secularism is central to national identity.",
    "GDP: about US$3.1T; population: about 68M.",
  ],
  Germany: [
    "Christianity remains important, though Germany is highly secular in daily life.",
    "GDP: about US$4.7T; population: about 84M.",
  ],
  Italy: [
    "Catholicism remains deeply rooted in Italian identity and culture.",
    "GDP: about US$2.4T; population: about 58M.",
  ],
  India: [
    "Hinduism is the dominant faith, with major Muslim, Christian, Sikh, and Buddhist communities.",
    "GDP: about US$3.9T; population: about 1.4B.",
  ],
  Russia: [
    "Orthodox Christianity is the dominant faith, alongside a broader pluralistic but secular society.",
    "GDP: about US$2.1T; population: about 144M.",
  ],
  China: [
    "Buddhism, Taoism, and Chinese folk religions remain significant, with secular state ideology dominant.",
    "GDP: about US$18T; population: about 1.4B.",
  ],
  Japan: [
    "Shinto and Buddhism remain central to cultural life, while Japan is also highly secular.",
    "GDP: about US$4.2T; population: about 124M.",
  ],
};

function Navbar({ unlocked }: { unlocked: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(7,11,16,0.96)" : "transparent",
        borderBottom: scrolled ? "1px solid #1a2435" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "all 0.3s",
        padding: "0 24px",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", alignItems: "center", height: 60, gap: 32 }}>
        <a href="/" aria-label="Globeneath home" style={{ flexShrink: 0, textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <Wordmark width={140} />
        </a>
        <button className="section-toggle" aria-controls="section-links" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu ☰"}</button>
        <div id="section-links" data-open={open} style={{ display: "flex", gap: 4, marginLeft: "auto", overflowX: "auto", whiteSpace: "nowrap" }}>
          {NAV_LINKS.filter(link => unlocked || link.href !== "/quiz/").map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={l.href === "/" + currentPage?.slug + "/" ? "page" : undefined}
              style={{
                padding: "6px 9px",
                fontSize: 13,
                color: "#7a8899",
                textDecoration: "none",
                borderRadius: 6,
                transition: "color 0.2s, background 0.2s",
                fontFamily: "Inter, sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#dde4ee";
                (e.target as HTMLElement).style.background = "#1a2435";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "#7a8899";
                (e.target as HTMLElement).style.background = "transparent";
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "auto",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "104px 24px 44px",
      position: "relative",
      overflow: "hidden",
      background: "#070b10",
    }}>
      {/* Grid background */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(rgba(26,36,53,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(26,36,53,0.4) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }} />
      {/* Radial glow */}
      <div style={{
        position: "absolute",
        top: "40%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 700,
        height: 700,
        background: "radial-gradient(ellipse, rgba(223,169,42,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1080, margin: "0 auto", width: "100%", position: "relative" }}>
        <div style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 12,
          color: "#dfa92a",
          letterSpacing: 3,
          marginBottom: 24,
          textTransform: "uppercase",
        }}>
          Data Journalism Platform
        </div>

        <h1 style={{ margin: "0 0 32px" }}>
          <Wordmark width={620} />
        </h1>

        <p style={{
          fontSize: 18,
          color: "#7a8899",
          maxWidth: 560,
          lineHeight: 1.8,
          marginBottom: 48,
          fontWeight: 300,
        }}>
          See the world beneath the headlines. A data-driven examination of global conflict, economic fragility, and geopolitical power. Through maps, rankings, and relationships that reveal what the headlines don't.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a
            href="#explore"
            style={{
              padding: "14px 32px",
              background: "#dfa92a",
              color: "#070b10",
              fontWeight: 700,
              fontSize: 14,
              borderRadius: 8,
              textDecoration: "none",
              fontFamily: "Inter, sans-serif",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = "0.85")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = "1")}
          >
            Explore the data →
          </a>
          <a
            href="/about/"
            style={{
              padding: "14px 32px",
              border: "1px solid #1a2435",
              color: "#7a8899",
              fontSize: 14,
              borderRadius: 8,
              textDecoration: "none",
              fontFamily: "Inter, sans-serif",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.borderColor = "#4a5568";
              (e.target as HTMLElement).style.color = "#dde4ee";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.borderColor = "#1a2435";
              (e.target as HTMLElement).style.color = "#7a8899";
            }}
          >
            About this project
          </a>
        </div>

        </div>
    </section>
  );
}

const homeCredits = {
  "about": {
    "title": "Earthrise",
    "author": "Bill Anders / NASA",
    "license": "PD",
    "url": "https://commons.wikimedia.org/wiki/File:NASA-Apollo8-Dec24-Earthrise.jpg"
  },
  "topics": {
    "title": "Library of Congress Main Reading Room",
    "author": "Carol M. Highsmith",
    "license": "PD",
    "url": "https://commons.wikimedia.org/wiki/File:LOC_Main_Reading_Room_Highsmith.jpg"
  },
  "conflicts": {
    "title": "Aleppo, 2012",
    "author": "Scott Bobb / VOA",
    "license": "PD",
    "url": "https://commons.wikimedia.org/wiki/File:Bombed_out_vehicles_Aleppo.jpg"
  },
  "trade": {
    "title": "CMA CGM Benjamin Franklin",
    "author": "Eric Garcetti",
    "license": "by/2.0",
    "url": "https://commons.wikimedia.org/wiki/File:CMA_CGM_Benjamin_Franklin.jpeg"
  },
  "stability": {
    "title": "New York City skyline",
    "author": "Dllu",
    "license": "by-sa/4.0",
    "url": "https://commons.wikimedia.org/wiki/File:View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg"
  },
  "relationships": {
    "title": "G7 summit in Biarritz, 2019",
    "author": "Andrea Hanks / The White House",
    "license": "PD",
    "url": "https://commons.wikimedia.org/wiki/File:-G7Biarritz_%2848622479968%29.jpg"
  },
  "country-relationships": {
    "title": "UN member flags",
    "author": "Aotearoa",
    "license": "by-sa/3.0",
    "url": "https://commons.wikimedia.org/wiki/File:UN_Members_Flags2.JPG"
  },
  "quiz": {
    "title": "Colored pencils",
    "author": "Evan-Amos",
    "license": "PD",
    "url": "https://commons.wikimedia.org/wiki/File:Colored-Pencils.jpg"
  }
};

function Home({ unlocked }: { unlocked: boolean }) {
  const visiblePages = pages.filter(page => unlocked || page.slug !== "quiz");
  return <>
    <Hero />
    <div id="explore" className="directory" style={{ scrollMarginTop: 60 }}>
      <div className="directory-grid">
        {visiblePages.map(page => (
          <a key={page.slug} href={"/" + page.slug + "/"}>
            <img src={page.slug === "conflicts" ? "/trade-photos/syria.webp" : "/home/" + page.slug + ".webp"} alt="" loading="lazy" decoding="async" />
            <h2>{page.label}</h2>
            <p>{page.description}</p>
            <span>Click here to explore {page.explore} →</span>
          </a>
        ))}
      </div>
      <details className="home-credits">
        <summary>Photo credits and licenses</summary>
        <p>Photos via Wikimedia Commons. Images are resized, cropped and shaded for display. Each adapted photo retains the license shown below.</p>
        {visiblePages.map(({slug, label}) => {
          const photo = homeCredits[slug];
          return <p key={slug}>
            <strong>{label}</strong> · <a href={photo.url} target="_blank" rel="noreferrer">{photo.title}</a> · {photo.author} · {photo.license === "PD" ? "Public domain" :
              <a href={`https://creativecommons.org/licenses/${photo.license}/`} target="_blank" rel="noreferrer">CC {photo.license.toUpperCase().replace("/", " ")}</a>}
          </p>;
        })}
      </details>
    </div>
  </>;
}

function About() {
  return (
    <section id="about" style={{ background: "#0c1118", padding: "80px 0", borderTop: "1px solid #1a2435" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 2 }}>
          ABOUT
        </div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 36, fontWeight: 700, color: "#dde4ee", marginBottom: 28 }}>
          What is this platform?
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            <p style={{ fontSize: 15, color: "#b0b8c8", lineHeight: 1.8, marginBottom: 20 }}>
              <em>Globeneath</em> synthesizes data from three authoritative international sources: the Uppsala Conflict Data Program (UCDP), the World Bank Governance Indicators (WGI), and World Bank National Accounts, to provide a structured, visual assessment of global conflict and its downstream effects.
            </p>
            <p style={{ fontSize: 15, color: "#b0b8c8", lineHeight: 1.8 }}>
              This platform does not advocate a political position. All data is drawn directly from peer-reviewed and institutional sources. Rankings reflect documented battle-related deaths and measured GDP contractions, not assessments of legitimacy or moral culpability.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { source: "UCDP v26.1", label: "Battle-Related Deaths", url: "https://ucdp.uu.se/" },
              { source: "World Bank WGI 2023 (2026 edition)", label: "Political Stability Estimates", url: "https://www.worldbank.org/en/publication/worldwide-governance-indicators" },
              { source: "World Bank NY.GDP.MKTP.KD.ZG", label: "Annual GDP Growth", url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG" },
              { source: "UN Comtrade + IEA", label: "Trade Flow Data", url: "https://comtradeplus.un.org/" },
            ].map((s) => (
              <div key={s.source} style={{
                background: "#111922",
                border: "1px solid #1a2435",
                borderRadius: 8,
                padding: "14px 16px",
              }}>
                <a className="platform-source-link" href={s.url} target="_blank" rel="noreferrer" style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, marginBottom: 4, textDecoration: "none", display: "inline-block" }}>
                  {s.source}
                </a>
                <div style={{ fontSize: 13, color: "#7a8899" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function Index() {
  return (
    <section id="topics" style={{ background: "rgb(19, 34, 54)", padding: "80px 0", borderTop: "1px solid #1a2435" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 2 }}>
          INDEX
        </div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 36, fontWeight: 700, color: "#dde4ee", marginBottom: 40 }}>
          What's inside
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {SECTIONS.map((s, i) => (
            <a
              key={s.href}
              href={s.href}
              style={{
                display: "grid",
                gridTemplateColumns: "56px 1fr auto",
                alignItems: "center",
                gap: 24,
                padding: "24px 0",
                borderBottom: "1px solid #1a2435",
                textDecoration: "none",
                transition: "background 0.15s",
                borderRadius: i === SECTIONS.length - 1 ? "0 0 8px 8px" : 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#0c1118";
                (e.currentTarget as HTMLElement).style.paddingLeft = "12px";
                (e.currentTarget as HTMLElement).style.paddingRight = "12px";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                (e.currentTarget as HTMLElement).style.paddingRight = "0";
              }}
            >
              <div style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 12,
                color: "#dfa92a",
                fontWeight: "bold",
                letterSpacing: 1,
              }}>
                {s.num}
              </div>
              <div>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: 20, fontWeight: 600, color: "#dde4ee", marginBottom: 6 }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 13, color: "#7a8899", lineHeight: 1.6 }}>{s.desc}</div>
              </div>
              <div style={{ color: "#4a5568", fontSize: 20 }}>→</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const QUIZ_QUESTIONS = [
  {
    lesson: "finland",
    question: "Does Finland belong to NATO?",
    options: ["Yes", "No", "Undecided", "It applied but was rejected"],
    correct: "Yes",
  },
  {
    lesson: "israel",
    question: "In the Gaza conflict, which side is the United States mainly aligned with?",
    options: ["Gaza", "Israel", "Neither", "The UN neutral agency"],
    correct: "Israel",
  },
  {
    lesson: "balfour",
    question: "Which 1917 British declaration supported a Jewish national home in Palestine?",
    options: ["Sykes-Picot Agreement", "Balfour Declaration", "Rose Report", "Kellogg Agreement"],
    correct: "Balfour Declaration",
  },
  {
    lesson: "nato",
    question: "What is the official English name of NATO?",
    options: ["North Atlantic Treaty Organization", "North American Trade Organization", "Northern Alliance Treaty Organization", "New Atlantic Treaty Office"],
    correct: "North Atlantic Treaty Organization",
  },
  {
    lesson: "ukraine",
    question: "Which country was the target of Russia's 2022 war?",
    options: ["Poland", "Ukraine", "Belarus", "Moldova"],
    correct: "Ukraine",
  },
  {
    lesson: "territories",
    question: "Which two territories are central to the Israeli–Palestinian conflict?",
    options: ["Strait of Hormuz", "Gaza Strip and West Bank", "Suez Canal", "Southern Lebanon"],
    correct: "Gaza Strip and West Bank",
  },
  {
    lesson: "malacca",
    question: "Which sea route is one of the most strategically important for China?",
    options: ["Malacca Strait", "Dover Strait", "Berlin Canal", "Asian Sea Route"],
    correct: "Malacca Strait",
  },
  {
    lesson: "maastricht",
    question: "Which treaty created the EU and established its Common Foreign and Security Policy?",
    options: ["Schengen Agreement", "Maastricht Treaty", "Washington Agreement", "Paris Agreement"],
    correct: "Maastricht Treaty",
  },
  {
    lesson: "japan",
    question: "Which alliance is based on the 1960 security treaty between Japan and the United States?",
    options: ["Japan-US Alliance", "Japan-EU Alliance", "Japan-China Friendship Treaty", "East Asia Defense Agreement"],
    correct: "Japan-US Alliance",
  },
  {
    lesson: "wana",
    question: "Using the UN regions on our WANA map, which pair falls in Northern Africa and Western Asia, respectively?",
    options: ["Mauritania and Türkiye", "Sudan and Türkiye", "Sudan and Iran", "Mauritania and Iran"],
    correct: "Sudan and Türkiye",
  },
] as const;

function resultRank(score: number) {
  if (score === 10) return { name: "Master", greeting: "Perfect!" } as const;
  if (score >= 8) return { name: "Scholar", greeting: "Close!" } as const;
  if (score >= 5) return { name: "Explorer", greeting: "Good!" } as const;
  return { name: "Student", greeting: "Nice Try!" } as const;
}

function QuizRabbit({ correct, answer, result }: { correct: boolean; answer: string; result?: ReturnType<typeof resultRank> }) {
  const rank = result?.name;
  return (
    <div role="status" style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <style>{`
        @keyframes quizHop {
          30%, 75% { transform: translateY(-10px) rotate(-6deg) }
          55%, 100% { transform: translateY(0) }
        }
        @keyframes quizDroop { from { transform: rotate(0deg) } }
        @media (prefers-reduced-motion: no-preference) {
          .quiz-hop { animation: quizHop .85s ease-in-out }
          .quiz-ear { animation: quizDroop .45s ease-out }
        }
      `}</style>
      <svg aria-hidden="true" width={rank ? 108 : 78} height={rank ? 120 : 88} viewBox="0 0 80 90" style={{ flexShrink: 0 }}>
        <ellipse cx="40" cy="85" rx="23" ry="4" fill="#0006"/>
        {correct && <path fill="#ffcb52" d="M9 14l2 7 6 2-6 2-2 7-2-7-6-2 6-2zM69 5l2 7 6 2-6 2-2 7-2-7-6-2 6-2z"/>}
        <g className={correct ? "quiz-hop" : undefined} fill="#fff8ed">
          <ellipse cx="40" cy="69" rx="18" ry="16"/>
          {[-1, 1].map(side => (
            <g key={side} transform={side === 1 ? undefined : "translate(80 0) scale(-1 1)"}>
              <g className={correct ? undefined : "quiz-ear"} style={{ transformOrigin: "51px 36px", transform: correct ? "rotate(12deg)" : "rotate(60deg)" }}>
                <ellipse cx="51" cy="21" rx="8" ry="19"/>
                <ellipse cx="51" cy="21" rx="4" ry="13" fill="#ffadba"/>
              </g>
              <ellipse cx="52" cy="81" rx="9" ry="5"/>
              <ellipse cx="58" cy="64" rx="6" ry="11" transform={correct ? "rotate(45 58 64)" : "rotate(-20 58 64)"}/>
            </g>
          ))}
          <ellipse cx="40" cy="45" rx="27" ry="22"/>
          <g fill="#ffb0bc"><ellipse cx="22" cy="51" rx="5" ry="3"/><ellipse cx="58" cy="51" rx="5" ry="3"/></g>
          <g stroke="#422c39" strokeWidth="2.7" strokeLinecap="round" fill="none">
            <path d={correct ? "M25 45q4-8 8 0M47 45q4-8 8 0M36 52q4 10 8 0" : "M25 43q4 5 8 0M47 43q4 5 8 0M37 56q3-5 6 0"}/>
            <path d="M39 49h2"/>
          </g>
          {rank === "Master" && <g>
            <path fill="#243252" d="M24 66L12 82Q40 89 68 82L56 66Z"/>
            <path d="M27 65L40 77L53 65" fill="none" stroke="#ffd060" strokeWidth="4"/>
            <path fill="#26375d" d="M19 21H61V32Q40 24 19 32Z"/>
            <path fill="#13203c" stroke="#ffd060" d="M6 18L40 7L74 18L40 28Z"/>
            <path d="M40 18L69 20V39" stroke="#ffcd49" fill="none" strokeWidth="2"/>
            <path fill="#ffcd49" d="M69 34L65 44H73Z"/>
          </g>}
          {rank === "Scholar" && <g>
            <path fill="#7b56c4" d="M22 27Q7 11 39 11T59 27Q40 22 22 27"/>
            <path stroke="#e6cbff" strokeWidth="3" d="M38 12L41 7"/>
            <g fill="none" stroke="#35274a" strokeWidth="2">
              <circle cx="29" cy="44" r="8"/><circle cx="51" cy="44" r="8"/><path d="M37 44H43"/>
            </g>
            <path fill="#7b56c4" d="M23 65L40 70L57 65V78L40 72L23 78Z"/>
          </g>}
          {rank === "Explorer" && <g>
            <path fill="#c99445" d="M18 28Q20 9 40 10Q60 9 62 28Z"/>
            <path stroke="#644120" strokeWidth="5" d="M19 23H61"/>
            <ellipse cx="40" cy="28" rx="33" ry="4" fill="#edbb69"/>
            <path fill="#269881" d="M21 62Q40 70 59 62L40 81Z"/>
          </g>}
          {rank === "Student" && <g>
            <path fill="#3d8df5" d="M19 28Q24 8 44 13Q58 14 63 29Z"/>
            <ellipse cx="55" cy="29" rx="19" ry="4" fill="#225bb2"/>
            <path fill="#ff795e" d="M23 63Q40 70 57 63L54 72L48 71L54 82L46 84L40 72L25 71Z"/>
          </g>}
        </g>
      </svg>
      <div style={{ position: "relative", background: correct ? "#bcf5da" : "#ffdadc", color: "#192333", borderRadius: 14, padding: "10px 15px", fontSize: 14 }}>
        <span aria-hidden="true" style={{ position: "absolute", left: -5, top: "50%", width: 12, height: 12, background: "inherit", transform: "translateY(-50%) rotate(45deg)" }}/>
        <strong style={{ fontSize: 17 }}>{result ? result.greeting + " You're " + (rank === "Explorer" ? "an " : "a ") + rank + "!" : correct ? "Correct!" : "Incorrect!"}</strong>
        {!correct && <div>The correct answer is: {answer}</div>}
      </div>
    </div>
  )
}

function QuizSection({ questions: review, topic }: { questions?: readonly Question[]; topic?: string }) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  // Freeze the edition after the first answer, even across a Monday rollover.
  const [edition, setEdition] = useState(() => weekAt(Date.now()));
  const weekly = !topic && editions[edition];
  const finalQuestions = weekly ? weekly.questions : QUIZ_QUESTIONS;
  const questions: readonly Question[] = review ?? finalQuestions;
  useEffect(() => {
    if (topic || Object.keys(selectedAnswers).length) return;
    const refresh = () => setEdition(weekAt(Date.now()));
    const timer = window.setInterval(refresh, 1000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, [topic, selectedAnswers]);

  const handleSelect = (questionIndex: number, value: string) => {
    if (selectedAnswers[questionIndex] !== undefined) return;
    setSelectedAnswers((current) => ({
      ...current,
      [questionIndex]: value,
    }));
  };

  const restartQuiz = () => {
    setEdition(weekAt(Date.now()));
    setSelectedAnswers({});
    setActiveQuestionIndex(0);
  };

  const activeQuiz = questions[activeQuestionIndex];
  const selectedAnswer = selectedAnswers[activeQuestionIndex];
  const isCorrect = selectedAnswer === activeQuiz?.correct;
  const isComplete = activeQuestionIndex === questions.length;
  const score = questions.reduce(
    (total, quiz, index) => total + Number(selectedAnswers[index] === quiz.correct),
    0,
  );

  return (
    <section id={topic ? "section-quiz" : "quiz"} style={{ background: "#0c1118", padding: "80px 0", borderTop: "1px solid #1a2435" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 2 }}>
          {topic ? "SECTION QUIZ" : "QUICK QUIZ"}
        </div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 42, fontWeight: 700, color: "#dde4ee", lineHeight: 1.15, marginBottom: 18 }}>
          {topic ? topic + " review" : "Test your geopolitical literacy"}
        </h2>

        <div style={{ marginBottom: 12, color: "#7a8899", fontSize: 13, fontFamily: "JetBrains Mono, monospace" }}>
          {weekly && <strong style={{color:"#ffda72"}}>{weekly.title} · </strong>}{isComplete ? "QUIZ COMPLETE" : `QUESTION ${activeQuestionIndex + 1} OF ${questions.length}`}
        </div>
        <div style={{ height: 4, background: "#1a2435", borderRadius: 4, marginBottom: 18, overflow: "hidden" }}>
          <div style={{ width: `${(activeQuestionIndex / questions.length) * 100}%`, height: "100%", background: "#dfa92a", transition: "width 0.2s ease" }} />
        </div>

        {isComplete ? (
          <div style={{ background: "#111922", border: "1px solid #1a2435", borderRadius: 12, padding: 24 }}>
            {!topic && <QuizRabbit correct answer="" result={resultRank(score)} />}
            <div className={topic ? undefined : "review-score"} style={{ color: "#dde4ee", fontSize: 20, fontWeight: 600, marginBottom: 8 }}>
              You scored {score} out of {questions.length}
            </div>
            <button
              type="button"
              onClick={restartQuiz}
              style={{ background: "#dfa92a", color: "#070b10", border: 0, borderRadius: 8, padding: "10px 14px", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "Inter, sans-serif" }}
            >
              Try again
            </button>
            {!topic && <div className="quiz-review">
              <h3>Review all answers</h3>
              {finalQuestions.map((q, i) => {
                const chosen = selectedAnswers[i];
                const passed = chosen === q.correct;
                return <article key={q.lesson}>
                  <strong style={{ color: passed ? "#7be6ae" : "#ffaaa5" }}>
                    Q{i + 1} · {passed ? "Correct" : "Incorrect"}
                  </strong>
                  <h4>{q.question}</h4>
                  <ol type="A">
                    {q.options.map(option => (
                      <li key={option} className={option === q.correct ? "right" : option === chosen ? "wrong" : ""}>
                        {option}
                        {option === chosen && <b> · Your answer</b>}
                        {option === q.correct && <b> · Correct answer</b>}
                      </li>
                    ))}
                  </ol>
                  <QuizContext id={q.lesson} />
                </article>;
              })}
            </div>}
          </div>
        ) : (
          <div
            className="question-card" key={activeQuiz.question}
            style={{ background: "#111922", border: "1px solid #1a2435", borderRadius: 12, padding: 20 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ color: "#dfa92a", fontFamily: "JetBrains Mono, monospace", fontSize: 12 }}>
                Q{activeQuestionIndex + 1}
              </div>
              <div style={{ color: "#dde4ee", fontSize: 17, lineHeight: 1.6, fontWeight: 600 }}>
                {activeQuiz.question}
              </div>
            </div>

            <div className="quiz-options" style={{ display: "grid", gap: 10 }}>
              {activeQuiz.options.map((option) => {
                const isSelected = selectedAnswer === option;
                const revealCorrect = selectedAnswer !== undefined && option === activeQuiz.correct;
                const revealWrong = selectedAnswer !== undefined && isSelected && !isCorrect;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelect(activeQuestionIndex, option)}
                    disabled={selectedAnswer !== undefined}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: revealCorrect
                        ? "rgba(18, 149, 93, 0.18)"
                        : revealWrong
                          ? "rgba(232, 93, 93, 0.15)"
                          : isSelected
                            ? "rgba(223, 169, 42, 0.12)"
                            : "rgba(255,255,255,0.02)",
                      color: "#dde4ee",
                      border: `1px solid ${revealCorrect ? "#2fbf7f" : revealWrong ? "#e85d5d" : isSelected ? "#dfa92a" : "#243447"}`,
                      borderRadius: 10,
                      padding: "12px 14px",
                      cursor: selectedAnswer !== undefined ? "default" : "pointer",
                      fontSize: 14,
                      transition: "all 0.2s ease",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {selectedAnswer && (
              <div className="quiz-feedback" style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                <QuizRabbit key={activeQuestionIndex} correct={isCorrect} answer={activeQuiz.correct} />
                <button
                  type="button"
                  onClick={() => setActiveQuestionIndex((current) => current + 1)}
                  style={{ background: "#dfa92a", color: "#070b10", border: 0, borderRadius: 8, padding: "10px 14px", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "Inter, sans-serif" }}
                >
                  {activeQuestionIndex === questions.length - 1 ? "See results" : "Next question"}
                </button>
              </div>
            )}
            {!topic && selectedAnswer && <QuizContext id={finalQuestions[activeQuestionIndex].lesson} />}
          </div>
        )}
      </div>
    </section>
  );
}

function Wordmark({ width }: { width: number }) {
  return (
    <svg role="img" aria-label="Globeneath" viewBox="0 0 490 140"
      style={{ display: "block", color: "#dfa92a", width, maxWidth: "100%", height: "auto" }}>
      <title>Globeneath</title>
      <use href="#globeneath" />
    </svg>
  );
}

function Footer() {
  return (
    <footer style={{
      background: "#070b10",
      borderTop: "1px solid #1a2435",
      padding: "40px 24px",
    }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <Wordmark width={160} />
          <div style={{ fontSize: 12, color: "#4a5568", fontFamily: "JetBrains Mono, monospace" }}>
            Data current as of 2024-2025. Academic use only.
          </div>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {["UCDP", "World Bank", "UN Comtrade", "IEA"].map((src) => (
            <span key={src} style={{ fontSize: 12, color: "#4a5568", fontFamily: "JetBrains Mono, monospace" }}>
              {src}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

function CountryRelationships() {
  const [selectedProfile, setSelectedProfile] = useState<(typeof RELATIONSHIP_INFOGRAPHICS)[number] | null>(RELATIONSHIP_INFOGRAPHICS[0]);

  const activeCountry = selectedProfile ? selectedProfile.country : RELATIONSHIP_INFOGRAPHICS[0].country;
  const activeProfile = selectedProfile ?? RELATIONSHIP_INFOGRAPHICS[0];
  const activeDescription = COUNTRY_BRIEF_DESCRIPTIONS[activeProfile.country] ?? ["", ""];
  const activeFlag = COUNTRY_CAPITAL_POSITIONS.find((item) => item.country === activeCountry)?.flag ?? "";

  const openCountry = (country: string) => {
    const profile = RELATIONSHIP_INFOGRAPHICS.find((item) => item.country === country);
    if (profile) setSelectedProfile(profile);
  };

  return (
    <section id="country-relationships" style={{ background: "#070b10", padding: "80px 0", borderTop: "1px solid #1a2435" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 2 }}>
          COUNTRY PROFILES
        </div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 42, fontWeight: 700, color: "#dde4ee", lineHeight: 1.15, marginBottom: 12 }}>
          Countries and their relationships
        </h2>
        <p style={{ fontSize: 15, color: "#7a8899", maxWidth: 640, lineHeight: 1.7, marginBottom: 10 }}>
          A closer look at the alliances, partnerships, rivalries, and dependencies shaping each country&apos;s international position.
        </p>

        <div
          style={{
            marginBottom: 22,
            color: "#7a8899",
            fontSize: 15,
            fontWeight: 400,
            lineHeight: 1.7,
            letterSpacing: 0,
            fontFamily: "Inter, sans-serif",
          }}
        >
          Click a flag to see each country&apos;s international relationships.
        </div>

        <div
          style={{
            background: "#0c1118",
            border: "1px solid #1a2435",
            borderRadius: 12,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <svg viewBox="0 0 900 430" style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <radialGradient id="map-bg" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="#0f1a28" />
                <stop offset="100%" stopColor="#070b10" />
              </radialGradient>
            </defs>

            <rect x={0} y={0} width={900} height={430} fill="url(#map-bg)" rx={10} />

            <g opacity={0.2} fill="#253b52" stroke="#3b536e" strokeWidth={1}>
              <path d="M 70 190 Q 98 138 150 120 L 210 80 Q 238 68 252 98 L 256 150 L 226 210 L 192 234 L 150 260 L 112 252 L 90 218 Z" />
              <path d="M 292 112 L 324 92 L 352 96 L 372 88 L 394 96 L 423 111 L 447 122 L 437 160 L 392 176 L 354 170 L 316 152 Z" />
              <path d="M 348 186 L 390 188 L 432 212 L 448 258 L 432 332 L 392 360 L 360 330 L 346 276 L 338 228 Z" />
              <path d="M 456 114 L 505 90 L 560 78 L 620 104 L 670 126 L 718 104 L 794 118 L 810 154 L 776 206 L 718 224 L 668 246 L 620 206 L 584 181 L 536 206 L 500 210 L 472 166 Z" />
              <path d="M 568 332 L 620 326 L 648 352 L 634 400 L 592 394 L 570 360 Z" />
            </g>

            {COUNTRY_CAPITAL_POSITIONS.map(({ country, flag, x, y }) => {
              const profile = RELATIONSHIP_INFOGRAPHICS.find((item) => item.country === country);
              if (!profile) return null;

              const isSelected = activeCountry === country;

              return (
                <g
                  key={country}
                  onClick={() => setSelectedProfile((current) => current?.country === country ? null : profile)}
                  style={{ cursor: "pointer" }}
                >
                  <line x1={x} y1={y + 22} x2={x} y2={y + 44} stroke="#dde4ee" strokeOpacity={0.6} strokeWidth={1.2} />
                  <circle cx={x} cy={y} r={isSelected ? 18 : 14} fill={isSelected ? "rgba(232,93,93,0.18)" : "rgba(255,255,255,0.08)"} stroke={isSelected ? "#e85d5d" : "#dde4ee"} strokeWidth={2} />
                  <text x={x} y={y + 7} textAnchor="middle" fontSize={18} style={{ userSelect: "none" }}>{flag}</text>
                  <text x={x} y={y + 58} textAnchor="middle" fontSize={11} fill={isSelected ? "#e85d5d" : "#7a8899"} fontFamily="JetBrains Mono, monospace" letterSpacing={1}>{country}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div
          style={{
            background: "#0b1017",
            border: "1px solid #1a2435",
            borderRadius: 14,
            padding: 24,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          <RelationshipSpectrum
            key={activeCountry}
            country={activeCountry}
            flag={activeFlag}
            profiledCountries={PROFILED_COUNTRIES}
            onOpenCountry={openCountry}
          />

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid #1a2435", color: "#dde4ee", fontSize: 14, lineHeight: 1.7 }}>
            <div>{activeDescription[0]}</div>
            <div style={{ color: "#7a8899" }}>{activeDescription[1]}</div>
            {activeCountry === "China" && <ChinaSources />}
            {activeCountry === "Russia" && <RussiaSources />}
            {activeCountry === "Canada" && <CanadaSources />}
            {activeCountry === "India" && <IndiaSources />}
            {activeCountry === "United States" && <USSources />}
            {activeCountry === "United Kingdom" && <UKSources />}
            {activeCountry === "Japan" && <JapanSources />}
            {(activeCountry === "Italy" || activeCountry === "Germany" || activeCountry === "France") && <EuropeanSources country={activeCountry} />}
          </div>
        </div>
      </div>
    </section>
  );
}

const screens = {
  about: About,
  topics: Index,
  conflicts: ConflictSection,
  trade: tradeIndex >= 0 ? TradeSection : TradeHome,
  stability: StabilitySection,
  relationships: RelationshipSection,
  "country-relationships": CountryRelationships,
};

const requiredPages = pages.filter(page => page.slug !== "quiz");
const visitKey = (slug: string) => "globeneath.visited." + slug;

function visitStore() {
  for (const key of ["localStorage", "sessionStorage"] as const) {
    try {
      const store = window[key];
      if (currentPage && currentPage.slug !== "quiz") store.setItem(visitKey(currentPage.slug), "1");
      return store;
    } catch {
      // Private browsing may allow only session storage.
    }
  }
}

function remainingPages() {
  const store = visitStore();
  return requiredPages.filter(page => store?.getItem(visitKey(page.slug)) !== "1");
}

export default function App() {
  const [remaining, setRemaining] = useState(requiredPages);
  useEffect(() => {
    const refresh = () => {
      if (!document.hidden) setRemaining(remainingPages());
    };
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const unlocked = remaining.length === 0;
  const slug = currentPage?.slug;
  const Screen = slug && slug !== "quiz" ? screens[slug] : null;
  return (
    <div style={{ minHeight: "100vh", background: "#070b10" }}>
      <Navbar unlocked={unlocked} />
      <main>
        {!currentPage && <Home unlocked={unlocked} />}
        {Screen && <Screen />}
        {tradeIndex < 0 && slug && slug !== "about" && slug !== "quiz" &&
          <QuizSection questions={reviews[slug]} topic={currentPage?.label} />}
        {slug === "quiz" && (unlocked ? <QuizSection /> : (
          <section style={{ padding: "120px 24px", maxWidth: 760, margin: "auto", color: "#dde4ee" }}>
            <h1>Explore these sections first</h1>
            <p>Open each page in this browser to continue. Section quizzes are optional.</p>
            {remaining.map(page => <a key={page.slug} href={"/" + page.slug + "/"} style={{ display: "block", color: "#dfa92a", padding: 10 }}>{page.label} →</a>)}
          </section>
        ))}
        {currentPage && slug !== "quiz" && unlocked &&
          <a href="/quiz/" style={{ display: "block", textAlign: "center", padding: 24, color: "#dfa92a", fontWeight: 700 }}>You’ve explored all seven sections. Take the Quick Quiz →</a>}
      </main>
      {currentPage && <a href="/#explore" style={{ display: "block", textAlign: "center", padding: 24, color: "#dfa92a" }}>← All sections</a>}
      <Footer />
    </div>
  );
}
