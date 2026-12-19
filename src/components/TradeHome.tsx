import { useEffect, useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { conflictsByEconomicLoss } from "../data";
import photos from "../tradePhotos.json";
import "./trade.css";

export const cases = conflictsByEconomicLoss.map(conflict => {
  const photo = photos[conflict.rank - 1];
  return { ...conflict, ...photo, href: "/trade/" + photo.slug + "/" };
});
export const tradeIndex = cases.findIndex(c => c.href === location.pathname.replace(/\/?$/, "/"));

// Separate nearby numbered circles while keeping a dot at each geographic position.
const offsets = [[0,-12],[25,-21],[0,0],[-2,19],[-5,13],[-12,2],[12,10],[14,-3],[-26,-7],[0,0]];

export default function TradeHome() {
  const [index, select] = useState(0);
  const [playing, play] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => select(i => (i + 1) % cases.length), 2300);
    return () => clearInterval(timer);
  }, [playing]);
  const active = cases[index];
  return <section id="trade" className="trade-home">
    <small>SECTION 02 · TRADE IMPACT</small>
    <h1>How does conflict affect <em>global trade?</em></h1>
    <p>Explore ten conflicts and crises ranked by economic loss. Select a numbered circle or a photograph to compare trade before and after each crisis began.</p>
    <div className="trade-atlas">
      <ComposableMap width={920} height={444} projection="geoNaturalEarth1" projectionConfig={{scale:165}} style={{width:"100%",display:"block"}}>
        <Geographies geography="/world-110m.json">
          {({geographies}) => geographies.map(g => <Geography key={g.rsmKey} geography={g} fill="#20354a" stroke="#091829" strokeWidth={0.65} style={{default:{outline:"none",pointerEvents:"none"}}} />)}
        </Geographies>
        {cases.map((c,i) => {
          const [x,y] = offsets[i];
          const hot = i === index;
          return <Marker key={c.slug} coordinates={[c.lon,c.lat]}>
            <a href={c.href} aria-label={c.name} className="trade-point">
              <title>{c.name}</title>
              <line x2={x} y2={y} stroke="#efc557" strokeWidth={1.2}/>
              <circle r={2.3} fill="#ffdf85"/>
              <g transform={`translate(${x},${y})`}>
                {hot && <circle className={playing ? "trade-pulse" : ""} r={16} fill="none" stroke="#ffd66c" pointerEvents="none"/>}
                <circle r={hot ? 13 : 10} fill={hot ? "#ffc754" : "#07121f"} stroke="#ffce65" strokeWidth={1.5}/>
                <text textAnchor="middle" y={4} fontSize={11} fontWeight={700} fill={hot ? "#07121f" : "#ffdf85"}>{c.rank}</text>
              </g>
            </a>
          </Marker>;
        })}
      </ComposableMap>
      <div className="atlas-caption">
        <a href={active.href}>{String(active.rank).padStart(2,"0")} · {active.name} →</a>
        <button type="button" onClick={() => play(!playing)}>{playing ? "Pause" : "Play"}</button>
      </div>
    </div>
    <div className="trade-grid">
      {cases.map(c => <figure key={c.slug}>
        <a className="trade-photo" href={c.href}>
          <img loading="lazy" src={"/trade-photos/" + c.slug + ".webp"} alt="" />
          <small>{String(c.rank).padStart(2,"0")}</small>
          <span>Click here to explore <strong>{c.name} →</strong></span>
        </a>
        <figcaption>{c.caption} · <a href={c.url} target="_blank" rel="noreferrer">{c.author}</a> · {c.license === "PD" ? "Public domain" :
          <a href={"https://creativecommons.org/licenses/"+c.license+"/"} target="_blank" rel="noreferrer">CC {c.license.toUpperCase().replace("/", " ")}</a>}
        </figcaption>
      </figure>)}
    </div>
    <p className="trade-credit">Photos from Wikimedia Commons, resized and displayed with a square crop and shading. Each credited Creative Commons license also applies to the corresponding adaptation. Map boundaries from Natural Earth via world-atlas.</p>
  </section>;
}
