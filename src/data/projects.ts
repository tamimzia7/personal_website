export type DoorPattern = "panelled" | "slatted" | "fluted" | "inlay";
export type ArtworkVariant = "grid" | "arch" | "plinth" | "fabric";

export interface ProjectDoor {
  pattern: DoorPattern;
  base: string;
  light: string;
  accent: string;
  glow: string;
}

export interface Project {
  slug: string;
  number: string;
  name: string;
  category: string;
  artwork: ArtworkVariant;
  door: ProjectDoor;
  /**
   * Only add a cover when a real project screenshot is available.
   * Example: "/projects/visicore/cover.webp".
   */
  coverImage: string | null;
  /**
   * Verified case-study content can be added here later. Nothing in this
   * file should claim a feature, metric or result that has not been supplied.
   */
  caseStudy: {
    summary: string;
    overview: string;
    status: string;
    links: { live: string | null; source: string | null };
  };
}

export const projects: Project[] = [
  {
    slug: "visicore",
    number: "01",
    name: "VisiCore",
    category: "CRM & Visitor Management",
    artwork: "grid",
    door: {
      pattern: "panelled",
      base: "#33241a",
      light: "#513925",
      accent: "#c1935f",
      glow: "#ffb877",
    },
    coverImage: null,
    caseStudy: {
      summary: "A CRM and visitor management project.",
      overview:
        "This page is reserved for the complete VisiCore study — the brief, the build and the finished product. Verified screenshots and production details will be published here rather than approximated.",
      status: "Case study in preparation",
      links: { live: null, source: null },
    },
  },
  {
    slug: "astha",
    number: "02",
    name: "ASTHA",
    category: "Service Marketplace",
    artwork: "arch",
    door: {
      pattern: "slatted",
      base: "#4a3120",
      light: "#6b482c",
      accent: "#c9a46b",
      glow: "#ffc98f",
    },
    coverImage: null,
    caseStudy: {
      summary: "A service marketplace project.",
      overview:
        "The ASTHA monograph is being prepared. It will document the marketplace as it was actually built, supported by real product imagery and approved project details once they are available.",
      status: "Case study in preparation",
      links: { live: null, source: null },
    },
  },
  {
    slug: "boutique",
    number: "03",
    name: "Boutique",
    category: "E-Commerce",
    artwork: "plinth",
    door: {
      pattern: "fluted",
      base: "#29211b",
      light: "#3f332a",
      accent: "#b98a58",
      glow: "#ffb37a",
    },
    coverImage: null,
    caseStudy: {
      summary: "An e-commerce project.",
      overview:
        "This case study is currently being assembled. Real product screenshots and verified build notes will replace this visual study — no features, figures or outcomes have been invented for this page.",
      status: "Case study in preparation",
      links: { live: null, source: null },
    },
  },
  {
    slug: "aura-collection",
    number: "04",
    name: "Aura Collection",
    category: "Fashion E-Commerce",
    artwork: "fabric",
    door: {
      pattern: "inlay",
      base: "#3d2a1d",
      light: "#5c412b",
      accent: "#d3b488",
      glow: "#ffe0b0",
    },
    coverImage: null,
    caseStudy: {
      summary: "A fashion e-commerce project.",
      overview:
        "Aura Collection will be documented here with its real interface, catalogue and storefront decisions. Until approved imagery is supplied, this page presents an architectural visual study rather than a fabricated case study.",
      status: "Case study in preparation",
      links: { live: null, source: null },
    },
  },
];

export function getProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
