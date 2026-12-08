// To add a photo: put it in public/images/gallery/<folder>/ and add a line below.
// cats can include: jairosoft, pldt, tour, group, other
export const categories = [
  { id: "all", label: "All Photos" }, { id: "jairosoft", label: "Jairosoft" }, { id: "pldt", label: "PLDT Smart" },
  { id: "tour", label: "Educational Tour" }, { id: "group", label: "Group Photos" }, { id: "other", label: "Other Memories" },
];
export type Photo = { src: string; caption: string; cats: string[] };
const g = "/images/gallery/";
export const gallery: Photo[] = [
  { src: g + "jairosoft/jairosoft-1.jpg", caption: "Group photo outside Jairosoft", cats: ["jairosoft", "group"] },
  { src: g + "jairosoft/jairosoft-2.jpg", caption: "Group photo outside Jairosoft", cats: ["jairosoft", "group"] },
  { src: g + "jairosoft/jairosoft-3.jpg", caption: "Stairway selfie at Jairosoft", cats: ["jairosoft"] },
  { src: g + "jairosoft/jairosoft-4.jpg", caption: "Jairosoft, Inc. neon sign", cats: ["jairosoft"] },
  { src: g + "jairosoft/jairosoft-5.jpg", caption: "Presentation session at Jairosoft", cats: ["jairosoft"] },
  { src: g + "pldt/pldt-1.jpg", caption: "Group photo outside the PLDT Smart building", cats: ["pldt", "group"] },
  { src: g + "pldt/pldt-2.jpg", caption: "Group photo at the Vitro Davao ePLDT lobby", cats: ["pldt", "group"] },
  { src: g + "pldt/pldt-3.jpg", caption: "Group inside the PLDT seminar room", cats: ["pldt", "group"] },
  { src: g + "pldt/pldt-4.jpg", caption: "PLDT Innolab logo wall", cats: ["pldt"] },
  { src: g + "memories/bus.jpg", caption: "On the tour bus", cats: ["tour", "other"] },
  { src: g + "memories/buffet-1.jpg", caption: "Group lunch at Buffet 101", cats: ["tour", "other"] },
  { src: g + "memories/buffet-2.jpg", caption: "Group lunch at Buffet 101", cats: ["tour", "group", "other"] },
  { src: g + "memories/buffet-3.jpg", caption: "Group lunch at Buffet 101", cats: ["tour", "group", "other"] },
  { src: g + "memories/buffet-sign.jpg", caption: "Buffet 101 sign", cats: ["tour", "other"] },
];
