// To add a journal: copy one entry, give it a new id, and fill it in. Unlimited entries work automatically.
// Images: put them in public/images/journals/<company>/ and use the path, e.g. "/images/journals/pldt/photo.jpg".
export type Journal = {
  id: string; title: string; company: string; date: string; coverImage: string;
  reflection: string; observations: string[]; lessonsLearned: string[]; additionalImages: string[]; tags: string[];
};
export const journals: Journal[] = [
  {
    id: "jairosoft", title: "Jairosoft Visit Journal", company: "Jairosoft", date: "Add visit date",
    coverImage: "/images/gallery/jairosoft/jairosoft-1.jpg",
    reflection: "Write your own reflection here.", observations: ["Add an observation."],
    lessonsLearned: ["Add a lesson you learned."], additionalImages: [], tags: ["Educational Tour"],
  },
  {
    id: "pldt", title: "PLDT Smart Visit Journal", company: "PLDT Smart", date: "Add visit date",
    coverImage: "/images/gallery/pldt/pldt-4.jpg",
    reflection: "Write your own reflection here.", observations: ["Add an observation."],
    lessonsLearned: ["Add a lesson you learned."], additionalImages: [], tags: ["Educational Tour"],
  },
];
