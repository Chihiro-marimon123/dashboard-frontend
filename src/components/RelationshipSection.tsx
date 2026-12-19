import { useState } from "react"

const W = 900
const H = 500

interface Country {
  id: string
  name: string
  x: number
  y: number
  color: string
  bloc: string
  flag: string
}

interface Relationship {
  from: string
  to: string
  type: "alliance" | "partnership" | "cooperation" | "competitive" | "hostile"
  label: string
  detail: string
}

const countries: Country[] = [
  {
    id: "USA",
    name: "United States",
    x: 155,
    y: 280,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇺🇸",
  },
  {
    id: "CAN",
    name: "Canada",
    x: 118,
    y: 158,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇨🇦",
  },
  {
    id: "UK",
    name: "United Kingdom",
    x: 285,
    y: 125,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇬🇧",
  },
  {
    id: "FRA",
    name: "France",
    x: 358,
    y: 165,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇫🇷",
  },
  {
    id: "DEU",
    name: "Germany",
    x: 418,
    y: 110,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇩🇪",
  },
  {
    id: "ITA",
    name: "Italy",
    x: 450,
    y: 215,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇮🇹",
  },
  {
    id: "JPN",
    name: "Japan",
    x: 730,
    y: 155,
    color: "#4488ff",
    bloc: "G7",
    flag: "🇯🇵",
  },
  {
    id: "RUS",
    name: "Russia",
    x: 600,
    y: 105,
    color: "#ef4444",
    bloc: "Other",
    flag: "🇷🇺",
  },
  {
    id: "CHN",
    name: "China",
    x: 695,
    y: 290,
    color: "#f97316",
    bloc: "Other",
    flag: "🇨🇳",
  },
  {
    id: "IND",
    name: "India",
    x: 600,
    y: 390,
    color: "#22c55e",
    bloc: "Other",
    flag: "🇮🇳",
  },
]

