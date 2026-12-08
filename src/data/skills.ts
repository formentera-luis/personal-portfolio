// Example entries only. Add, remove or rename anything. No fake skill levels.
// icon = the slug from https://simpleicons.org (if a slug does not exist, the icon is simply hidden).
const s = (name: string, icon: string) => ({ name, icon });
export const skills = [
  { category: "Programming Languages", items: [s("JavaScript", "javascript"), s("Python", "python"), s("Java", "openjdk"), s("C++", "cplusplus"), s("PHP", "php")] },
  { category: "Frontend Development", items: [s("HTML", "html5"), s("CSS", "css3"), s("React.js", "react"), s("Next.js", "nextdotjs"), s("Tailwind CSS", "tailwindcss")] },
  { category: "Backend Development", items: [s("Node.js", "nodedotjs"), s("Express.js", "express"), s("MySQL", "mysql"), s("Firebase", "firebase")] },
  { category: "Development Tools", items: [s("Visual Studio Code", "visualstudiocode"), s("Git", "git"), s("GitHub", "github"), s("Figma", "figma"), s("Postman", "postman")] },
];
