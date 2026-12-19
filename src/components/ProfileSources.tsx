import type { ReactNode } from "react";

type Links = readonly (readonly [label: string, url: string])[];

export default function ProfileSources({ sources, fullscreen, children, government, showMissingOfficial = true }: {
  sources: readonly (readonly [country: string, official: Links, news: Links])[];
  fullscreen: boolean;
  children?: ReactNode;
  government?: string;
  showMissingOfficial?: boolean;
}) {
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
        {children}
        {sources.map(([country, official, news]) => (
          <section key={country} style={{ borderTop: "1px solid #304258", marginTop: 16, paddingTop: 12 }}>
            <h4 style={{ fontSize: 16, fontWeight: 600 }}>{country}</h4>
            {official.length === 0 && <p>This summary relies on news and analysis. {!showMissingOfficial || (government === "French" || government === "Canadian") && country === "China" ? null : <>No {government ? government + " " : ""}government sources were identified in the search.</>}</p>}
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