const explanations: Record<string, string> = {
  "Special Relationship": "This phrase describes close British and American cooperation. It includes intelligence sharing, nuclear cooperation and joint military planning.",
  "NATO": "The North Atlantic Treaty Organization is a collective defence alliance. Under Article 5, each ally must assist an attacked member, choosing the action it considers necessary.",
  "Five Eyes": "Australia, Canada, New Zealand, the United Kingdom and the United States share intelligence through Five Eyes. It grew out of British and American signals intelligence cooperation during World War II.",
  "USMCA": "The United States–Mexico–Canada Agreement replaced NAFTA in 2020. It sets regional trade rules, including which products qualify for tariff preferences.",
  "NORAD": "The North American Aerospace Defense Command is a joint Canadian and US command. It monitors airborne threats and coordinates the defence of North American airspace.",
  "Historical ally": "France formally allied with the United States in 1778 during the American Revolution. French troops and ships helped secure the American victory at Yorktown in 1781.",
  "Major trade partner": "Germany and the United States trade cars, machinery and pharmaceuticals. German carmakers also operate American factories, so tariffs can affect supply chains on both sides.",
  "US-Japan Security Treaty": "The 1960 treaty commits Japan and the United States to act against an armed attack in territories under Japanese administration. It also provides for US forces to use facilities in Japan.",
  "Quad": "Australia, India, Japan and the United States meet through the Quadrilateral Security Dialogue. They cooperate on maritime security and disaster relief without a mutual defence obligation.",
  "iCET": "The US–India Initiative on Critical and Emerging Technology launched in 2023. It brought researchers, businesses and governments together on semiconductors, space and other technologies.",
  "Growing ties": "India and the United States have expanded joint exercises and defence technology projects. India also maintains defence ties with Russia.",
  "Strategic competition": "The United States and China compete over advanced technology and influence in the Indo-Pacific. US restrictions on advanced chip exports and tensions over Taiwan have sharpened that competition.",
  "Sanctions": "After Russia annexed Crimea in 2014, several governments imposed financial and trade restrictions. They expanded those measures after Russia launched its full-scale invasion of Ukraine in 2022.",
  "US support for Ukraine": "The United States has supplied Ukraine with weapons and financial assistance. This support for Ukraine’s defence has deepened tensions between Washington and Moscow.",
  "Lancaster House": "The UK and France signed two defence treaties at Lancaster House in 2010. They agreed to build a joint expeditionary force and share facilities for nuclear stockpile research.",
  "Commonwealth": "The Commonwealth of Nations is a voluntary association that includes Canada and the United Kingdom. Members cooperate on education and development while retaining independent foreign policies.",
  "Élysée Treaty": "France and West Germany signed the Élysée Treaty in 1963 to support reconciliation after World War II. It established regular consultations on foreign policy, defence and education.",
  "EU core": "France and Germany were founding members of the European Economic Community, a predecessor of the European Union. Their joint proposals often shape EU policy.",
  "Nord Stream": "The Nord Stream pipelines were built to carry Russian gas directly to Germany under the Baltic Sea. Germany halted certification of Nord Stream 2 in February 2022, and explosions damaged both systems that September.",
  "Ukraine support": "France has supplied Ukraine with military equipment and training since Russia’s full-scale invasion. French assistance includes artillery and air defence systems.",
  "EU sanctions on Russia vs. earlier gas trade": "Italy previously bought substantial quantities of Russian natural gas. Following Russia’s full-scale invasion of Ukraine, Italy diversified its gas supplies and implemented European Union sanctions against Russia.",
  "Senkaku/Diaoyu dispute": "Japan administers islands in the East China Sea called Senkaku in Japan and Diaoyu in China. China and Taiwan also claim them, and patrols near the islands have repeatedly caused friction.",
  "Kuril dispute": "Soviet forces took control of four island groups north of Japan at the end of World War II. Russia administers them and Japan claims them as its Northern Territories, a dispute that has obstructed a peace treaty.",
  "No-Limits Partnership": "In February 2022, China and Russia described their friendship as having “no limits.” They cooperate on energy and diplomacy, but the declaration did not create a mutual defence obligation.",
  "Arms": "India has bought Soviet and Russian military equipment for decades. Its armed forces still rely on Russian spare parts for many aircraft and other systems.",
  "Discounted oil": "After Russia invaded Ukraine in 2022, European buyers sharply reduced purchases of Russian crude. Indian refiners increased purchases as Russian suppliers offered discounts to attract new buyers.",
  "LAC border clashes": "The Line of Actual Control separates Indian and Chinese forces along their disputed frontier. The two sides disagree on its exact course, and a deadly clash in the Galwan Valley in 2020 deepened mistrust.",
  "Free & Open Indo-Pacific": "Japan and India support freedom of navigation and respect for international law across the Indian and Pacific Oceans. They pursue these goals through naval exercises and infrastructure projects.",
  "Strategic partner": "France and India launched a strategic partnership in 1998. Their cooperation includes defence, civil nuclear energy and space research.",
  "Rafale": "The Rafale is a French multirole fighter aircraft built by Dassault Aviation. India signed an agreement in 2016 to buy 36 aircraft for its air force from France.",
  "Defence cooperation": "Canada and France work together through NATO and share interests in North Atlantic security. Their cooperation includes joint exercises and support for Ukraine.",
  "EV and canola tariffs": "Canada imposed tariffs on Chinese electric vehicles in 2024 over concerns about subsidies. China later imposed tariffs on Canadian agricultural goods including canola oil and meal.",
  "Canadian support for Ukraine": "Canada has provided military equipment and training to Ukraine. It also expanded sanctions against Russia after the full-scale invasion in 2022.",
  "India–UK trade": "India and the UK negotiated a trade agreement to reduce barriers to goods and services. Tariffs on British cars and Indian textiles were among the issues at stake.",
  "Trade and security": "The UK seeks access to Chinese markets while scrutinising risks to sensitive infrastructure. Restrictions on Huawei equipment in British 5G networks illustrate the security concerns.",
  "British support for Ukraine": "The United Kingdom has supplied Ukraine with weapons and trained Ukrainian personnel. Britain also imposed restrictions on Russian banks and energy exports following the invasion.",
  "Quirinal Treaty": "France and Italy signed the Quirinal Treaty in Rome in 2021. It established regular consultations on defence, European policy and cross-border transport.",
  "Electric vehicles and cognac": "France supported EU duties on Chinese electric vehicles over concerns about subsidies. China’s anti-dumping measures on European brandy exposed French cognac producers to higher costs.",
  "Industrial cooperation": "German and Italian manufacturers supply each other with machinery and vehicle components. Both governments also coordinate on European industrial and defence policy.",
  "Industrial competition": "German manufacturers sell cars and machinery in China while facing growing competition from Chinese firms. Demand for Chinese rare earths also makes German industry sensitive to export controls.",
  "Belt and Road Initiative": "China’s Belt and Road Initiative finances transport and infrastructure projects across many countries. Italy joined in 2019 and announced its withdrawal in 2023 while continuing bilateral trade."
}

