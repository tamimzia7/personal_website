import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageOff } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getNextProject, getProject } from "../data/projects";
import { ProjectArtwork } from "../components/projects/ProjectArtwork";
import { Reveal } from "../components/ui/Reveal";
import { NotFound } from "./NotFound";

const documentationItems = [
  "Verified product screenshots",
  "Approved feature and architecture notes",
  "Real outcomes, only where they can be substantiated",
];

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const next = getNextProject(project.slug);

  return (
    <div className="relative z-10 pb-8 pt-28 md:pt-32">
      <div className="shell">
        <Reveal>
          <Link
            to="/#projects"
            className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-sand transition-colors hover:text-brass"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to the doors
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 border-b border-ivory/10 pb-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-9"
          >
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass">
                {project.number}
              </span>
              <span className="h-px w-8 bg-ivory/20" aria-hidden="true" />
              <p className="eyebrow">{project.category}</p>
            </div>
            <h1 className="mt-6 display text-[clamp(3.6rem,9vw,8rem)]">{project.name}</h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="lg:col-span-3 lg:pb-3"
          >
            <p className="max-w-sm text-sm leading-relaxed text-ivory-dim">
              {project.caseStudy.summary}
            </p>
            <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-brass/70">
              {project.caseStudy.status}
            </p>
          </motion.div>
        </div>

        <Reveal delay={0.1}>
          <figure className="relative mt-10 overflow-hidden border border-ivory/10">
            <div className="aspect-[16/9]">
              {project.coverImage ? (
                <img
                  src={project.coverImage}
                  alt={`${project.name} — project screenshot`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <ProjectArtwork project={project} className="h-full w-full" />
              )}
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 bg-charcoal/90 px-4 py-3 text-[8px] uppercase tracking-[0.18em] text-sand/60 sm:px-5">
              <span className="flex items-center gap-2">
                <ImageOff className="h-3 w-3" aria-hidden="true" />
                {project.coverImage
                  ? "Project imagery supplied by the developer"
                  : "Visual study — not a product screenshot"}
              </span>
              <span>{project.caseStudy.status}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <Reveal>
              <div className="border-t border-ivory/15">
                <div className="flex items-start justify-between gap-4 border-b border-ivory/10 py-4">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                    Project type
                  </span>
                  <span className="max-w-[11rem] text-right text-sm text-ivory">
                    {project.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-ivory/10 py-4">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                    Status
                  </span>
                  <span className="max-w-[11rem] text-right text-sm text-ivory">
                    {project.caseStudy.status}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-ivory/10 py-4">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                    Imagery
                  </span>
                  <span className="max-w-[11rem] text-right text-sm text-ivory">
                    {project.coverImage ? "Published" : "Awaiting screenshots"}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-ivory/10 py-4">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                    Links
                  </span>
                  <span className="max-w-[11rem] text-right text-sm text-ivory">
                    {project.caseStudy.links.live || project.caseStudy.links.source
                      ? "Available"
                      : "To be verified"}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 border border-brass/20 bg-walnut/20 p-6">
                <p className="eyebrow text-brass/75">Enquiries</p>
                <p className="mt-3 font-serif text-xl leading-snug text-ivory">
                  Want the fuller story behind this project?
                </p>
                <Link
                  to="/#contact"
                  className="mt-4 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:text-ivory"
                >
                  Ask directly
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </aside>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-brass/75">Overview</p>
              <p className="mt-5 font-serif text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1.2] text-ivory">
                {project.caseStudy.summary}
              </p>
              <p className="mt-6 max-w-2xl text-sm leading-[1.9] text-ivory-dim">
                {project.caseStudy.overview}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-10 border-t border-ivory/10">
                <p className="eyebrow mt-8 text-brass/75">This study will include</p>
                <ul className="mt-5 grid gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-3">
                  {documentationItems.map((item, index) => (
                    <li key={item} className="bg-charcoal/95 p-5">
                      <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/70">
                        0{index + 1}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-ivory-dim">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 border-l border-brass/40 py-1 pl-5">
                <p className="text-xs leading-relaxed text-sand">
                  A note on accuracy: this portfolio does not invent project features, figures
                  or testimonials. Every detail on this page is either supplied by the
                  developer or explicitly marked as pending.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.08}>
          <Link
            to={`/projects/${next.slug}`}
            className="group relative mt-20 block overflow-hidden border border-ivory/10"
          >
            <div className="absolute inset-0">
              <ProjectArtwork project={next} className="h-full w-full opacity-80 transition-opacity duration-700 group-hover:opacity-95" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/5" />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-20 top-1/2 hidden -translate-y-1/2 font-serif text-[10rem] leading-none text-ivory/[0.07] sm:block"
            >
              {next.number}
            </span>
            <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10">
              <div>
                <p className="eyebrow text-brass/80">Next door — {next.number}</p>
                <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-none text-ivory">
                  {next.name}
                </h2>
                <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-sand">
                  {next.category}
                </p>
              </div>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center border border-ivory/20 text-ivory transition-all duration-500 group-hover:border-brass group-hover:bg-brass group-hover:text-ink">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
