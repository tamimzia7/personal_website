import { CornerMarks } from "../ui/PageLines";

export function AboutArtwork() {
  return (
    <figure className="group relative overflow-hidden border border-ivory/10 bg-gradient-to-br from-espresso to-charcoal">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(176,125,82,0.1),transparent_60%)]" />
      <div className="relative aspect-[5/4] p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold uppercase tracking-[0.24em] text-brass/70">
            Drawing 01
          </span>
          <span className="text-[8px] uppercase tracking-[0.2em] text-sand/60">Systems</span>
        </div>

        <svg
          viewBox="0 0 400 300"
          fill="none"
          className="mt-4 h-[calc(100%-2.5rem)] w-full"
          aria-hidden="true"
        >
          <g stroke="#f0e7d9" strokeOpacity="0.06">
            {Array.from({ length: 13 }).map((_, index) => (
              <line key={`v${index}`} x1={20 + index * 30} y1="0" x2={20 + index * 30} y2="260" />
            ))}
            {Array.from({ length: 9 }).map((_, index) => (
              <line key={`h${index}`} x1="0" y1={20 + index * 30} x2="400" y2={20 + index * 30} />
            ))}
          </g>

          <g stroke="#c9a46b" strokeOpacity="0.55" strokeWidth="1">
            <rect x="70" y="46" width="230" height="186" />
            <line x1="70" y1="120" x2="300" y2="120" />
            <line x1="186" y1="46" x2="186" y2="232" />
            <path d="M186 120a58 58 0 0 1-116 0" strokeOpacity="0.35" />
            <path d="M186 120a58 58 0 0 0 116 0" strokeOpacity="0.35" />
          </g>

          <g stroke="#f0e7d9" strokeOpacity="0.28" strokeWidth="0.75">
            <path d="M70 258v-18M300 258v-18" />
            <path d="M70 248h230" />
            <path d="M52 46h-16M52 232h-16" />
            <path d="M44 46v186" />
          </g>

          <g fill="#a3947f" fontFamily="Manrope, sans-serif" fontSize="6.5" letterSpacing="1.4">
            <text x="182" y="272" textAnchor="middle">
              1 : 1
            </text>
            <text x="318" y="145" transform="rotate(90 318 145)">
              ELEVATION
            </text>
            <text x="80" y="66">
              API
            </text>
            <text x="196" y="66">
              DOMAIN
            </text>
            <text x="196" y="140">
              INTERFACE
            </text>
            <text x="80" y="140">
              DATA
            </text>
          </g>

          <g stroke="#b07d52" strokeOpacity="0.7" fill="none">
            <circle cx="186" cy="120" r="4" />
            <circle cx="186" cy="120" r="12" strokeOpacity="0.3" />
            <circle cx="330" cy="46" r="3" fill="#b07d52" fillOpacity="0.6" />
          </g>
        </svg>

        <div className="flex items-end justify-between">
          <p className="max-w-[16rem] text-[10px] leading-relaxed text-sand/70">
            Compose the structure. Connect the parts. Refine the surface.
          </p>
          <span className="font-serif text-2xl italic text-brass/70">TZ</span>
        </div>
      </div>
      <CornerMarks className="pointer-events-none absolute inset-3" />
    </figure>
  );
}
