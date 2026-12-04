import { ArrowDown } from "lucide-react";
import { Reveal } from "../ui/Reveal";

export function Interlude() {
  return (
    <section aria-label="Design philosophy" className="relative overflow-hidden border-t border-ivory/10 py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(176,125,82,0.08),transparent_60%)]" />
      <div className="shell relative grid gap-8 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-2">
          <span className="block font-serif text-7xl leading-none text-brass/25">“</span>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-9">
          <blockquote className="font-serif text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.14] text-ivory">
            Good software should feel like a well-made room —{" "}
            <span className="italic text-bronze">nothing missing, nothing extra.</span>
          </blockquote>
          <div className="mt-8 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-sand/70">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            A working principle
          </div>
        </Reveal>
      </div>
    </section>
  );
}