function RelationshipCard({ relation }: { relation: Relationship }) {
  const [term, setTerm] = useState<string | null>(null)
  const { from, to, type, label } = relation
  return (
    <article style={{ background: "#101b29", border: "1px solid #415b72", borderRadius: "4px 16px 16px", padding: 16, color: "#eef3fa", fontSize: 14, lineHeight: 1.6 }}>
      <strong>{getCountry(from).name} ↔ {getCountry(to).name}</strong>
      <div>Relation · <b style={{ color: REL_STYLES[type].color }}>{type}</b></div>
      <div>Key Dimension · {label.split(" + ").map((item, i) => (
        <span key={item}>
          {i > 0 && " + "}
          <button type="button" aria-expanded={term === item}
            onClick={() => setTerm(term === item ? null : item)}
            style={{ background: "none", border: 0, padding: "4px 0", color: term === item ? "#ffce59" : "#87d4ff", textDecoration: "underline", textUnderlineOffset: 4, cursor: "pointer", font: "inherit", textAlign: "left" }}>
            {item}
          </button>
        </span>
      ))}</div>
      {term && <p role="status" style={{ margin: "10px 0 0", borderLeft: "2px solid #ffce59", paddingLeft: 12 }}>{explanations[term]}</p>}
    </article>
  )
}

