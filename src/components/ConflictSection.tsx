import { useState } from "react";
import { conflictsByDeaths, conflictsByEconomicLoss, ordinal, type ConflictRecord } from "../data";

import tradePhotos from "../tradePhotos.json";

const additionalPhotos = [
  { slug: "tigray", caption: "Hawzen, 2021", author: "Yan Boechat / VOA", license: "PD", url: "https://commons.wikimedia.org/wiki/File:VOA_Hawzen1.jpg" },
  { slug: "iraq", caption: "Mosul offensive preparations, 2016", author: "Maj. Damien Krantz / US Army", license: "PD", url: "https://commons.wikimedia.org/wiki/File:Battle_of_Mosul_-_Iraqi_security_forces_transport_combat_equipment_2.jpg" },
  { slug: "nigeria", caption: "Displacement in Maiduguri, 2016", author: "VOA", license: "PD", url: "https://commons.wikimedia.org/wiki/File:R%C3%A9fugi%C3%A9sMaiduguri2016C.jpg" },
];

function RankBadge({ rank }: { rank: number }) {
  const colors = ["#dfa92a", "#b0b8c8", "#c07840"];
  const color = colors[rank - 1] ?? "#d1deef";
  return (
    <div
      style={{
        fontFamily: "JetBrains Mono, monospace",
        fontWeight: "bold",
        fontSize: 11,
        color,
        border: `1px solid ${color}40`,
        borderRadius: 4,
        padding: "2px 8px",
        minWidth: 36,
        textAlign: "center",
        letterSpacing: 1,
      }}
    >
      {ordinal(rank).toUpperCase()}
    </div>
  );
}

