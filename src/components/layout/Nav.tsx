import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { navigation, site } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { buttonStyles } from "../ui/buttonStyles";
import { Monogram, Wordmark } from "../ui/Monogram";

const sectionIds = navigation.map((item) => item.href.replace("#", ""));

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const onHome = location.pathname === "/";
  const activeSection = useActiveSection(sectionIds, onHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const goTo = (href: string) => {
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    setOpen(false);
    if (onHome) {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", href);
    } else {
      navigate(`/${href}`);
    }
  };

  const backHome = () => {
    setOpen(false);
    if (onHome) {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      window.history.replaceState(null, "", "/");
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-ivory/10 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault();
              backHome();
            }}
            aria-label={`${site.name} — home`}
            className="shrink-0"
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = onHome && activeSection === id;
              return (
                <a
                  key={item.label}
                  href={onHome ? item.href : `/${item.href}`}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(item.href);
                  }}
                  data-active={isActive}
                  aria-current={isActive ? "true" : undefined}
                  className={[
                    "link-underline py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                    isActive ? "text-ivory" : "text-ivory-dim/75 hover:text-ivory",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <div className="hidden xl:block">
              <a
                href={site.cvPath}
                download
                className={buttonStyles({ variant: "outline", size: "sm" })}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download CV
              </a>
            </div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center border border-ivory/15 text-ivory transition-colors hover:border-brass/60 hover:text-brass lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-30 flex flex-col bg-ink/97 pt-20 backdrop-blur-2xl lg:hidden"
          >
            <div className="shell flex flex-1 flex-col overflow-y-auto pb-10 pt-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(item.href);
                    }}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.05 + index * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-baseline justify-between border-b border-ivory/10 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass/70">
                        0{index + 1}
                      </span>
                      <span className="font-serif text-4xl text-ivory transition-colors group-hover:text-brass">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 -translate-x-1 text-sand opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pt-12">
                <div className="flex flex-col gap-5 border-t border-ivory/10 pt-8">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-serif text-xl italic text-ivory-dim transition-colors hover:text-brass"
                  >
                    {site.email}
                  </a>
                  <a href={site.cvPath} download className={buttonStyles({ variant: "primary", size: "md" })}>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-sand">
                    <Monogram className="h-8 w-8 text-[13px]" />
                    <span>Portfolio — {site.copyrightYear}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