const relationships: Relationship[] = [
  {
    from: "USA",
    to: "UK",
    type: "alliance",
    label: "Special Relationship + NATO + Five Eyes",
    detail:
      "Deepest bilateral intelligence/military bond; AUKUS; unconditional mutual defence",
  },
  {
    from: "USA",
    to: "CAN",
    type: "alliance",
    label: "USMCA + NATO + NORAD",
    detail:
      "Integrated defence (NORAD); largest bilateral trade relationship; shared border",
  },
  {
    from: "USA",
    to: "FRA",
    type: "alliance",
    label: "NATO + Historical ally",
    detail:
      "NATO founding members; periodic tensions (AUKUS, Iraq 2003); strong baseline",
  },
  {
    from: "USA",
    to: "DEU",
    type: "alliance",
    label: "NATO + Major trade partner",
    detail:
      "Core NATO pillar; Germany's defence spending increase driven by US pressure",
  },
  {
    from: "USA",
    to: "ITA",
    type: "alliance",
    label: "NATO",
    detail:
      "NATO ally; US military bases (Aviano, Sigonella); occasional political friction",
  },
  {
    from: "USA",
    to: "JPN",
    type: "alliance",
    label: "US-Japan Security Treaty",
    detail:
      "50,000 US troops in Japan; Article 5 guarantees; tech & defence deepening",
  },
  {
    from: "USA",
    to: "IND",
    type: "partnership",
    label: "Quad + iCET + Growing ties",
    detail:
      "Quad member; Initiative on Critical & Emerging Technology; India hedges with Russia",
  },
  {
    from: "USA",
    to: "CHN",
    type: "competitive",
    label: "Strategic competition",
    detail:
      "Technology decoupling; Taiwan flashpoint; chip export controls; South China Sea",
  },
  {
    from: "USA",
    to: "RUS",
    type: "hostile",
    label: "Sanctions + US support for Ukraine",
    detail:
      "$75B+ in Ukraine aid; SWIFT expulsion; G7 price cap on Russian oil; ICC indictment",
  },
  {
    from: "UK",
    to: "FRA",
    type: "alliance",
    label: "NATO + Lancaster House",
    detail:
      "Joint nuclear/defence cooperation; post-Brexit trade friction; AUKUS excluded France",
  },
  {
    from: "UK",
    to: "DEU",
    type: "alliance",
    label: "NATO",
    detail:
      "Post-Brexit EU tensions; NATO alignment strong; joint Ukraine support",
  },
  {
    from: "UK",
    to: "CAN",
    type: "alliance",
    label: "Commonwealth + Five Eyes",
    detail:
      "CANZUK alignment; Five Eyes intelligence; King Charles as head of state",
  },
  {
    from: "FRA",
    to: "DEU",
    type: "alliance",
    label: "Élysée Treaty + EU core",
    detail:
      "Engine of European integration; differences on Ukraine speed/depth of response",
  },
  {
    from: "DEU",
    to: "RUS",
    type: "hostile",
    label: "Nord Stream + Sanctions",
    detail:
      "Nord Stream 1&2 destroyed 2022; Germany's gas import from Russia fell 90%+ in 2023",
  },
  {
    from: "FRA",
    to: "RUS",
    type: "hostile",
    label: "Sanctions + Ukraine support",
    detail:
      "€3B+ in military aid to Ukraine; Macron initially sought dialogue, now hardened",
  },
  {
    from: "ITA",
    to: "RUS",
    type: "hostile",
    label: "EU sanctions on Russia vs. earlier gas trade",
    detail:
      "Italy previously bought natural gas from Russia. It implements European Union (EU) sanctions against Russia and supports Ukraine as a member of the North Atlantic Treaty Organization (NATO).",
  },
  {
    from: "JPN",
    to: "CHN",
    type: "competitive",
    label: "Senkaku/Diaoyu dispute",
    detail:
      "Contested islands; China Coast Guard incursions; Japan's security legislation response",
  },
  {
    from: "JPN",
    to: "RUS",
    type: "hostile",
    label: "Sanctions + Kuril dispute",
    detail:
      "Japan joined G7 sanctions; Northern Territories/Kuril Islands dispute remains unresolved",
  },
  {
    from: "RUS",
    to: "CHN",
    type: "partnership",
    label: "No-Limits Partnership",
    detail:
      "Feb 2022 joint statement; China buys Russian oil/gas at discount; no weapons (for now)",
  },
  {
    from: "RUS",
    to: "IND",
    type: "cooperation",
    label: "Arms + Discounted oil",
    detail:
      "60%+ of India's military hardware is Russian-origin; India buys 40Mt+ Russian oil/yr",
  },
  {
    from: "CHN",
    to: "IND",
    type: "competitive",
    label: "LAC border clashes",
    detail:
      "2020 Galwan clash killed 20 Indian soldiers; still no full border resolution; tech decoupling",
  },
  {
    from: "IND",
    to: "JPN",
    type: "partnership",
    label: "Quad + Free & Open Indo-Pacific",
    detail:
      "Joint Quad member; defence agreements; counterweight to Chinese influence",
  },
  {
    from: "IND",
    to: "FRA",
    type: "cooperation",
    label: "Strategic partner + Rafale",
    detail:
      "36 Rafale jets; ONSP (one-stop defence partner); growing trade; non-NATO pillar",
  },
  { from: "CAN", to: "FRA", type: "alliance", label: "Defence cooperation", detail: explanations["Defence cooperation"] },
  { from: "CAN", to: "CHN", type: "partnership", label: "EV and canola tariffs", detail: explanations["EV and canola tariffs"] },
  { from: "CAN", to: "RUS", type: "hostile", label: "Canadian support for Ukraine", detail: explanations["Canadian support for Ukraine"] },
  { from: "UK", to: "IND", type: "partnership", label: "India–UK trade", detail: explanations["India–UK trade"] },
  { from: "UK", to: "CHN", type: "partnership", label: "Trade and security", detail: explanations["Trade and security"] },
  { from: "UK", to: "RUS", type: "hostile", label: "British support for Ukraine", detail: explanations["British support for Ukraine"] },
  { from: "FRA", to: "ITA", type: "partnership", label: "Quirinal Treaty", detail: explanations["Quirinal Treaty"] },
  { from: "FRA", to: "CHN", type: "partnership", label: "Electric vehicles and cognac", detail: explanations["Electric vehicles and cognac"] },
  { from: "DEU", to: "ITA", type: "partnership", label: "Industrial cooperation", detail: explanations["Industrial cooperation"] },
  { from: "DEU", to: "CHN", type: "partnership", label: "Industrial competition", detail: explanations["Industrial competition"] },
  { from: "ITA", to: "CHN", type: "partnership", label: "Belt and Road Initiative", detail: explanations["Belt and Road Initiative"] },
]

const REL_STYLES: Record<string, {
  color: string
  dash?: string
  width: number
  label: string
}> = {
  alliance: { color: "#4488ff", width: 3, label: "Alliance (NATO/Treaty)" },
  partnership: { color: "#22c55e", width: 2.5, label: "Strategic Partnership" },
  cooperation: { color: "#dfa92a", width: 2, label: "Cooperation" },
  competitive: {
    color: "#f97316",
    dash: "6 4",
    width: 2,
    label: "Competitive/Tense",
  },
  hostile: {
    color: "#ef4444",
    dash: "6 3",
    width: 2.5,
    label: "Hostile/Adversarial",
  },
}

function getCountry(id: string) {
  return countries.find((c) => c.id === id)!
}

const RELATIONSHIP_PRIORITY: Record<Relationship["type"], number> = {
  alliance: 5,
  partnership: 4,
  cooperation: 3,
  competitive: 1,
  hostile: 0,
}

function compareRelationships(a: Relationship, b: Relationship) {
  return RELATIONSHIP_PRIORITY[b.type] - RELATIONSHIP_PRIORITY[a.type]
}

