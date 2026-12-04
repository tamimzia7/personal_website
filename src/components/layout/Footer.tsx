import { ArrowRight, ArrowUp, Download } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { navigation, site } from "../../data/site";
import { buttonStyles } from "../ui/buttonStyles";
import { Monogram } from "../ui/Monogram";

export function Footer() {
  const location = useLocation();
  const onHome = location.pathname === "/";

  return (
    <footer className="relative z-10 mt-8 border-t border-ivory/10 bg-ink/60">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Monogram className="h-10 w-10 text-base" />
            <p className="font-serif text-2xl">{site.name}</p>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory-dim">
            Full-stack web development with a focus on considered interfaces, sound
            architecture and the details that make software feel effortless.
          </p>
          <a href={site.cvPath} download className={buttonStyles({ variant: "outline", size: "sm", className: "mt-7" })}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-brass/80">Navigate</p>
          <ul className="mt-5 space-y-3">
            {navigation.map((item) => (
              <li key={item.label}>
                <Link
                  to={onHome ? { pathname: "/", hash: item.href } : `/${item.href}`}
                  className="group inline-flex items-center gap-2 text-sm text-ivory-dim transition-colors hover:text-ivory"
                >
                  <span className="h-px w-0 bg-brass transition-all duration-300 group-hover:w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-brass/80">Correspondence</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-block font-serif text-xl italic text-ivory transition-colors hover:text-brass"
          >
            {site.email}
          </a>
          <p className="mt-3 text-sm leading-relaxed text-sand">
            Available for selected full-stack projects and conversations.
          </p>
          <Link
            to="/#contact"
            className="mt-6 inline-flex items-center gap-2 border-b border-brass/40 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:border-brass hover:text-ivory"
          >
            Start a conversation
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="shell flex flex-col gap-5 border-t border-ivory/10 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[10px] uppercase tracking-[0.18em] text-sand">
          © {site.copyrightYear} {site.name}. All rights reserved.
        </p>
        <p className="text-[10px] uppercase tracking-[0.18em] text-sand/70">
          Designed & built with React, Three.js and care.
        </p>
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            })
          }
          className="inline-flex items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory-dim transition-colors hover:text-brass sm:self-auto"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div aria-hidden="true" className="overflow-hidden border-t border-ivory/[0.06]">
        <p className="display -mb-[0.15em] whitespace-nowrap px-4 pt-8 text-center text-[clamp(4rem,16vw,15rem)] text-ivory/[0.045]">
          Tamim Zia
        </p>
      </div>
    </footer>
  );
}
