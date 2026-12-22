import { januaryLessons } from "./weekly";
import photos from "./tradePhotos.json";
import "./quiz-context.css";

type Lesson = {
  map: string;
  caption: string;
  text: string;
  source: string;
  link: string;
  photo?: "gaza" | "ukraine" | "trade" | "syria" | "venezuela";
  members?: string;
};

const nato = {
  map: "nato",
  caption: "NATO · 32 members in blue and gold. Finland is gold.",
  source: "NATO members",
  link: "https://www.nato.int/cps/en/natohq/topics_52044.htm",
  members: "Albania, Belgium, Bulgaria, Canada, Croatia, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Lithuania, Luxembourg, Montenegro, the Netherlands, North Macedonia, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden, Türkiye, the UK and the US."
};
const gaza = {
  map: "gaza",
  caption: "Israel in blue · Gaza and the West Bank in coral",
  source: "UN OCHA",
  link: "https://www.ochaopt.org/"
};

const lessons: Record<string, Lesson> = {
  ...januaryLessons,
  finland: {
    ...nato,
    text: "Finland joined NATO on 4 April 2023, becoming its 31st member. NATO members agree to assist one another if attacked. Sweden joined in 2024, bringing the total to 32."
  },
  israel: {
    ...gaza, photo: "gaza",
    text: "The US provides military support to Israel. Hamas and other armed groups attacked southern Israel on 7 October 2023. Israel then launched a military campaign in the Gaza Strip, where civilians have suffered widespread harm."
  },
  balfour: {
    map: "palestine", caption: "Eastern Mediterranean · Modern borders shown for orientation",
    text: "In 1917, Britain declared support for a national home for the Jewish people in Palestine. The declaration also called for protecting the civil and religious rights of existing non-Jewish communities. It was a British statement, not a bilateral agreement.",
    source: "Declaration text", link: "https://avalon.law.yale.edu/20th_century/balfour.asp"
  },
  nato: {
    ...nato,
    text: "The North Atlantic Treaty Organization was founded in 1949. Under Article 5, an armed attack on one ally is considered an attack on all. Each ally decides what assistance it will provide."
  },
  ukraine: {
    map: "ukraine", caption: "Ukraine in blue · Russia in coral", photo: "ukraine",
    text: "Russia launched a full-scale invasion of Ukraine on 24 February 2022, expanding a conflict that began in 2014. Ukraine defended its capital, Kyiv, and fighting continued in the east and south.",
    source: "United Nations", link: "https://news.un.org/en/focus/ukraine"
  },
  territories: {
    ...gaza,
    text: "The Gaza Strip lies on the Mediterranean coast. The West Bank lies west of the Jordan River and includes East Jerusalem. Israelis and Palestinians have long disputed borders, security and sovereignty, and the two territories are geographically separate."
  },
  malacca: {
    map: "malacca", caption: "Gold line · Illustrative shipping route through the strait", photo: "trade",
    text: "The Strait of Malacca runs between Sumatra and the Malay Peninsula. Ships carrying oil to China use this narrow passage to reach the South China Sea from the Indian Ocean. A closure would force many vessels to take longer routes.",
    source: "US Energy Information Administration", link: "https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints"
  },
  maastricht: {
    map: "maastricht", caption: "Maastricht Treaty · 12 original signatories in blue",
    text: "The Maastricht Treaty was signed in 1992 and entered into force in 1993. It created the European Union and established its Common Foreign and Security Policy.",
    members: "Belgium, Denmark, France, Germany, Greece, Ireland, Italy, Luxembourg, the Netherlands, Portugal, Spain and the UK.",
    source: "European Union", link: "https://european-union.europa.eu/principles-countries-history/principles-and-values/founding-agreements_en"
  },
  japan: {
    map: "japan", caption: "Pacific Ocean · Both treaty partners in blue",
    text: "Japan and the United States signed their current security treaty in 1960. It commits both countries to respond to armed attacks in territories under Japanese administration and allows US forces to use facilities in Japan.",
    source: "Treaty text · Japan MOFA", link: "https://www.mofa.go.jp/region/n-america/us/q&a/ref/1.html"
  },
  wana: {
    map: "wana", caption: "Western Asia and Northern Africa · UN statistical regions",
    text: "WANA (West Asia and North Africa) has no single agreed boundary. This map uses UN statistical regions. Sudan falls in Northern Africa and Türkiye in Western Asia, while Mauritania falls in Western Africa and Iran in Southern Asia.",
    source: "UN Statistics Division", link: "https://unstats.un.org/unsd/methodology/m49/"
  }
};

export default function QuizContext({ id }: { id: string }) {
  const item = lessons[id];
  const photo = item.photo === "trade" ? {
    url: "https://commons.wikimedia.org/wiki/File:CMA_CGM_Benjamin_Franklin.jpeg",
    author: "Eric Garcetti", caption: "Container ship", license: "by/2.0"
  } : photos.find(p => p.slug === item.photo);
  return (
    <aside className="quiz-context" aria-label="Answer explained">
      <figure>
        <img className="answer-map" src={`/quiz-maps/${item.map}.svg`} alt={item.caption} />
        <figcaption>{item.caption} · Natural Earth</figcaption>
      </figure>
      <div>
        <strong>Why this answer?</strong>
        <p>{item.text}</p>
        {item.members && <p className="quiz-members">{item.members}</p>}
        {photo && <div className="quiz-photo">
          <img src={item.photo === "trade" ? "/home/trade.webp" : `/trade-photos/${item.photo}.webp`} alt={photo.caption} />
          <span>{photo.caption} · <a href={photo.url} target="_blank" rel="noreferrer">{photo.author}</a> · {photo.license === "PD" ? "Public domain" : <a href={`https://creativecommons.org/licenses/${photo.license}/`} target="_blank" rel="noreferrer">CC {photo.license.toUpperCase().replace("/", " ")} (cropped)</a>}</span>
        </div>}
        <a href={item.link} target="_blank" rel="noreferrer">{item.source} ↗</a>
      </div>
    </aside>
  );
}
