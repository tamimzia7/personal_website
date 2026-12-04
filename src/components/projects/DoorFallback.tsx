import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import type { Project } from "../../data/projects";
import { cn } from "../../lib/cn";

interface DoorFallbackProps {
  project: Project;
  index: number;
  animate: boolean;
}

export function DoorFallback({ project, index, animate }: DoorFallbackProps) {
  const [opening, setOpening] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const timeout = useRef<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (timeout.current) window.clearTimeout(timeout.current);
    };
  }, []);

  const style = {
    "--wood-base": project.door.base,
    "--wood-light": project.door.light,
    "--door-accent": project.door.accent,
    "--door-glow": project.door.glow,
  } as CSSProperties;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (navigating || opening) return;
    if (!animate) {
      navigate(`/projects/${project.slug}`);
      return;
    }
    setOpening(true);
    setNavigating(true);
    timeout.current = window.setTimeout(() => {
      navigate(`/projects/${project.slug}`);
    }, 1050);
  };

  return (
    <a
      href={`/projects/${project.slug}`}
      onClick={handleClick}
      aria-label={`Open the ${project.name} case study — ${project.category}`}
      className="group relative block outline-offset-4"
      style={style}
    >
      <div className="relative border border-ivory/10 bg-charcoal p-2.5 transition-colors duration-500 group-hover:border-brass/30 sm:p-3">
        <div className="relative aspect-[3/4.15] [perspective:1200px]">
          <div className="absolute inset-0 overflow-hidden bg-[#080605] shadow-[inset_0_0_60px_rgba(0,0,0,0.9)]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 92%, var(--door-glow), transparent 62%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-2 bottom-0 h-10 bg-[radial-gradient(ellipse_at_center,rgba(201,164,107,0.18),transparent_70%)] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
          />

          <div
            className={cn(
              "wood grain absolute inset-0 origin-left overflow-hidden border border-black/60 transition-[transform,box-shadow] duration-[1050ms] [transform-style:preserve-3d]",
              opening ? "[transform:rotateY(-78deg)]" : "[transform:rotateY(0deg)]",
              "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03),inset_0_0_44px_rgba(0,0,0,0.4)]",
            )}
            style={{
              transitionTimingFunction: "cubic-bezier(0.7, 0, 0.25, 1)",
            }}
          >
            <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,rgba(255,220,170,0.12),transparent_55%)]" />

            {project.door.pattern === "panelled" ? (
              <div className="absolute inset-x-[16%] inset-y-[12%] flex flex-col justify-between">
                {[0, 1].map((panel) => (
                  <div
                    key={panel}
                    className="relative h-[42%] border border-black/40 shadow-[inset_0_0_18px_rgba(0,0,0,0.45),0_0_0_1px_rgba(201,164,107,0.12)]"
                  >
                    <div className="absolute inset-1.5 border border-white/[0.04]" />
                  </div>
                ))}
              </div>
            ) : null}

            {project.door.pattern === "slatted" ? (
              <div
                className="absolute inset-x-[12%] inset-y-[10%] border border-black/30"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(180deg, rgba(255,225,180,0.09) 0 2px, rgba(0,0,0,0.18) 2px 3px, transparent 3px 17px, rgba(0,0,0,0.3) 17px 21px)",
                }}
              />
            ) : null}

            {project.door.pattern === "fluted" ? (
              <div
                className="absolute inset-x-[12%] inset-y-[8%] border border-black/25"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,230,190,0.09) 0 1px, rgba(0,0,0,0.25) 1px 3px, transparent 3px 12px, rgba(0,0,0,0.32) 12px 14px)",
                }}
              />
            ) : null}

            {project.door.pattern === "inlay" ? (
              <div className="absolute inset-x-[18%] inset-y-[13%] border border-[color:var(--door-accent)]/40 bg-[#ded0b8] shadow-[inset_0_0_30px_rgba(80,55,30,0.28)]">
                <div className="absolute inset-y-0 left-1/2 w-px bg-[color:var(--door-accent)]/50" />
                <div className="absolute inset-2 border border-[color:var(--door-accent)]/30" />
              </div>
            ) : null}

            {project.door.pattern === "slatted" ? (
              <div className="absolute right-[8%] top-[45%] h-8 w-8 -translate-y-1/2 rounded-full border border-black/40 bg-[radial-gradient(circle_at_35%_30%,#f0d29f,var(--door-accent)_45%,#5b3a1d)] shadow-[0_3px_10px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:brightness-125" />
            ) : project.door.pattern === "fluted" ? (
              <div className="absolute right-[7%] top-[46%] flex items-center">
                <span className="h-2 w-2 rounded-full bg-[var(--door-accent)] shadow-[0_0_0_2px_rgba(0,0,0,0.3)]" />
                <span className="h-1.5 w-10 rounded-full bg-[linear-gradient(180deg,#e6c48e,var(--door-accent),#6b4423)] shadow-[0_3px_8px_rgba(0,0,0,0.55)] transition-all duration-300 group-hover:brightness-125" />
              </div>
            ) : (
              <div className="absolute right-[8%] top-[46%] -translate-y-1/2">
                <div className="mx-auto h-12 w-1.5 rounded-full bg-[linear-gradient(180deg,#efd3a4,var(--door-accent)_45%,#6b4423)] shadow-[0_3px_10px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:brightness-125" />
                <span className="mx-auto mt-1 block h-1 w-1 rounded-full bg-black/50" />
              </div>
            )}

            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,213,160,0.18),transparent_58%)]" />
          </div>

          <div className="pointer-events-none absolute inset-0 border-[6px] border-[#20150e]/85 shadow-[inset_0_0_0_1px_rgba(201,164,107,0.2)]" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4">
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-brass/80">
              {project.number}
            </span>
            <span className="text-[8px] uppercase tracking-[0.18em] text-ivory/35 transition-colors group-hover:text-ivory/60">
              {opening ? "Opening" : "Open"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 border-t border-ivory/10 pt-3">
        <div>
          <h3 className="font-serif text-xl text-ivory transition-colors duration-300 group-hover:text-brass sm:text-2xl">
            {project.name}
          </h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-sand">
            {project.category}
          </p>
        </div>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-sand transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass" />
      </div>

      <span className="sr-only">Door {index + 1} of 4</span>
    </a>
  );
}
