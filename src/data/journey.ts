// Company visits (educational tour, not employment). Edit the placeholders with your own experience.
export type Visit = { id: string; company: string; cover: string; intro: string; date: string; activities: string[]; topics: string[]; learned: string; journalId: string };
export const journey: Visit[] = [
  {
    id: "jairosoft", company: "Jairosoft", cover: "/images/gallery/jairosoft/jairosoft-1.jpg",
    intro: "Add a short introduction about Jairosoft.", date: "Add visit date",
    activities: ["Add what you did during the visit."], topics: ["Add topics"],
    learned: "Add what you observed and learned.", journalId: "jairosoft",
  },
  {
    id: "pldt", company: "PLDT Smart", cover: "/images/gallery/pldt/pldt-4.jpg",
    intro: "Add a short introduction about PLDT Smart.", date: "Add visit date",
    activities: ["Add what you did during the visit."], topics: ["Add topics"],
    learned: "Add what you observed and learned.", journalId: "pldt",
  },
];
