import { motion, useReducedMotion } from "framer-motion";
import { site } from "../../data/site";
import { CornerMarks } from "../ui/PageLines";

export function PortraitPlaceholder() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]">
      <div
        aria-hidden="true"
        className="absolute -inset-10 rounded-full bg-lamp blur-3xl"
      />

      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 34, scale: 0.985 }}
        animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.35, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="absolute -inset-3 arch border border-ivory/[0.07]" aria-hidden="true" />
        <div className="absolute -inset-6 arch hidden border border-brass/[0.12] sm:block" aria-hidden="true" />

        <div className="wood grain arch relative aspect-[4/5] overflow-hidden border border-ivory/15 shadow-[0_50px_110px_-45px_rgba(0,0,0,0.95)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_8%,rgba(255,196,130,0.16),transparent_55%)]" />

          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-0 bottom-0 flex justify-between opacity-40"
          >
            {[0, 1, 2, 3, 4, 5].map((line) => (
              <span key={line} className="h-full w-px bg-gradient-to-b from-ivory/20 via-ivory/[0.04] to-transparent" />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute left-1/2 top-7 h-2 w-2 -translate-x-1/2 rounded-full bg-brass/80 shadow-[0_0_28px_10px_rgba(201,164,107,0.28)]"
          />

          <svg
            aria-hidden="true"
            viewBox="0 0 400 500"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M200 128c-36 0-59 29-59 64 0 24 10 43 26 55-40 13-70 41-82 82"
              stroke="#c9a46b"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M200 128c36 0 59 29 59 64 0 24-10 43-26 55 40 13 70 41 82 82"
              stroke="#c9a46b"
              strokeOpacity="0.18"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path d="M28 430h344" stroke="#f0e7d9" strokeOpacity="0.1" strokeWidth="1" />
            <path d="M52 430v38M348 430v38" stroke="#f0e7d9" strokeOpacity="0.08" strokeWidth="1" />
            <circle cx="200" cy="214" r="86" stroke="#f0e7d9" strokeOpacity="0.06" strokeWidth="1" />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="display select-none text-[9.5rem] leading-none text-ivory/[0.11] sm:text-[11rem]">
              TZ
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/45 to-transparent px-7 pb-8 pt-24">
            <p className="eyebrow text-brass/80">Portrait</p>
            <p className="mt-2 font-serif text-2xl italic text-ivory">Tamim Zia</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-sand">
              Photograph forthcoming
            </p>
          </div>

          <CornerMarks className="absolute inset-4" />
        </div>

        <div className="absolute -right-8 top-1/2 hidden -translate-y-1/2 translate-x-full xl:block">
          <span className="block rotate-90 whitespace-nowrap font-sans text-[9px] font-semibold uppercase tracking-[0.34em] text-sand/60">
            Full-stack / Portfolio / {site.copyrightYear}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={reduce ? undefined : { opacity: 0, x: -18 }}
        animate={reduce ? undefined : { opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-14 left-0 hidden border border-ivory/10 bg-charcoal/90 px-5 py-4 backdrop-blur-md sm:block"
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-brass/80">
          Discipline
        </p>
        <p className="mt-1.5 text-xs text-ivory-dim">Laravel · TypeScript</p>
      </motion.div>
    </div>
  );
}
