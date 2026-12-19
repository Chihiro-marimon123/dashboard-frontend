import type { pages } from "./pages";

export type Question = { question: string; options: readonly string[]; correct: string };
type Topic = Exclude<typeof pages[number]["slug"], "about" | "quiz">;

function q(question: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3): Question {
  return { question, options, correct: options[answer] };
}

const topics = ["Conflicts", "Trade Impact", "Stability", "Relationships"] as const;
export const reviews: Record<Topic, Question[]> = {
  topics: [
    q("Which section compares wars by battle deaths and economic loss?", [...topics], 0),
    q("Where would you investigate changes in international trade during a war?", [...topics], 1),
    q("Which section maps political conditions alongside GDP growth?", [...topics], 2),
    q("Where can you trace connections between G7 members and India?", [...topics], 3),
    q("Which two sections would help you compare the cost of a war with changes in exports?", ["Stability and Relationships", "Conflicts and Trade Impact", "Relationships and Conflicts", "Trade Impact and Stability"], 1),
  ],
  conflicts: [
    q("What does the deaths ranking count?", ["People displaced", "Battle-related deaths", "People injured", "People who lost jobs"], 1),
    q("Which conflict tops the battle deaths ranking shown here?", ["Tigray War", "Yemen Civil War", "Syrian Civil War", "Russia-Ukraine War"], 2),
    q("Which country is listed for the Tigray War?", ["Ethiopia", "Libya", "Sudan", "Syria"], 0),
    q("What baseline does the economic loss ranking use?", ["World GDP", "Current exports", "Military spending", "Pre-conflict GDP"], 3),
    q("Which war ranks first when the measure changes to economic loss?", ["Syrian Civil War", "Russia-Ukraine War", "Tigray War", "Yemen Civil War"], 1),
  ],
  trade: [
    q("How is total merchandise trade calculated?", ["Exports minus imports", "Imports only", "Exports plus imports", "Exports divided by GDP"], 2),
    q("Which two Ukrainian crops are compared on the partner map?", ["Wheat and maize", "Rice and barley", "Wheat and rice", "Maize and soybeans"], 0),
    q("Which years does the green line connect on the Ukraine price charts?", ["2020 and 2021", "2022 and 2023", "2021 and 2023", "2021 and 2022"], 3),
    q("Which benchmark rose by about 150% between those years?", ["Crude oil", "European natural gas", "Urea", "US soft red winter wheat"], 1),
    q("Why did disruptions to natural gas supplies affect urea prices?", ["Urea is shipped only by pipeline", "Gas replaced fertilizer on farms", "Gas is a key input in fertilizer production", "Gas prices set wheat tariffs"], 2),
  ],
  stability: [
    q("Which indicator does Map A display?", ["Political stability", "Population growth", "GDP growth", "Trade balance"], 0),
    q("What does Map B measure?", ["GDP per person", "Annual GDP growth", "Total exports", "Government spending"], 1),
    q("Which map combines both indicators?", ["Map A", "Map B", "Neither map", "Map C"], 3),
    q("Which category combines low stability with strong growth?", ["Crisis zone", "Stable & stagnant", "Volatile & growing", "Stable & thriving"], 2),
    q("Where does a country with strong stability but low growth fall?", ["Stable & stagnant", "Volatile & growing", "Crisis zone", "Stable & thriving"], 0),
  ],
  relationships: [
    q("Which three countries appear alongside the G7 in the network?", ["India, Brazil and Russia", "Russia, China and India", "China, Australia and India", "Russia, China and Brazil"], 1),
    q("Which of these countries carries the G7 label?", ["India", "China", "Russia", "Japan"], 3),
    q("Which pair does the network link through a bilateral security treaty in East Asia?", ["United States and Japan", "Canada and Japan", "United States and India", "United Kingdom and Japan"], 0),
    q("Which US relationship is labeled strategic competition?", ["Canada", "India", "China", "France"], 2),
    q("Which partner is linked to the United States through both NORAD and USMCA?", ["Germany", "Canada", "Japan", "Italy"], 1),
  ],
  "country-relationships": [
    q("Which treaty anchors the partnership with France in Italy’s profile?", ["Kensington Treaty", "Quirinal Treaty", "Treaty of Rome", "Maastricht Treaty"], 1),
    q("Which country does India’s profile link to the Indus Waters Treaty dispute?", ["China", "Russia", "Australia", "Pakistan"], 3),
    q("Which country is classified under War in Russia’s profile?", ["Ukraine", "Germany", "Japan", "India"], 0),
    q("Which partner does China’s profile associate with clashes at Scarborough Shoal?", ["Japan", "South Korea", "Philippines", "India"], 2),
    q("Which partner does Germany’s profile link to the FCAS fighter project?", ["Poland", "France", "China", "Italy"], 1),
  ],
};
