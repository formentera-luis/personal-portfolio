// The map. x/y is where each zone sits on the road (desktop). Change colors freely.
// side: "v" = on the vertical road, "h" = on the horizontal road, "c" = start point.
export type Zone = { id: string; label: string; x: number; y: number; color: string; side: "v" | "h" | "c" };
export const zones: Zone[] = [
  { id: "home", label: "HOME", x: 0, y: 0, color: "#8B5CF6", side: "c" },
  { id: "about", label: "ABOUT ME", x: 0, y: -1300, color: "#8B5CF6", side: "v" },
  { id: "tech", label: "TECH STACKS", x: 0, y: -2600, color: "#F59E0B", side: "v" },
  { id: "certificates", label: "CERTIFICATES", x: -1400, y: 0, color: "#3B82F6", side: "h" },
  { id: "journey", label: "MY JOURNEY", x: 1400, y: 0, color: "#22D3EE", side: "h" },
  { id: "journals", label: "JOURNALS", x: 2800, y: 0, color: "#A78BFA", side: "h" },
  { id: "gallery", label: "GALLERY", x: 0, y: 1300, color: "#22C55E", side: "v" },
  { id: "contact", label: "CONTACT", x: 0, y: 2600, color: "#22D3EE", side: "v" },
];
