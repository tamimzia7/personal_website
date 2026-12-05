import { skills, type SkillIcon } from "./skills";

export type DoorPattern = "panelled" | "slatted" | "fluted" | "inlay";
export type ArtworkVariant = "grid" | "arch" | "plinth" | "fabric";

export interface ProjectDoor {
  pattern: DoorPattern;
  base: string;
  light: string;
  accent: string;
  glow: string;
}

export interface ProjectTechnology {
  name: string;
  icon: SkillIcon;
  group: "Backend" | "Frontend" | "Data";
}

export interface ProjectFeature {
  title: string;
  description: string;
  /** Add a real feature screenshot path once one is supplied. */
  image: string | null;
  alt: string;
  tags: string[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  device: "desktop" | "mobile";
}

export interface ProcessEntry {
  phase: string;
  title: string;
  body: string;
}

export interface ProjectBrief {
  /** Confirmed from the project name and category. */
  what: string;
  /** Null until a verified project brief is supplied. */
  problem: string | null;
  /** Null until verified user roles are supplied. */
  users: string | null;
  /** Confirmed from the project category. */
  purpose: string;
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
    brief: ProjectBrief;
    /**
     * The five core technologies are the portfolio's verified stack.
     * Add project-specific tools only once they are confirmed.
     */
    technologies: ProjectTechnology[];
    technologyNote: string;
    /** Empty until real feature notes and screenshots are supplied. */
    features: ProjectFeature[];
    /** Empty until real product screenshots are supplied. */
    screenshots: ProjectScreenshot[];
    /** Empty until verified build notes are supplied. */
    process: ProcessEntry[];
    meta: {
      title: string;
      description: string;
    };
  };
}

const coreTechnologies: ProjectTechnology[] = skills.map(({ name, icon, group }) => ({
  name,
  icon,
  group,
}));

const technologyNote =
  "The verified core stack behind the portfolio. Project-specific tools and implementation details will be added only after they are confirmed.";

const pendingLinks = { live: null, source: null } as const;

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
        "VisiCore is a CRM and visitor management project by Tamim Zia. This case study is being prepared as a verified record of the product: its brief, the system beneath it and the interface people use. No feature claims, metrics or outcomes are published until they can be substantiated.",
      status: "Case study in preparation",
      links: pendingLinks,
      brief: {
        what: "VisiCore is a CRM and visitor management project.",
        problem: null,
        users: null,
        purpose: "A CRM and visitor management system.",
      },
      technologies: coreTechnologies,
      technologyNote,
      features: [],
      screenshots: [],
      process: [],
      meta: {
        title: "VisiCore — CRM & Visitor Management Case Study | Tamim Zia",
        description:
          "A verified case study of VisiCore, a CRM and visitor management project by full-stack developer Tamim Zia.",
      },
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
        "ASTHA is a service marketplace project by Tamim Zia. The case study will document the marketplace as it was actually built — its scope, its technical foundation and the decisions that shaped it. Until that record is complete, this page remains an architectural study rather than a fabricated product story.",
      status: "Case study in preparation",
      links: pendingLinks,
      brief: {
        what: "ASTHA is a service marketplace project.",
        problem: null,
        users: null,
        purpose: "A service marketplace.",
      },
      technologies: coreTechnologies,
      technologyNote,
      features: [],
      screenshots: [],
      process: [],
      meta: {
        title: "ASTHA — Service Marketplace Case Study | Tamim Zia",
        description:
          "A verified case study of ASTHA, a service marketplace project by full-stack developer Tamim Zia.",
      },
    },
  },
  {
    slug: "boutique",
    number: "03",
    name: "Boutique",
    category: "E-Commerce Platform",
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
      summary: "An e-commerce platform project.",
      overview:
        "Boutique is an e-commerce platform project by Tamim Zia. This page is reserved for a grounded account of the storefront, its catalogue and the system behind it. Verified screenshots and implementation notes will replace the visual study as they become available.",
      status: "Case study in preparation",
      links: pendingLinks,
      brief: {
        what: "Boutique is an e-commerce platform project.",
        problem: null,
        users: null,
        purpose: "An e-commerce platform.",
      },
      technologies: coreTechnologies,
      technologyNote,
      features: [],
      screenshots: [],
      process: [],
      meta: {
        title: "Boutique — E-Commerce Platform Case Study | Tamim Zia",
        description:
          "A verified case study of Boutique, an e-commerce platform project by full-stack developer Tamim Zia.",
      },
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
        "Aura Collection is a fashion e-commerce project by Tamim Zia. The finished case study will present the real interface, catalogue and storefront decisions. Until then, this page presents an architectural visual study and an honest record of what is still pending.",
      status: "Case study in preparation",
      links: pendingLinks,
      brief: {
        what: "Aura Collection is a fashion e-commerce project.",
        problem: null,
        users: null,
        purpose: "A fashion e-commerce platform.",
      },
      technologies: coreTechnologies,
      technologyNote,
      features: [],
      screenshots: [],
      process: [],
      meta: {
        title: "Aura Collection — Fashion E-Commerce Case Study | Tamim Zia",
        description:
          "A verified case study of Aura Collection, a fashion e-commerce project by full-stack developer Tamim Zia.",
      },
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

export function getPreviousProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index - 1 + projects.length) % projects.length];
}
