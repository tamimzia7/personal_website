import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  Code2,
  Globe,
  ImageOff,
} from "lucide-react";
import { Link } from "react-router-dom";
import { projects, type Project } from "../../data/projects";
import { buttonStyles } from "../ui/buttonStyles";
import { Reveal } from "../ui/Reveal";
import { ProjectArtwork } from "../projects/ProjectArtwork";
import { GsapImageReveal } from "./GsapImageReveal";

const ease = [0.22, 1, 0.36, 1] as const;

function DossierRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-5 border-b border-ivory/10 py-3.5 last:border-b-0">
      <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">{label}</dt>
      <dd className="max-w-[12rem] text-right text-xs leading-relaxed text-ivory">{value}</dd>
    </div>
  );
}

export function CaseStudyHero({ project }: { project: Project }) {
  const { links, status } = project.caseStudy;
  const hasLinks = Boolean(links.live || links.source);
  const stack = project.caseStudy.technologies.map((technology) => technology.name).join(" · ");

  return (
    <section aria-labelledby="case-study-title">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors hover:text-brass"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to all projects
          </Link>
          <span className="text-[9px] uppercase tracking-[0.2em] text-sand/60">
            Project {project.number} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-8 border-b border-ivory/10 pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-wrap items-center gap-4"
          >
            <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass">
              {project.number}
            </span>
            <span className="h-px w-8 bg-ivory/20" aria-hidden="true" />
            <p className="eyebrow">{project.category}</p>
          </motion.div>

          <h1 id="case-study-title" className="mt-6 display text-[clamp(3.6rem,9vw,8rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.12, ease }}
                className="block"
              >
                {project.name}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="mt-6 max-w-2xl font-serif text-[clamp(1.35rem,2.5vw,1.9rem)] leading-[1.25] text-ivory-dim"
          >
            {project.caseStudy.summary}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="lg:col-span-4 lg:pb-1"
        >
          <div className="border border-ivory/10 bg-charcoal/60 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-brass/75">Project dossier</p>
              <span className="border border-brass/25 bg-brass/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-brass">
                In preparation
              </span>
            </div>

            <dl className="mt-4 border-t border-ivory/10">
              <DossierRow label="Category" value={project.category} />
              <DossierRow label="Core stack" value={stack} />
              <DossierRow label="Status" value={status} />
              <DossierRow label="Links" value={hasLinks ? "Published" : "Pending verification"} />
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              {links.live ? (
                <a
                  href={links.live}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({ variant: "primary", size: "sm", className: "flex-1" })}
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  Live demo
                </a>
              ) : null}
              {links.source ? (
                <a
                  href={links.source}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({ variant: "outline", size: "sm", className: "flex-1" })}
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              ) : null}
              {!hasLinks ? (
                <p className="flex items-start gap-2 text-[11px] leading-relaxed text-sand">
                  <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass/70" aria-hidden="true" />
                  Live demo and source links will be published only when verified.
                </p>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>

      <GsapImageReveal className="mt-10">
        <figure className="relative overflow-hidden border border-ivory/10">
          <div className="relative aspect-[16/9] bg-charcoal">
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={`${project.name} — project preview`}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <ProjectArtwork project={project} className="h-full w-full" />
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              aria-hidden="true"
            />

            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 sm:p-5">
              <span className="border border-ivory/15 bg-ink/60 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
                {project.number} — {project.category}
              </span>
              <span className="border border-ivory/15 bg-ink/60 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory/70 backdrop-blur-sm">
                {project.coverImage ? "Project preview" : "Visual study"}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <p className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-none text-ivory">
                {project.name}
              </p>
            </div>
          </div>

          <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 bg-charcoal/90 px-4 py-3 text-[8px] uppercase tracking-[0.18em] text-sand/60 sm:px-5">
            <span className="flex items-center gap-2">
              <ImageOff className="h-3 w-3" aria-hidden="true" />
              {project.coverImage
                ? "Project imagery supplied by the developer"
                : "Architectural visual study — not a product screenshot"}
            </span>
            <span>{project.coverImage ? "Preview" : "Awaiting verified screenshots"}</span>
          </figcaption>
        </figure>
      </GsapImageReveal>

      <Reveal delay={0.08}>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 pb-5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-sand/60">
            Scroll to read the study
          </p>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:text-ivory"
          >
            Request the full brief
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
