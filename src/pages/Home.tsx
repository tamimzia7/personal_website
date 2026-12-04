import { About } from "../components/about/About";
import { Contact } from "../components/contact/Contact";
import { Experience } from "../components/experience/Experience";
import { Hero } from "../components/hero/Hero";
import { ProjectsSection } from "../components/projects/ProjectsSection";
import { Interlude } from "../components/sections/Interlude";
import { Skills } from "../components/skills/Skills";

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsSection />
      <Interlude />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
