import { useState } from "react";
import WorldChoropleth, {
  stabilityColor, gdpColor, QUADRANT_COLORS, getQuadrant,
} from "./WorldChoropleth";
import { conflictsByDeaths, politicalStabilityData, gdpGrowthData, countryNames, unstableCountriesIndex } from "../data";

function summarizeDetail(detail: string) {
  const sentences = detail
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .join(" ")
    .trim();

  return sentences || detail.trim();
}

function MapLegend({ items }: { items: { color: string; label: string }[] }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 12 }}>
      {items.map((item) => (
        <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 18, height: 10, background: item.color, borderRadius: 3 }} />
          <span style={{ fontSize: 12, color: "#7a8899", fontFamily: "JetBrains Mono, monospace" }}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

const STABILITY_LEGEND = [
  { color: "#7b1a1a", label: "< −2.0 — Very unstable" },
  { color: "#d94d2b", label: "−2.0 to −1.5 — Unstable" },
  { color: "#e77d3a", label: "−1.5 to −1.0" },
  { color: "#e9a13b", label: "−1.0 to −0.5" },
  { color: "#e8d76d", label: "−0.5 to 0" },
  { color: "#a8d76b", label: "0 to 0.5" },
  { color: "#5ebd7a", label: "0.5 to 1.0" },
  { color: "#2b9b5d", label: "1.0 to 1.5" },
  { color: "#0e6647", label: "≥ 1.5 — Very strong" },
  { color: "#1a2435", label: "No data" },
];

const GDP_LEGEND = [
  { color: "#7b1a1a", label: "< −15% — Very low" },
  { color: "#d94d2b", label: "−15% to −5% — Low" },
  { color: "#f0a34a", label: "−5% to 0% — Weak" },
  { color: "#e9d66a", label: "0% to 2% — Moderate" },
  { color: "#a9d9b2", label: "2% to 5% — Healthy" },
  { color: "#7ec8d8", label: "5% to 8% — Strong" },
  { color: "#1d4f9b", label: "≥ 8% — Very strong" },
  { color: "#1a2435", label: "No data" },
];

const QUADRANT_LEGEND = [
  { color: "#0e6647", label: "Stable & thriving — strong stability, strong growth" },
  { color: "#8a6010", label: "Volatile & growing — low stability, strong growth" },
  { color: "#1a4a8a", label: "Stable & stagnant — strong stability, low growth" },
  { color: "#8a1a1a", label: "Crisis zone — low stability, low growth" },
  { color: "#1a2435", label: "Missing one or both indicators" },
];

const deathMarkers = conflictsByDeaths.map((c) => ({
  coordinates: [c.lon, c.lat] as [number, number],
  label: c.name,
  rank: c.rank,
}));

function InstabilityIndex({ highlightedCountryId, onSelectCountry }: {
  highlightedCountryId: string | null;
  onSelectCountry: (countryId: string | null) => void;
}) {
  return (
    <div style={{ marginTop: 48, borderTop: "1px solid #1a2435", paddingTop: 36 }}>
      <h3 style={{ fontFamily: "Fraunces, serif", fontSize: 26, fontWeight: 600, color: "#dde4ee", marginBottom: 8 }}>
        Instability Index
      </h3>
      <p style={{ fontSize: 13, color: "#7a8899", marginBottom: 28, maxWidth: 640, lineHeight: 1.7 }}>
        The 15 lowest 2023 estimates plus five additional country profiles. Ranks cover all 171 mapped economies with estimates, starting with the lowest. Context may include later events.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {unstableCountriesIndex.map((entry, i) => {
          const accent = stabilityColor(entry.score);
          const summary = summarizeDetail(entry.detail);

          return (
            <div
              key={entry.country}
              style={{
                borderTop: i === 0 ? "1px solid #1a2435" : "none",
                borderBottom: "1px solid #1a2435",
                borderLeft: `3px solid ${accent}`,
                background: "transparent",
              }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                padding: "16px 20px",
                gap: 16,
              }}>
                <div style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11,
                  color: "#4a5568",
                  minWidth: 24,
                  textAlign: "right",
                }}>
                  {entry.rank}
                </div>
                <div style={{ fontSize: 22, lineHeight: 1, minWidth: 30 }}>{entry.flag}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <button
                    type="button"
                    onClick={() => onSelectCountry(entry.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      padding: 0,
                      cursor: "pointer",
                      font: "inherit",
                      textAlign: "left",
                      color: highlightedCountryId === entry.id ? "#f6d365" : "#dde4ee",
                      fontWeight: 600,
                      fontSize: 15,
                    }}
                  >
                    {entry.country}
                  </button>
                  <span style={{
                    display: "inline-block",
                    marginLeft: 10,
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 11,
                    color: accent,
                    background: `${accent}18`,
                    padding: "1px 7px",
                    borderRadius: 4,
                  }}>
                    {entry.score.toFixed(3)}
                  </span>
                </div>
              </div>

              <div style={{
                padding: "0 20px 20px 73px",
              }}>
                <div style={{
                  fontSize: 13,
                  color: "#b0b8c8",
                  lineHeight: 1.85,
                  borderTop: "1px solid #1a2435",
                  paddingTop: 18,
                }}>
                  {summary}
                </div>
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    fontSize: 11,
                    fontFamily: "JetBrains Mono, monospace",
                    color: "#4a5568",
                  }}>
                    WGI Political Stability 2023: {entry.score.toFixed(3)}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 16, fontSize: 12, color: "#4a5568" }}>
        Source: World Bank WGI 2026 edition, 2023 estimates. Scores represent governance estimates; lower scores indicate higher perceived risk of political violence, terrorism, or unconstitutional regime change.
      </div>
    </div>
  );
}

