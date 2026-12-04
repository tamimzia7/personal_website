import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { site } from "../../data/site";
import { skills } from "../../data/skills";
import { buttonStyles } from "../ui/buttonStyles";
import { TechIcon } from "../ui/TechIcon";
import { PortraitPlaceholder } from "./PortraitPlaceholder";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineMask: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const lineInner: Variants = {
  hidden: { y: "112%" },
  visible: {
    y: "0%",
    transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden pb-16 pt-28 md:pt-32 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ivory/10 to-transparent"
      />

      <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 lg:col-span-7"
        >
          <motion.div variants={item} className="flex items-center gap-4">
            <span className="h-px w-10 bg-brass/60" aria-hidden="true" />
            <p className="eyebrow text-brass">{site.role}</p>
          </motion.div>

          <motion.h1
            variants={lineMask}
            aria-label={site.name}
            className="mt-7 display text-[clamp(4.4rem,12.5vw,10.5rem)]"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={lineInner} className="block">
                Tamim
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span variants={lineInner} className="block italic text-ivory">
                Zia<span className="not-italic text-bronze">.</span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-ivory-dim sm:text-[17px]"
          >
            Full-stack web developer building considered digital products from relational
            foundations to the final interaction. I work across Laravel, PHP, JavaScript,
            TypeScript and MySQL.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonStyles({ variant: "primary", size: "lg" })}>
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
            </a>
            <a href="#contact" className={buttonStyles({ variant: "outline", size: "lg" })}>
              Contact
            </a>
            <a
              href={site.cvPath}
              download
              className="group inline-flex min-h-14 items-center gap-2 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory-dim transition-colors hover:text-brass"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-brass/40">
                Download CV
              </span>
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-14 border-t border-ivory/10 pt-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-sand">
                Core stack
              </p>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-2 text-sand transition-colors hover:text-brass"
                    title={skill.name}
                  >
                    <TechIcon name={skill.icon} className="h-4 w-4" />
                    <span className="text-[10px] font-medium uppercase tracking-[0.14em]">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative z-10 lg:col-span-5">
          <PortraitPlaceholder />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="shell mt-20 hidden items-center justify-between border-t border-ivory/10 pt-6 lg:flex"
      >
        <a
          href="#about"
          className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand transition-colors hover:text-ivory"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 transition-colors group-hover:border-brass/50 group-hover:text-brass">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          Scroll to explore
        </a>
        <p className="font-serif text-sm italic text-sand/80">
          Architecture, interaction & the space between.
        </p>
      </motion.div>
    </section>
  );
}
