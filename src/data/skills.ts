export type SkillIcon = "laravel" | "php" | "javascript" | "typescript" | "mysql";

export interface Skill {
  name: string;
  icon: SkillIcon;
  group: "Backend" | "Frontend" | "Data";
  note: string;
}

export const skills: Skill[] = [
  {
    name: "Laravel",
    icon: "laravel",
    group: "Backend",
    note: "Application architecture, APIs and server-rendered web applications.",
  },
  {
    name: "PHP",
    icon: "php",
    group: "Backend",
    note: "Server-side development with readable, maintainable domain logic.",
  },
  {
    name: "JavaScript",
    icon: "javascript",
    group: "Frontend",
    note: "Interactive interfaces and modern browser-based tooling.",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    group: "Frontend",
    note: "Typed, component-driven front-end development.",
  },
  {
    name: "MySQL",
    icon: "mysql",
    group: "Data",
    note: "Relational data modelling, queries and application persistence.",
  },
];

export const coreStack = skills.map((skill) => skill.name);