export default function StabilitySection() {
  const [activeTab, setActiveTab] = useState<"A" | "B" | "C">("A");
  const [highlightedCountryId, setHighlightedCountryId] = useState<string | null>(null);

  const handleCountrySelect = (countryId: string | null) => {
    setHighlightedCountryId((prev) => (prev === countryId ? null : countryId));
  };

  const tabs = [
    { key: "A" as const, label: "Map A · Political Stability" },
    { key: "B" as const, label: "Map B · GDP Growth" },
    { key: "C" as const, label: "Map C · Country Classification" },
  ];

  return (
    <section id="stability" style={{ background: "rgb(28, 48, 73)", padding: "80px 0" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 8, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 2 }}>
          SECTION 03
        </div>
        <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 42, fontWeight: 700, color: "#dde4ee", lineHeight: 1.15, marginBottom: 12 }}>
          Is the country
          <span style={{ color: "#dfa92a" }}> stable?</span>
        </h2>
        <p style={{ fontSize: 15, color: "#7a8899", maxWidth: 640, lineHeight: 1.7, marginBottom: 36 }}>
          Three lenses on global stability: political governance, economic growth, and a combined classification showing which states are thriving, struggling, or in crisis.
          Hover over any country to view its data. Colors and ranks use unrounded values.
          <br />
          <a style={{ color: "#94caff" }} href="https://www.worldbank.org/en/publication/worldwide-governance-indicators" target="_blank" rel="noopener noreferrer">World Bank WGI · 2023 estimates (2026 edition)</a>
          {" · "}
          <a style={{ color: "#94caff" }} href="https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG" target="_blank" rel="noopener noreferrer">World Bank · 2024 GDP growth</a>
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, flexWrap: "wrap", borderBottom: "1px solid #1a2435", marginBottom: 24 }}>
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              style={{
                padding: "10px 22px",
                fontFamily: "Inter, sans-serif",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                border: "none",
                background: "transparent",
                color: activeTab === t.key ? "#dfa92a" : "#7a8899",
                borderBottom: activeTab === t.key ? "2px solid #dfa92a" : "2px solid transparent",
                marginBottom: -1,
                transition: "color 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Map A: Political Stability */}
        {activeTab === "A" && (
          <div>
            <div style={{ fontSize: 14, color: "#b0b8c8", marginBottom: 16, lineHeight: 1.7, maxWidth: 700 }}>
              <strong style={{ color: "#dde4ee" }}>WGI Political Stability Estimate (2023)</strong> measures the likelihood that a government will be destabilized by unconstitutional or violent means. Positive scores indicate greater stability; negative scores indicate elevated risk of political violence, terrorism, or government overthrow.
            </div>
            <WorldChoropleth
              colorFn={(id) => stabilityColor(politicalStabilityData[id])}
              tooltipFn={(id) => {
                const name = countryNames[id];
                const v = politicalStabilityData[id];
                if (!name) return null;
                return {
                  name,
                  value: v !== undefined ? `WGI estimate: ${v > 0 ? "+" : ""}${v.toFixed(3)}` : "No data",
                };
              }}
              highlightedCountryId={highlightedCountryId}
            />
            <MapLegend items={STABILITY_LEGEND} />
          </div>
        )}

        {/* Map B: GDP Growth + Conflict Markers */}
        {activeTab === "B" && (
          <div>
            <div style={{ fontSize: 14, color: "#b0b8c8", marginBottom: 16, lineHeight: 1.7, maxWidth: 700 }}>
              <strong style={{ color: "#dde4ee" }}>Annual GDP Growth Rate 2024 (World Bank)</strong> illustrates economic performance against the backdrop of active conflicts. Gold markers indicate the top 10 highest-death conflicts. Note the severe contraction in Ukraine (−28.8% in 2022) and Sudan (−14.0% in 2024) and persistent stagnation in conflict-affected states.
            </div>
            <WorldChoropleth
              colorFn={(id) => gdpColor(gdpGrowthData[id])}
              tooltipFn={(id) => {
                const name = countryNames[id];
                const v = gdpGrowthData[id];
                if (!name) return null;
                return {
                  name,
                  value: v !== undefined ? `GDP Growth 2024: ${v > 0 ? "+" : ""}${v.toFixed(2)}%` : "No data",
                };
              }}
              markers={deathMarkers}
              highlightedCountryId={highlightedCountryId}
            />
            <MapLegend items={GDP_LEGEND} />
            <div style={{ marginTop: 20, padding: "18px 20px", background: "#111922", border: "1px solid #1a2435", borderLeft: "3px solid #dfa92a", borderRadius: 8 }}>
              <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#dfa92a", letterSpacing: 1, marginBottom: 8 }}>
                UKRAINE · GDP GROWTH CONTEXT
              </div>
              <p style={{ margin: "0 0 14px", fontSize: 13, color: "#b0b8c8", lineHeight: 1.7 }}>
                Russia launched its full-scale invasion of Ukraine in February 2022. The sharp contraction that year was followed by a partial rebound, but positive growth does not mean the war has ended.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10 }}>
                {[
                  { label: "2019–21 avg.", value: "+1.0%" },
                  { label: "2022", value: "−28.8%" },
                  { label: "2023", value: "+5.5%" },
                  { label: "2024", value: "+3.2%" },
                ].map((item) => (
                  <div key={item.label} style={{ padding: "10px 12px", background: "rgba(255,255,255,0.025)", borderRadius: 6 }}>
                    <div style={{ fontSize: 11, color: "#7a8899", marginBottom: 5 }}>{item.label}</div>
                    <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 16, fontWeight: 600, color: item.value.startsWith("−") ? "#ef7777" : "#dde4ee" }}>{item.value}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#4a5568" }}>
                Source: World Bank GDP growth (annual %), indicator NY.GDP.MKTP.KD.ZG. The baseline is the 2019–2021 arithmetic mean.
              </div>
            </div>
            <div style={{ marginTop: 10, fontSize: 12, color: "#4a5568", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 10, height: 10, background: "#dfa92a", borderRadius: "50%" }} />
              Gold markers = top-10 conflict locations by battle deaths (hover over the map countries for GDP data)
            </div>
          </div>
        )}

        {/* Map C: Quadrant Classification */}
        {activeTab === "C" && (
          <div>
            <div style={{ fontSize: 14, color: "#b0b8c8", marginBottom: 16, lineHeight: 1.7, maxWidth: 700 }}>
              <strong style={{ color: "#dde4ee" }}>Country Classification Matrix</strong> groups countries by stability and growth. High stability is defined as WGI ≥ 0, and high growth as GDP growth ≥ 2%. This makes it easier to see which countries are strong, fragile, or under pressure.
            </div>
            <WorldChoropleth
              colorFn={(id) => {
                const s = politicalStabilityData[id];
                const g = gdpGrowthData[id];
                if (s === undefined || g === undefined) return "#1a2435";
                const q = getQuadrant(s, g);
                return QUADRANT_COLORS[q];
              }}
              tooltipFn={(id) => {
                const name = countryNames[id];
                if (!name) return null;
                const s = politicalStabilityData[id];
                const g = gdpGrowthData[id];
                if (s === undefined || g === undefined) {
                  const missing = s === undefined && g === undefined ? "both indicators" : s === undefined ? "stability" : "GDP growth";
                  return { name, value: "No data for " + missing };
                }
                const labels: Record<string, string> = {
                  "stable-thriving": "Stable & Thriving",
                  "volatile-growing": "Volatile & Growing",
                  "stable-stagnant": "Stable & Stagnant",
                  "crisis": "Crisis Zone",
                };
                return { name, value: labels[getQuadrant(s, g)] };
              }}
              highlightedCountryId={highlightedCountryId}
            />
            <MapLegend items={QUADRANT_LEGEND} />
            <div style={{ marginTop: 14, fontSize: 12, color: "#4a5568" }}>
              Thresholds: Stability ≥ 0 = High (WGI 2023); GDP Growth ≥ 2% = High (classification cutoff).
              Data: World Bank WGI 2023 (2026 edition) and World Bank National Accounts 2024.
            </div>
          </div>
        )}

        {/* Unstable countries index */}
        <InstabilityIndex highlightedCountryId={highlightedCountryId} onSelectCountry={handleCountrySelect} />
      </div>
    </section>
  );
}
