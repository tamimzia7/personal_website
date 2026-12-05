import { useCallback, useState, type ReactNode } from "react";
import { ImageOff, Images, Maximize2, Monitor, ScanLine, Smartphone } from "lucide-react";
import type { Project } from "../../data/projects";
import { cn } from "../../lib/cn";
import { ProjectArtwork } from "../projects/ProjectArtwork";
import { Reveal } from "../ui/Reveal";
import { CaseStudyHeading } from "./CaseStudyHeading";
import { GsapImageReveal } from "./GsapImageReveal";
import { Lightbox } from "./Lightbox";

type LightboxItem =
  | { kind: "image"; src: string; alt: string; title: string; caption: string }
  | { kind: "study"; title: string; caption: string };

function PendingFrame({
  label,
  icon,
  height,
  className,
  chrome,
}: {
  label: string;
  icon: ReactNode;
  height: string;
  className?: string;
  chrome?: "browser" | "phone" | "detail";
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-dashed border-ivory/15 bg-charcoal/40 transition-colors duration-500 hover:border-brass/30",
        className,
      )}
    >
      <div className={cn("relative flex flex-col items-center justify-center gap-3 p-6", height)}>
        {chrome === "browser" ? (
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-4 flex items-center gap-1.5 border-b border-ivory/[0.08] pb-3 sm:inset-x-6 sm:top-6"
          >
            <span className="h-1.5 w-1.5 rounded-full border border-ivory/20" />
            <span className="h-1.5 w-1.5 rounded-full border border-ivory/20" />
            <span className="h-1.5 w-1.5 rounded-full border border-ivory/20" />
            <span className="ml-2 h-2.5 w-24 border border-ivory/[0.08]" />
          </div>
        ) : null}

        {chrome === "phone" ? (
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[88%] w-[58%] -translate-x-1/2 -translate-y-1/2 border border-ivory/[0.09]"
          >
            <span className="absolute left-1/2 top-2 h-1 w-6 -translate-x-1/2 rounded-full bg-ivory/[0.12]" />
          </div>
        ) : null}

        {chrome === "detail" ? (
          <div
            aria-hidden="true"
            className="absolute inset-x-10 inset-y-6 border border-ivory/[0.06]"
          >
            <span className="absolute left-1/3 top-0 h-full w-px bg-ivory/[0.05]" />
            <span className="absolute right-1/4 top-0 h-full w-px bg-ivory/[0.05]" />
          </div>
        ) : null}

        <span className="relative flex h-11 w-11 items-center justify-center border border-ivory/10 bg-charcoal/70 text-sand/60 transition-colors group-hover:border-brass/30 group-hover:text-brass/70">
          {icon}
        </span>
        <p className="relative text-[9px] font-semibold uppercase tracking-[0.18em] text-sand/70">
          {label}
        </p>
        <p className="relative text-[8px] uppercase tracking-[0.16em] text-sand/40">
          Awaiting verified screenshot
        </p>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(240,231,217,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(240,231,217,0.025)_1px,transparent_1px)] bg-[size:32px_32px]"
      />
    </div>
  );
}

