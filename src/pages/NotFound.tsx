import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export function NotFound() {
  return (
    <div className="relative z-10 flex min-h-[80svh] items-center pb-16 pt-32">
      <div className="shell grid w-full gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="eyebrow text-brass">404 — Missing door</p>
          <h1 className="mt-6 display text-[clamp(4rem,10vw,8rem)]">
            This room does not <span className="italic text-bronze">exist.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory-dim">
            The address may have changed, or the door was never part of the exhibition.
            Return to the entrance or choose a project below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex min-h-12 items-center gap-2 border border-bronze bg-bronze px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-brass hover:bg-brass"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return home
            </Link>
            <Link
              to="/#projects"
              className="inline-flex min-h-12 items-center gap-2 border border-ivory/20 px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-brass/70 hover:text-brass"
            >
              View projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group border border-ivory/10 bg-charcoal/60 p-4 transition-colors hover:border-brass/30 hover:bg-walnut/20"
              >
                <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/70">
                  {project.number}
                </span>
                <p className="mt-3 font-serif text-lg text-ivory group-hover:text-brass">
                  {project.name}
                </p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.16em] text-sand/70">
                  {project.category}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