function ConflictRow({ record, type }: { record: ConflictRecord; type: "deaths" | "economic" }) {
  const slug = record.country.startsWith("Palestine") ? "gaza"
    : record.country === "Ethiopia" ? "tigray" : record.country.toLowerCase();
  const extra = additionalPhotos.find(p => p.slug === slug);
  const photo = extra ?? tradePhotos.find(p => p.slug === slug);
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="conflict-card"
      onClick={() => setExpanded(!expanded)}
      style={{
        backgroundColor: "#0d1520",
        backgroundImage: photo ? `linear-gradient(90deg, #050912f5, #050912bc 36%, #05091230 64%, #050912ed), linear-gradient(0deg, #050912e8, transparent 60%), url("/${extra ? "conflict" : "trade"}-photos/${slug}.webp")` : undefined,
        backgroundPosition: "center",
        backgroundSize: "cover",
        border: "1px solid #283546",
        borderRadius: 12,
        marginBottom: 14,
        textShadow: "0 1px 4px #000",
        cursor: "pointer",
        transition: "background 0.15s",
      }}
    >
      <div className="conflict-main">
        <RankBadge rank={record.rank} />
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "Fraunces, serif", fontSize: 20, fontWeight: 600, color: "#fff" }}>
              {record.name}
            </span>
            <span style={{ fontSize: 11, color: "#d4dfed", background: "#1a2435", borderRadius: 4, padding: "2px 8px" }}>
              {record.country}
            </span>
          </div>
          <div style={{ marginTop: 4, fontSize: 12, color: "#d4dfed", fontFamily: "JetBrains Mono, monospace" }}>
            {record.period}
          </div>
        </div>
        <div style={{ textAlign: "right", minWidth: 120, padding: 8, borderRadius: 8, background: "#050912c9" }}>
          {type === "deaths" ? (
            <div>
              <div style={{ fontSize: 11, color: "#d4dfed", marginBottom: 2 }}>Battle Deaths</div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: "bold", fontSize: 16, color: "#ff8686" }}>
                {record.deaths}
              </div>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: 11, color: "#d4dfed", marginBottom: 2 }}>GDP Impact</div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: "bold", fontSize: 14, color: "#ffbb81" }}>
                {record.gdpDrop}
              </div>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#d4dfed", marginTop: 2 }}>
                {record.economicLoss}
              </div>
            </div>
          )}
        </div>
      </div>

      {expanded && (
        <div
          style={{
            marginTop: 14,
            background: "#050912ed", padding: 14, borderRadius: 8,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 10, color: "#d4dfed", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
              Side A
            </div>
            <div style={{ fontSize: 13, color: "#b0b8c8" }}>{record.side1}</div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#d4dfed", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
              Side B
            </div>
            <div style={{ fontSize: 13, color: "#b0b8c8" }}>{record.side2}</div>
          </div>
          <div style={{ gridColumn: "1 / -1" }}>
            <div style={{ fontSize: 10, color: "#d4dfed", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
              Root Cause
            </div>
            <div style={{ fontSize: 13, color: "#b0b8c8" }}>{record.cause}</div>
          </div>
        </div>
      )}

      <div className="conflict-footer">
        <button type="button" aria-expanded={expanded} style={{ color: "#ffda85", cursor: "pointer", border: 0, background: "transparent", padding: "6px 0", fontSize: 13 }}>
          {expanded ? "▲ Collapse" : "▼ Expand details"}
        </button>
        {photo && (
          <small onClick={event => event.stopPropagation()}>
            {photo.caption} · <a href={photo.url} target="_blank" rel="noreferrer">{photo.author}</a> · {photo.license === "PD" ? "Public domain" :
              <a href={`https://creativecommons.org/licenses/${photo.license}/`} target="_blank" rel="noreferrer">CC {photo.license.toUpperCase().replace("/", " ")}</a>}
          </small>
        )}
      </div>
    </div>
  );
}

export default function ConflictSection() {
  const [activeTab, setActiveTab] = useState<"deaths" | "economic">("deaths");

  const tabs = [
    { key: "deaths" as const, label: "By Deaths" },
    { key: "economic" as const, label: "By Economic Loss" },
  ];

  const data = activeTab === "deaths" ? conflictsByDeaths : conflictsByEconomicLoss;

  return (
    <section id="conflicts" style={{ background: "#070b10", padding: "80px 0" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 2 }}>
          SECTION 01
        </div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 42, fontWeight: 700, color: "#dde4ee", lineHeight: 1.15, marginBottom: 12 }}>
          Which conflict is the
          <br />
          <span style={{ color: "#dfa92a" }}>most harmful?</span>
        </h2>
        <p style={{ fontSize: 15, color: "#7a8899", maxWidth: 580, lineHeight: 1.7, marginBottom: 40 }}>
          We ranked conflicts in the world depending on two measures: how many people have been killed in battle-related deaths (UCDP database), and how much economic loss the conflict caused relative to pre-conflict GDP baselines (World Bank).
        </p>

        <div style={{ display: "flex", gap: 0, marginBottom: 32, borderBottom: "1px solid #1a2435" }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              style={{
                padding: "10px 28px",
                fontFamily: "Inter, sans-serif",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                border: "none",
                background: "transparent",
                color: activeTab === t.key ? "#dfa92a" : "#7a8899",
                borderBottom: activeTab === t.key ? "2px solid #dfa92a" : "2px solid transparent",
                marginBottom: -1,
                transition: "color 0.2s",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 12, color: "#4a5568", marginBottom: 16, fontFamily: "JetBrains Mono, monospace" }}>
          Click any row to expand conflict details
        </div>

        <style>{`
          .conflict-card { padding: 24px 22px 12px }
          .conflict-main { display:grid; grid-template-columns:60px 1fr auto; gap:16px; align-items:start }
          .conflict-footer { margin-top:32px; display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap }
          .conflict-footer small { color:#dde6f2; font-size:11px; line-height:1.6; cursor:auto }
          .conflict-footer a { color:#bbe2ff; text-decoration:underline }
          @media(max-width:640px) {
            .conflict-card { padding:16px 12px 12px; background-blend-mode:normal,normal,normal }
            .conflict-main { grid-template-columns:52px 1fr; gap:10px }
            .conflict-main > :nth-child(2) { background:#060b13bb; padding:8px; border-radius:8px }
            .conflict-main > :last-child { grid-column:2; justify-self:end }
            .conflict-footer { margin-top:12px }
          }
        `}</style>
        {data.map((record) => (
          <ConflictRow key={activeTab + record.name} record={record} type={activeTab} />
        ))}
        <p style={{ fontSize: 12, lineHeight: 1.6, color: "#aebdd0" }}>Photos from Wikimedia Commons, resized, cropped and shaded for display. Each listed Creative Commons license applies to the corresponding adapted photo.</p>

        <div style={{ marginTop: 24, fontSize: 12, color: "#4a5568", lineHeight: 1.6 }}>
          Sources: UCDP/PRIO Armed Conflict Dataset v26.1 (updated 2024); World Bank National Accounts 2024 (NY.GDP.MKTP.KD.ZG).
          Battle-related deaths include combatant fatalities; civilian deaths may significantly exceed these figures.
        </div>
      </div>
    </section>
  );
}