export function InterfaceShowcase({ project }: { project: Project }) {
  const { screenshots } = project.caseStudy;
  const [active, setActive] = useState<LightboxItem | null>(null);
  const close = useCallback(() => setActive(null), []);

  const primary: LightboxItem = project.coverImage
    ? {
        kind: "image",
        src: project.coverImage,
        alt: `${project.name} — project preview`,
        title: `${project.name} — project preview`,
        caption: "Project imagery supplied by the developer.",
      }
    : {
        kind: "study",
        title: `${project.name} — visual study`,
        caption:
          "Architectural visual study — not a product screenshot. Real interface captures will replace this study once supplied.",
      };

  return (
    <section className="mt-20 md:mt-24">
      <CaseStudyHeading
        index="04"
        label="Interface showcase"
        title="The product, at full scale."
        description="Actual screenshots will replace this visual study as they are supplied. Nothing here is presented as a product screen."
      />

      <GsapImageReveal>
        <figure className="group">
          <div className="relative overflow-hidden border border-ivory/10 bg-charcoal">
            <div className="aspect-[16/9]">
              {project.coverImage ? (
                <img
                  src={project.coverImage}
                  alt={`${project.name} — project preview`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                />
              ) : (
                <ProjectArtwork project={project} className="h-full w-full" />
              )}
            </div>

            <button
              type="button"
              onClick={() => setActive(primary)}
              aria-label={
                project.coverImage
                  ? `Enlarge the ${project.name} project preview`
                  : `Enlarge the ${project.name} visual study`
              }
              className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brass"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <span className="pointer-events-none absolute left-4 top-4 border border-ivory/15 bg-ink/60 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
              {project.number} — {project.category}
            </span>

            <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-2 border border-ivory/20 bg-ink/70 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-colors duration-300 group-hover:border-brass/60 group-hover:text-brass">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Enlarge
            </span>
          </div>

          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[8px] uppercase tracking-[0.18em] text-sand/60">
            <span className="flex items-center gap-2">
              <ImageOff className="h-3 w-3" aria-hidden="true" />
              {project.coverImage
                ? "Project preview supplied by the developer"
                : "Architectural visual study — not a product screenshot"}
            </span>
            <span>Select to view full size</span>
          </figcaption>
        </figure>
      </GsapImageReveal>

      {screenshots.length > 0 ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screenshots.map((screenshot, index) => (
            <Reveal key={screenshot.src} delay={index * 0.05}>
              <figure className="group">
                <button
                  type="button"
                  onClick={() =>
                    setActive({
                      kind: "image",
                      src: screenshot.src,
                      alt: screenshot.alt,
                      title: screenshot.caption,
                      caption: screenshot.caption,
                    })
                  }
                  aria-label={`Enlarge ${screenshot.caption}`}
                  className="relative block w-full overflow-hidden border border-ivory/10 bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  <div className={screenshot.device === "mobile" ? "aspect-[9/16]" : "aspect-[16/10]"}>
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-ivory/20 bg-ink/70 px-2.5 py-1.5 text-[8px] uppercase tracking-[0.16em] text-ivory opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    View
                  </span>
                </button>
                <figcaption className="mt-2 text-[9px] uppercase tracking-[0.16em] text-sand/60">
                  {screenshot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <PendingFrame
              label="Desktop preview"
              icon={<Monitor className="h-5 w-5" aria-hidden="true" />}
              height="h-[300px] sm:h-[380px]"
              chrome="browser"
            />
          </Reveal>
          <Reveal delay={0.04} className="lg:col-span-4">
            <PendingFrame
              label="Mobile preview"
              icon={<Smartphone className="h-5 w-5" aria-hidden="true" />}
              height="h-[300px] sm:h-[380px]"
              chrome="phone"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-12">
            <PendingFrame
              label="Detail capture"
              icon={<ScanLine className="h-5 w-5" aria-hidden="true" />}
              height="h-[200px] sm:h-[240px]"
              chrome="detail"
            />
          </Reveal>
        </div>
      )}

      <Reveal delay={0.06}>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-ivory/10 bg-charcoal/50 px-4 py-3 text-[8px] uppercase tracking-[0.18em] text-sand/60">
          <span className="flex items-center gap-2">
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            {screenshots.length} verified screenshot{screenshots.length === 1 ? "" : "s"}
          </span>
          <span className="flex items-center gap-2">
            <ImageOff className="h-3.5 w-3.5" aria-hidden="true" />
            Architectural visual study available
          </span>
        </div>
      </Reveal>

      <Lightbox
        open={active !== null}
        onClose={close}
        title={active?.title ?? ""}
        caption={active?.caption}
      >
        {active?.kind === "image" ? (
          <img
            src={active.src}
            alt={active.alt}
            className="max-h-[76vh] w-full object-contain"
          />
        ) : active?.kind === "study" ? (
          <div className="aspect-[16/9] w-full">
            <ProjectArtwork project={project} className="h-full w-full" />
          </div>
        ) : null}
      </Lightbox>
    </section>
  );
}
