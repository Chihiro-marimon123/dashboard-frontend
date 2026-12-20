import { useState } from "react";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";

export const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
export const MAP_WIDTH = 800;
export const MAP_HEIGHT = 400;

export interface MapMarker {
  coordinates: [number, number];
  label: string;
  rank: number;
}

interface TooltipContent {
  name: string;
  value: string;
}

interface WorldChoroplethProps {
  colorFn: (id: string) => string;
  tooltipFn: (id: string) => TooltipContent | null;
  markers?: MapMarker[];
  onMarkerSelect?: (rank: number) => void;
  selectedRank?: number | null;
  children?: React.ReactNode;
  highlightedCountryId?: string | null;
}

export default function WorldChoropleth({ colorFn, tooltipFn, markers, onMarkerSelect, selectedRank, children, highlightedCountryId }: WorldChoroplethProps) {
  const [tooltip, setTooltip] = useState<{ content: TooltipContent; x: number; y: number } | null>(null);

  return (
    <div className="relative" style={{ background: "#070b10", borderRadius: 8, overflow: "hidden" }}>
      <ComposableMap
        projection="geoNaturalEarth1"
        projectionConfig={{ scale: 155 }}
        width={MAP_WIDTH}
        height={MAP_HEIGHT}
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const id = geo.id == null
                ? (geo.properties.name === "Kosovo" ? "XKX" : String(geo.properties.name))
                : String(Number(geo.id));
              const isHighlighted = highlightedCountryId !== null && highlightedCountryId !== undefined && id === highlightedCountryId;
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  data-country={id}
                  fill={colorFn(id)}
                  stroke={isHighlighted ? "#f6d365" : "#0c1420"}
                  strokeWidth={isHighlighted ? 2 : 0.4}
                  onMouseEnter={(evt: React.MouseEvent) => {
                    const info = tooltipFn(id);
                    if (info) setTooltip({ content: info, x: evt.clientX, y: evt.clientY });
                  }}
                  onMouseMove={(evt: React.MouseEvent) => {
                    setTooltip((prev) => prev ? { ...prev, x: evt.clientX, y: evt.clientY } : null);
                  }}
                  onMouseLeave={() => setTooltip(null)}
                  style={{
                    default: { outline: "none", opacity: highlightedCountryId && !isHighlighted ? 0.6 : 1 },
                    hover: { outline: "none", opacity: isHighlighted ? 1 : highlightedCountryId ? 0.55 : 0.75 },
                    pressed: { outline: "none", opacity: highlightedCountryId && !isHighlighted ? 0.6 : 1 },
                  }}
                />
              );
            })
          }
        </Geographies>
        {markers?.map(m => {
          // Offset tightly clustered markers and retain a line to the actual location.
          const [x, y] = ({1:[0,-13], 7:[-15,0], 8:[14,-3], 2:[0,14], 5:[-12,0], 4:[10,0]} as Record<number, number[]>)[m.rank] ?? [0,0];
          const selected = selectedRank === m.rank;
          return (
            <Marker key={m.label} coordinates={m.coordinates}>
              <path d={`M0 0L${x} ${y}`} stroke="#fff1af" strokeWidth={1.3} pointerEvents="none" />
              <circle r={2} fill="#ffcc50" stroke="#111" pointerEvents="none" />
              <g transform={`translate(${x} ${y})`} role="button" tabIndex={0} aria-label={m.label} aria-pressed={selected}
                style={{cursor:"pointer"}} opacity={highlightedCountryId && !selected ? 0.65 : 1}
                onClick={() => onMarkerSelect?.(m.rank)}
                onKeyDown={e => { if(e.key === "Enter" || e.key === " ") { e.preventDefault(); onMarkerSelect?.(m.rank); } }}>
                <circle r={10} fill="transparent" />
                <circle r={8} fill={selected ? "#fff3c2" : "#ffca50"} stroke={selected ? "#fff" : "#202029"} strokeWidth={1.5} />
                <text textAnchor="middle" y={3} fontSize={9} fontWeight={800} fill="#15131a">{m.rank}</text>
              </g>
            </Marker>
          );
        })}
        {children}
      </ComposableMap>

      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            left: tooltip.x + 16,
            top: tooltip.y - 12,
            background: "#111922",
            border: "1px solid #1a2435",
            borderRadius: 6,
            padding: "8px 14px",
            maxWidth: 260,
            boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ fontWeight: 600, fontSize: 13, color: "#dde4ee", marginBottom: 3 }}>
            {tooltip.content.name}
          </div>
          <div style={{ fontSize: 12, color: "#dfa92a", fontFamily: "JetBrains Mono, monospace" }}>
            {tooltip.content.value}
          </div>
        </div>
      )}
    </div>
  );
}

// Color helpers
export function stabilityColor(v: number | undefined): string {
  if (v === undefined) return "#1a2435";
  if (v < -2) return "#7b1a1a";
  if (v < -1.5) return "#d94d2b";
  if (v < -1) return "#e77d3a";
  if (v < -0.5) return "#e9a13b";
  if (v < 0) return "#e8d76d";
  if (v < 0.5) return "#a8d76b";
  if (v < 1) return "#5ebd7a";
  if (v < 1.5) return "#2b9b5d";
  return "#0e6647";
}

export function gdpColor(v: number | undefined): string {
  if (v === undefined) return "#1a2435";
  if (v < -15) return "#7b1a1a";
  if (v < -5) return "#d94d2b";
  if (v < 0) return "#f0a34a";
  if (v < 2) return "#e9d66a";
  if (v < 5) return "#a9d9b2";
  if (v < 8) return "#7ec8d8";
  return "#1d4f9b";
}

export const QUADRANT_COLORS: Record<string, string> = {
  "stable-thriving": "#50dba4",
  "volatile-growing": "#ffca59",
  "stable-stagnant": "#76baff",
  "crisis": "#ff7379",
};

export function getQuadrant(stability: number | undefined, gdp: number | undefined): keyof typeof QUADRANT_COLORS {
  const highS = stability !== undefined ? stability >= 0 : false;
  const highG = gdp !== undefined ? gdp >= 2 : false;
  if (highS && highG) return "stable-thriving";
  if (!highS && highG) return "volatile-growing";
  if (highS && !highG) return "stable-stagnant";
  return "crisis";
}
