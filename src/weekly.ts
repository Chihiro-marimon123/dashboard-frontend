import january from "./january.json";

const weeks = [
  ["Russia and Ukraine", "ukraine", "Ukraine in blue · Russia in coral"],
  ["Israel and Palestine", "gaza", "Israel in blue · Gaza and the West Bank in coral"],
  ["Syria", "syria", "Syria in blue · Daraa, Damascus and Aleppo"],
  ["Venezuela", "venezuela", "Venezuela in blue · Northern South America"],
] as const;

const start = Date.parse("2027-01-04T00:00:00+09:00");
const week = 7 * 24 * 60 * 60 * 1000;
export function weekAt(now: number) {
  const index = Math.floor((now - start) / week);
  return index >= 0 && index < weeks.length ? index : -1;
}

export const editions = weeks.map(([title, map, caption], i) => ({
  title,
  questions: january.slice(i * 10, (i + 1) * 10).map((q, j) => ({
    ...q, map, caption, photo: map, lesson: "jan-" + (i * 10 + j),
  })),
}));
export const januaryLessons = Object.fromEntries(editions.flatMap(e => e.questions.map(q => [q.lesson, q])));
