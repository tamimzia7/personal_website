import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getNextProject,
  getPreviousProject,
  projects,
  type Project,
} from "../../data/projects";
import { ProjectArtwork } from "../projects/ProjectArtwork";
import { Reveal } from "../ui/Reveal";

function NavigationCard({
  project,
  direction,
}: {
  project: Project;
  direction: "previous" | "next";
}) {
  const previous = direction === "previous";

  return (
    <Link
      to={`/projects/${project.slug}`}
      aria-label={`${previous ? "Previous" : "Next"} project: ${project.name}`}
      className="group relative block overflow-hidden border border-ivory/10"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <ProjectArtwork
          project={project}
          className="h-full w-full opacity-70 transition-opacity duration-700 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      </div>

      <div className="relative flex min-h-[210px] flex-col justify-between gap-8 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-brass/80">
            {previous ? <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            {previous ? "Previous project" : "Next project"}
            {!previous ? <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
          </span>
          <span className="text-[9px] font-semibold tracking-[0.18em] text-sand/50">
            {project.number}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-serif text-[clamp(1.8rem,3.2vw,2.6rem)] leading-none text-ivory transition-colors duration-300 group-hover:text-brass">
              {project.name}
            </h3>
            <p className="mt-2 text-[9px] uppercase tracking-[0.16em] text-sand">
              {project.category}
            </p>
          </div>
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/20 text-ivory transition-all duration-500 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
            {previous ? (
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProjectNavigation({ project }: { project: Project }) {
  const previous = getPreviousProject(project.slug);
  const next = getNextProject(project.slug);

  return (
    <section className="mt-24 border-t border-ivory/10 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#projects"
          className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors hover:text-brass"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          Back to all projects
        </Link>
        <span className="text-[9px] uppercase tracking-[0.2em] text-sand/60">
          Project {project.number} of {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Reveal>
          <NavigationCard project={previous} direction="previous" />
        </Reveal>
        <Reveal delay={0.05}>
          <NavigationCard project={next} direction="next" />
        </Reveal>
      </div>
    </section>
  );
}