function buildAllianceSummary(
  relations: Relationship[],
  selectedCountryName?: string | null,
) {
  if (!relations.length) {
    return selectedCountryName
      ? `${selectedCountryName} has no formal alliance in this network, but its security posture is shaped by broader regional competition and strategic hedging.`
      : "NATO and the US-led security architecture remain the central pillars of alliance politics, while the Indo-Pacific has added new forms of defence cooperation and strategic balancing."
  }

  const firstPairs = relations.slice(0, 3).map((r) => {
    const match = r.from === selectedCountryName ? r.to : r.from
    return match
  })

  const labelSet = new Set(
    relations.map((r) => r.label.split("+")[0].trim()),
  )
  const topLabel = [...labelSet][0] ?? relations[0].label

  const countryLabel = selectedCountryName
    ? `${selectedCountryName} is tied most closely to ${firstPairs.join(", ")}, where formal alliances provide the core framework for security cooperation.`
    : "The alliance system is centered on NATO, the US-UK special relationship, and the US-Japan security bond."

  return [
    `${countryLabel}`,
    `${topLabel} reflects a long-established security architecture that has been strengthened by recent developments, including Russia's invasion of Ukraine, rising tensions over Taiwan, and the expansion of regional defence cooperation in the Indo-Pacific.`,
    "These alliances remain central to modern geopolitics because they shape intelligence sharing, arms procurement, military basing, and strategic signaling across multiple theatres.",
  ].join(" ")
}

function midpoint(
  a: Country,
  b: Country,
  bend: number = 0,
): [number, number, number, number] {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.sqrt(dx * dx + dy * dy)
  const ox = -dy / len
  const oy = dx / len
  return [mx + ox * bend, my + oy * bend, mx, my]
}

