import { useState } from "react";
import {
  COUNTRY_RELATIONSHIPS,
  TIER_META,
  summaryToPoints,
  type RelationshipTier,
} from "../countryRelationships";

const BASE_TIERS: RelationshipTier[] = ["alliance", "partnership", "strained", "confrontation"];

interface Props {
  country: string;
  flag: string;
  profiledCountries: readonly string[];
  onOpenCountry: (country: string) => void;
}

export default function RelationshipSpectrum({ country, flag, profiledCountries, onOpenCountry }: Props) {
  const partners = [...(COUNTRY_RELATIONSHIPS[country] ?? [])].sort(
    (a, b) => TIER_META[a.tier].rank - TIER_META[b.tier].rank,
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (partners.length === 0) return null;

  const tiers = partners.some((p) => p.tier === "war") ? [...BASE_TIERS, "war" as const] : BASE_TIERS;
  const selected = partners[Math.min(selectedIndex, partners.length - 1)];
  const meta = TIER_META[selected.tier];
  const step = (delta: number) => setSelectedIndex((i) => (i + delta + partners.length) % partners.length);

  const friendly = partners.filter((p) => p.tier === "alliance" || p.tier === "partnership").length;
  const hostile = partners.length - friendly;

  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      }}
    >
      {/* Headline */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 40, lineHeight: 1 }} aria-hidden="true">{flag}</span>
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 28, fontWeight: 700, color: "#dde4ee", lineHeight: 1.1 }}>{country}</div>
            <div style={{ color: "#7a8899", fontSize: 13, marginTop: 4 }}>
              {partners.length} key relationships · {friendly} friendly · {hostile} tense or hostile
            </div>
          </div>
        </div>
        <div style={{ display: "flex", height: 8, width: 200, borderRadius: 4, overflow: "hidden", background: "#1a2435" }} aria-hidden="true">
          {partners.map((p) => (
            <div key={p.partner} style={{ flex: 1, background: TIER_META[p.tier].color, borderRight: "2px solid #0b1017" }} />
          ))}
        </div>
      </div>

      {/* Spectrum */}
      <div style={{ overflowX: "auto", paddingBottom: 4 }}>
        <div style={{ minWidth: 560 }}>
          <div
            style={{
              height: 6,
              borderRadius: 3,
              marginBottom: 12,
              background: `linear-gradient(90deg, ${tiers.map((t) => TIER_META[t].color).join(", ")})`,
            }}
            aria-hidden="true"
          />
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${tiers.length}, 1fr)`, gap: 10 }}>
            {tiers.map((tier) => {
              const inTier = partners.filter((p) => p.tier === tier);
              const tierMeta = TIER_META[tier];
              return (
                <div key={tier}>
                  <div
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: 10,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: inTier.length ? tierMeta.color : "#3b4a5c",
                      marginBottom: 8,
                    }}
                  >
                    {tierMeta.label}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, minHeight: 44 }}>
                    {inTier.length === 0 && (
                      <div style={{ border: "1px dashed #1f2b3b", borderRadius: 8, height: 40 }} aria-hidden="true" />
                    )}
                    {inTier.map((p) => {
                      const index = partners.indexOf(p);
                      const isSelected = p === selected;
                      return (
                        <button
                          key={p.partner}
                          type="button"
                          onClick={() => setSelectedIndex(index)}
                          aria-pressed={isSelected}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            width: "100%",
                            padding: "8px 10px",
                            borderRadius: 8,
                            border: `1px solid ${isSelected ? tierMeta.color : "#1f2b3b"}`,
                            background: isSelected ? tierMeta.soft : "#0f161f",
                            color: isSelected ? "#f1f5fa" : "#aab6c4",
                            cursor: "pointer",
                            textAlign: "left",
                            fontSize: 13,
                            fontFamily: "Inter, sans-serif",
                            transition: "background 150ms, border-color 150ms, transform 150ms",
                            transform: isSelected ? "translateY(-1px)" : "none",
                            boxShadow: isSelected ? `0 6px 18px ${tierMeta.soft}` : "none",
                          }}
                        >
                          <span style={{ fontSize: 18, lineHeight: 1 }} aria-hidden="true">{p.flag}</span>
                          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.partner}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail */}
      <div
        key={`${country}-${selected.partner}`}
        className="relationship-detail"
        style={{
          marginTop: 18,
          borderRadius: 12,
          border: "1px solid #1a2435",
          borderLeft: `4px solid ${meta.color}`,
          background: `linear-gradient(135deg, ${meta.soft}, rgba(11,16,23,0) 60%), #0e141c`,
          padding: "20px 22px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 28, lineHeight: 1 }} aria-hidden="true">{flag}</span>
            <span style={{ color: meta.color, fontSize: 18 }} aria-hidden="true">{selected.tier === "alliance" || selected.tier === "partnership" ? "⟷" : "⇢⇠"}</span>
            <span style={{ fontSize: 28, lineHeight: 1 }} aria-hidden="true">{selected.flag}</span>
            <div style={{ marginLeft: 4 }}>
              <div style={{ color: "#dde4ee", fontSize: 18, fontWeight: 600 }}>{country} &amp; {selected.partner}</div>
              <div style={{ color: meta.color, fontSize: 14, fontWeight: 600, marginTop: 2 }}>{selected.status}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <NavButton label="Previous relationship" onClick={() => step(-1)}>←</NavButton>
            <span style={{ alignSelf: "center", color: "#7a8899", fontSize: 12, fontFamily: "JetBrains Mono, monospace", minWidth: 36, textAlign: "center" }}>
              {partners.indexOf(selected) + 1}/{partners.length}
            </span>
            <NavButton label="Next relationship" onClick={() => step(1)}>→</NavButton>
          </div>
        </div>

        <ul style={{ listStyle: "none", margin: "16px 0 0", padding: 0, display: "grid", gap: 8 }}>
          {summaryToPoints(selected.summary).map((point) => (
            <li key={point} style={{ display: "flex", gap: 10, color: "#c9d3df", fontSize: 15, lineHeight: 1.55 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: meta.color, marginTop: 9, flexShrink: 0 }} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {profiledCountries.includes(selected.partner) && (
          <button
            type="button"
            onClick={() => onOpenCountry(selected.partner)}
            style={{
              marginTop: 16,
              padding: "7px 12px",
              borderRadius: 6,
              border: "1px solid #243447",
              background: "transparent",
              color: "#dfa92a",
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            See it from {selected.partner}&apos;s side →
          </button>
        )}
      </div>
    </div>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        border: "1px solid #243447",
        background: "#111922",
        color: "#dde4ee",
        fontSize: 16,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}
