export const site = {
  name: "Tamim Zia",
  firstName: "Tamim",
  lastName: "Zia",
  role: "Full-Stack Web Developer",
  discipline: "Laravel · PHP · JavaScript · TypeScript · MySQL",
  /** Replace with the real inbox before launch. */
  email: "hello@tamimzia.dev",
  cvPath: "/Tamim-Zia-CV.pdf",
  /**
   * Drop a portrait into `public/` and point this at it, e.g. "/portrait.jpg".
   * While it is null the art-directed placeholder is shown.
   */
  portrait: null as string | null,
  copyrightYear: 2026,
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