export default function RelationshipSection() {
  const [hovered, setHovered] = useState<Relationship | null>(null)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)

  const [pinned, setPinned] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  function select(id: string | null, all = false) {
    setHovered(null)
    setHoveredCountry(null)
    setPinned(null)
    setSelectedCountry(id)
    setShowAll(all)
  }
  function choose(id: string) {
    if (selectedCountry === id || pinned === id) select(id, true)
    else if (!selectedCountry || pinned) select(id)
    else {
      setShowAll(false)
      setPinned(id)
    }
  }

  const filteredRelationships = selectedCountry
    ? relationships
        .filter((r) => r.from === selectedCountry || r.to === selectedCountry)
        .sort(compareRelationships)
    : [...relationships].sort(compareRelationships)

  const selectedCountryName = selectedCountry
    ? getCountry(selectedCountry).name
    : null

  const selectedTopRelationship = !pinned && selectedCountry
    ? filteredRelationships[0] ?? null
    : null

  const topPartner = selectedTopRelationship?.from === selectedCountry
    ? selectedTopRelationship?.to
    : selectedTopRelationship?.from
  const partnerId = pinned ?? hoveredCountry
  const partner = partnerId && selectedCountry && partnerId !== selectedCountry
    ? getCountry(partnerId) : null
  const pair = partner && filteredRelationships.find(
    r => r.from === partner.id || r.to === partner.id,
  )

  const allianceRelationships = selectedCountry
    ? relationships.filter(
        (r) => r.type === "alliance" && (r.from === selectedCountry || r.to === selectedCountry),
      )
    : relationships.filter((r) => r.type === "alliance")

  const allianceSummary = buildAllianceSummary(
    allianceRelationships,
    selectedCountryName,
  )

  return (
    <section
      id="relationships"
      style={{ background: "#0c1118", padding: "80px 0" }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            marginBottom: 8,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 11,
            color: "#dfa92a",
            letterSpacing: 2,
          }}
        >
          SECTION 04
        </div>
        <h2
          style={{
            fontFamily: "Fraunces, serif",
            fontSize: 42,
            fontWeight: 700,
            color: "#dde4ee",
            lineHeight: 1.15,
            marginBottom: 12,
          }}
        >
          How do major countries
          <br />
          <span style={{ color: "#dfa92a" }}>build relationships?</span>
        </h2>
        <p
          style={{
            fontSize: 15,
            color: "#7a8899",
            maxWidth: 640,
            lineHeight: 1.7,
            marginBottom: 12,
          }}
        >
          Geopolitical relationships between the G7 nations, Russia, China, and
          India, covering alliances, strategic partnerships, trade dependencies,
          and active rivalries. Hover a country or edge to explore.
        </p>

        <div
          style={{
            marginBottom: 22,
            color: "#e85d5d",
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.5,
            letterSpacing: 0.2,
            fontFamily: "Inter, sans-serif",
          }}
        >
          Double-click or double-tap a country to see all its links. Select two countries to compare them, then choose an underlined term for context. Gold rings mark the top relationship (#1).
        </div>

        {/* Network diagram */}
        <div
          style={{
            background: "#0a0e16",
            border: "1px solid #1a2435",
            borderRadius: 12,
            containerType: "inline-size",
            position: "relative",
          }}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }}
          >
            <defs>
              <radialGradient id="bgGrad" cx="50%" cy="50%">
                <stop offset="0%" stopColor="#0f1520" />
                <stop offset="100%" stopColor="#070b10" />
              </radialGradient>
              {countries.map((c) => (
                <radialGradient
                  key={`grd-${c.id}`}
                  id={`grd-${c.id}`}
                  cx="50%"
                  cy="50%"
                >
                  <stop offset="0%" stopColor={c.color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={c.color} stopOpacity={0} />
                </radialGradient>
              ))}
            </defs>

            <rect onClick={() => { select(null) }} width={W} height={H} fill="url(#bgGrad)" />

            {/* Faint world map baseline to align nodes with real geography */}
            <g opacity={0.18} fill="#233548" stroke="#3a506c" strokeWidth={1}>
              <path d="M 70 190 Q 98 138 150 120 L 210 80 Q 238 68 252 98 L 256 150 L 226 210 L 192 234 L 150 260 L 112 252 L 90 218 Z" />
              <path d="M 292 112 L 324 92 L 352 96 L 372 88 L 394 96 L 423 111 L 447 122 L 437 160 L 392 176 L 354 170 L 316 152 Z" />
              <path d="M 348 186 L 390 188 L 432 212 L 448 258 L 432 332 L 392 360 L 360 330 L 346 276 L 338 228 Z" />
              <path d="M 456 114 L 505 90 L 560 78 L 620 104 L 670 126 L 718 104 L 794 118 L 810 154 L 776 206 L 718 224 L 668 246 L 620 206 L 584 181 L 536 206 L 500 210 L 472 166 Z" />
              <path d="M 568 332 L 620 326 L 648 352 L 634 400 L 592 394 L 570 360 Z" />
            </g>

            {/* Subtle country glow */}
            {countries.map((c) => (
              <circle
                key={`glow-${c.id}`}
                cx={c.x}
                cy={c.y}
                r={hoveredCountry === c.id ? 60 : 30}
                fill={`url(#grd-${c.id})`}
                style={{ transition: "r 0.3s" }}
              />
            ))}

            {/* Relationship edges */}
            {[...relationships].sort((a, b) => Number(a === selectedTopRelationship) - Number(b === selectedTopRelationship)).map((rel) => {
              const a = getCountry(rel.from)
              const b = getCountry(rel.to)
              const style = REL_STYLES[rel.type]
              const isSelectedRelation =
                !selectedCountry ||
                rel.from === selectedCountry ||
                rel.to === selectedCountry
              const isActive = pinned ? rel === pair :
                isSelectedRelation &&
                (!hoveredCountry ||
                  rel.from === hoveredCountry ||
                  rel.to === hoveredCountry)
              const [cx, cy] = midpoint(a, b, 18)
              const d = `M ${a.x},${a.y} Q ${cx},${cy} ${b.x},${b.y}`
              return (
                <g key={`${rel.from}-${rel.to}`}>
                  {rel === selectedTopRelationship && (
                    <path d={d} fill="none" stroke="#ffce59" strokeWidth={8} strokeOpacity={0.75} pointerEvents="none" />
                  )}
                <path
                  d={d}
                  fill="none"
                  stroke={style.color}
                  strokeWidth={rel === pair ? 4 : style.width}
                  strokeDasharray={style.dash}
                  strokeOpacity={rel === selectedTopRelationship || rel === pair ? 1 : isActive ? (hovered === rel ? 1 : 0.5) : 0.08}
                  strokeLinecap="round"
                  style={{
                    cursor: "pointer",
                    transition: "stroke-opacity 0.2s",
                  }}
                  onMouseEnter={() => setHovered(rel)}
                  onMouseLeave={() => setHovered(null)}
                />
                </g>
              )
            })}

            {/* Country nodes */}
            {countries.map((c) => {
              const isSelected = selectedCountry === c.id
              const isActive = pinned ? isSelected || pinned === c.id :
                !selectedCountry ||
                isSelected ||
                relationships.some(
                  (r) =>
                    (r.from === c.id || r.to === c.id) &&
                    (r.from === selectedCountry || r.to === selectedCountry),
                )
              return (
                <g
                  key={c.id}
                  style={{ cursor: "pointer", touchAction: "manipulation", userSelect: "none" }}
                  role="button"
                  tabIndex={0}
                  aria-label={c.name}
                  aria-pressed={isSelected || pinned === c.id}
                  aria-describedby={!pinned && pair && partner?.id === c.id ? "relation-tip" : undefined}
                  onMouseEnter={() => { setHovered(null); setHoveredCountry(c.id) }}
                  onMouseLeave={() => setHoveredCountry(null)}
                  onFocus={() => setHoveredCountry(c.id)}
                  onBlur={() => setHoveredCountry(null)}
                  onKeyDown={event => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      choose(c.id)
                    }
                    if (event.key === "Escape") {
                      select(null)
                      setHoveredCountry(null)
                    }
                  }}
                  onClick={() => choose(c.id)}
                  onDoubleClick={() => select(c.id, true)}
                >
                  {selectedTopRelationship && (isSelected || c.id === topPartner) && (
                    <circle data-top-country={c.id} cx={c.x} cy={c.y} r={28} fill="#ffce591a" stroke="#ffce59" strokeWidth={3} />
                  )}
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={24}
                    fill={isSelected ? `${c.color}20` : "#111922"}
                    stroke={pinned && isActive ? "#87d4ff" : c.color}
                    strokeWidth={pinned && isActive ? 4 : isSelected || hoveredCountry === c.id ? 3 : 1.5}
                    strokeOpacity={isActive ? 1 : 0.25}
                    style={{ transition: "all 0.2s" }}
                  />
                  <text
                    x={c.x}
                    y={c.y + 1.5}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{ fontSize: 17, userSelect: "none" }}
                  >
                    {c.flag}
                  </text>
                  <text
                    x={c.x}
                    y={c.y + (c.y < H / 2 ? -46 : 40)}
                    textAnchor="middle"
                    style={{
                      fontSize: 10,
                      fill: isActive ? c.color : "#2a3a4a",
                      fontFamily: "JetBrains Mono, monospace",
                      fontWeight: "bold",
                      letterSpacing: 1,
                      transition: "fill 0.2s",
                    }}
                  >
                    {c.id}
                  </text>
                  <text
                    x={c.x}
                    y={c.y + (c.y < H / 2 ? -33 : 53)}
                    textAnchor="middle"
                    style={{
                      fontSize: 8.5,
                      fill: isActive ? "#7a8899" : "#1a2435",
                      fontFamily: "Inter, sans-serif",
                      transition: "fill 0.2s",
                    }}
                  >
                    {c.bloc}
                  </text>
                  {c.id === topPartner && (
                    <g transform={`translate(${c.x + 24},${c.y + (c.y < H / 2 ? 19 : -19)})`}>
                      <rect x={-16} y={-10} width={32} height={20} rx={7} fill="#ffce59" stroke="#0a0e16" strokeWidth={2}/>
                      <text textAnchor="middle" y={4.5} fill="#0a0e16" fontSize={13} fontWeight={800}>#1</text>
                    </g>
                  )}
                </g>
              )
            })}
          </svg>

          {/* Tooltip overlay */}
          {!pinned && pair && partner && (
            <div id="relation-tip" role="tooltip" style={{
              position: "absolute", pointerEvents: "none", zIndex: 2,
              left: `clamp(8px, calc(${partner.x / W * 100}% - 128px), 100% - 264px)`,
              [partner.y < H / 2 ? "top" : "bottom"]:
                `calc(${Math.min(partner.y, H - partner.y) / H * 100}% + min(5vw, 42px))`,
              width: "min(256px, calc(100% - 16px))", boxSizing: "border-box",
              padding: "9px 12px", background: "#101b29", color: "#eef3fa",
              border: "1px solid #60758c", borderRadius: 10, boxShadow: "0 6px 18px #0009",
              fontSize: 12, lineHeight: 1.4,
            }}>
              <span aria-hidden="true" style={{
                position: "absolute", left: `calc(${partner.x / W * 100}cqw - clamp(8px, ${partner.x / W * 100}cqw - 128px, 100cqw - 264px) - 6px)`,
                [partner.y < H / 2 ? "top" : "bottom"]: -6,
                width: 10, height: 10, background: "#101b29", border: "solid #60758c",
                borderWidth: "1px 0 0 1px", transform: partner.y < H / 2 ? "rotate(45deg)" : "rotate(225deg)",
              }}/>
              <strong>{pair.from} ↔ {pair.to}</strong>
              <div>Relation · <b style={{ color: REL_STYLES[pair.type].color }}>{pair.type}</b></div>
              <div><span style={{ color: "#aec0d5" }}>Key Dimension · </span>{pair.label}</div>
            </div>
          )}
          {!pinned && hovered && !pair && !hoveredCountry && (
            <div
              style={{
                position: "absolute",
                bottom: 16,
                left: "50%",
                transform: "translateX(-50%)",
                background: "#111922",
                border: `1px solid ${REL_STYLES[hovered.type].color}60`,
                borderRadius: 8,
                padding: "14px 20px",
                maxWidth: 480,
                width: "90%",
                boxShadow: "0 8px 32px rgba(0,0,0,0.7)",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: 13,
                    fontWeight: "bold",
                    color: REL_STYLES[hovered.type].color,
                  }}
                >
                  {hovered.from} ↔ {hovered.to}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    background: `${REL_STYLES[hovered.type].color}20`,
                    color: REL_STYLES[hovered.type].color,
                    padding: "2px 8px",
                    borderRadius: 4,
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  {hovered.type.toUpperCase()}
                </span>
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#dde4ee",
                  marginBottom: 6,
                }}
              >
                {hovered.label}
              </div>
              <div style={{ fontSize: 13, color: "#7a8899", lineHeight: 1.6 }}>
                {hovered.detail}
              </div>
            </div>
          )}
        </div>

        {selectedCountry && (
          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 10, color: "#dde4ee" }}>
              <strong>{selectedCountryName}{pinned ? " ↔ " + getCountry(pinned).name : showAll ? " · All relationships (" + filteredRelationships.length + ")" : " · Choose a second country"}</strong>
              {!showAll && <button type="button" onClick={() => select(selectedCountry, true)} style={{ color: "#87d4ff", background: "transparent", border: 0, cursor: "pointer" }}>Show all links</button>}
              <button type="button" onClick={() => select(null)} style={{ color: "#ffce59", background: "transparent", border: "1px solid #685632", padding: "6px 12px", borderRadius: 8, cursor: "pointer" }}>Reset selection</button>
            </div>
            {pinned && !pair && <p role="status" style={{ color: "#c5d6e8" }}>No relationship is listed for this pair in the available data.</p>}
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
              {(showAll ? filteredRelationships : pinned && pair ? [pair] : []).map(r => (
                <RelationshipCard key={r.from + r.to} relation={r} />
              ))}
            </div>
          </div>
        )}

        {/* Legend */}
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 20 }}
        >
          {Object.entries(REL_STYLES).map(([key, s]) => (
            <div
              key={key}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <svg width={36} height={10} style={{ overflow: "visible" }}>
                <line
                  x1={0}
                  y1={5}
                  x2={36}
                  y2={5}
                  stroke={s.color}
                  strokeWidth={2.5}
                  strokeDasharray={s.dash}
                  strokeLinecap="round"
                />
              </svg>
              <span style={{ fontSize: 12, color: "#7a8899" }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Country bloc legend */}
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 16 }}
        >
          {[
            { color: "#4488ff", label: "G7 Member" },
            { color: "#ef4444", label: "Russia" },
            { color: "#f97316", label: "China" },
            { color: "#22c55e", label: "India" },
          ].map((b) => (
            <div
              key={b.label}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  border: `2px solid ${b.color}`,
                  background: "#111922",
                }}
              />
              <span style={{ fontSize: 12, color: "#7a8899" }}>{b.label}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <button
            type="button"
            aria-expanded={summaryOpen}
            aria-controls="alliance-summary"
            onClick={() => setSummaryOpen(open => !open)}
            style={{ background: "#dfa92a", color: "#070b10", fontSize: 14, fontWeight: 600, padding: "12px 18px", borderRadius: 8, border: 0, cursor: "pointer" }}
          >
            {summaryOpen ? "Hide alliance summary" : "View alliance summary"}
          </button>
          <div
            id="alliance-summary"
            hidden={!summaryOpen}
            style={{
              marginTop: 20,
              marginBottom: 20,
              padding: "16px 18px",
              border: "1px solid #1a2435",
              borderRadius: 12,
              background: "rgba(68, 136, 255, 0.08)",
            }}
          >
            <div
              style={{
                marginBottom: 8,
                color: "#dfa92a",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              Alliance summary{selectedCountryName ? " · " + selectedCountryName : ""}
            </div>
            <div
              style={{
                color: "#dfe8f3",
                fontSize: 14,
                lineHeight: 1.75,
              }}
            >
              {allianceSummary}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
