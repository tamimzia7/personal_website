import type { JSX } from "react";
import type { ArtworkVariant, Project } from "../../data/projects";

function GridStudy() {
  return (
    <>
      <defs>
        <linearGradient id="grid-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15110d" />
          <stop offset="1" stopColor="#0b0907" />
        </linearGradient>
        <radialGradient id="grid-glow" cx="78%" cy="22%" r="55%">
          <stop offset="0" stopColor="#c1935f" stopOpacity="0.22" />
          <stop offset="1" stopColor="#c1935f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="grid-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c1935f" stopOpacity="0.65" />
          <stop offset="1" stopColor="#c1935f" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <rect width="1200" height="720" fill="url(#grid-bg)" />
      <rect width="1200" height="720" fill="url(#grid-glow)" />
      <g stroke="#f0e7d9" strokeOpacity="0.055">
        {Array.from({ length: 17 }).map((_, i) => (
          <line key={`v${i}`} x1={80 + i * 65} y1="70" x2={80 + i * 65} y2="650" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="80" y1={80 + i * 65} x2="1120" y2={80 + i * 65} />
        ))}
      </g>
      <g stroke="url(#grid-line)" fill="none">
        <rect x="250" y="190" width="420" height="300" strokeWidth="1.5" />
        <rect x="290" y="230" width="340" height="220" strokeOpacity="0.45" />
        <path d="M670 340h210M880 340v-90M880 340v90" strokeWidth="1.4" />
        <circle cx="880" cy="250" r="56" strokeOpacity="0.55" />
        <circle cx="880" cy="250" r="34" strokeOpacity="0.3" />
        <circle cx="880" cy="430" r="56" strokeOpacity="0.55" />
      </g>
      <g fill="#c1935f">
        <circle cx="250" cy="190" r="4" />
        <circle cx="670" cy="190" r="4" />
        <circle cx="250" cy="490" r="4" />
        <circle cx="670" cy="490" r="4" />
        <circle cx="880" cy="250" r="6" fill="#e6c89a" />
        <circle cx="880" cy="430" r="5" />
      </g>
      <g fill="#f0e7d9" fillOpacity="0.55" fontFamily="Manrope, sans-serif" fontSize="11" letterSpacing="2.5">
        <text x="250" y="160">VISITOR / IDENTITY</text>
        <text x="250" y="530">RECORD / RELATIONSHIP</text>
        <text x="820" y="160">PIPELINE</text>
      </g>
      <g stroke="#c1935f" strokeOpacity="0.4">
        <path d="M950 70v40M930 90h40" />
        <circle cx="950" cy="90" r="3" fill="#c1935f" />
      </g>
      <text x="950" y="640" fill="#a3947f" fontFamily="Manrope, sans-serif" fontSize="10" letterSpacing="3">
        FIG. 01 — SYSTEM STUDY
      </text>
    </>
  );
}

function ArchStudy() {
  return (
    <>
      <defs>
        <linearGradient id="arch-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3120" />
          <stop offset="0.55" stopColor="#2f2016" />
          <stop offset="1" stopColor="#160f0a" />
        </linearGradient>
        <radialGradient id="arch-glow" cx="50%" cy="62%" r="45%">
          <stop offset="0" stopColor="#ffc98f" stopOpacity="0.38" />
          <stop offset="1" stopColor="#ffc98f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arch-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9a46b" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#e8cf9f" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c9a46b" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect width="1200" height="720" fill="url(#arch-bg)" />
      <rect width="1200" height="720" fill="url(#arch-glow)" />
      <g fill="none" stroke="#c9a46b" strokeOpacity="0.32">
        {[0, 1, 2, 3, 4].map((i) => {
          const width = 210;
          const x = 120 + i * 210;
          return (
            <g key={i}>
              <path
                d={`M${x} 640V300a${width / 2} ${width / 2} 0 0 1 ${width} 0v340`}
                strokeWidth={i === 2 ? 2 : 1}
              />
              <path
                d={`M${x + 22} 640V304a${width / 2 - 22} ${width / 2 - 22} 0 0 1 ${width - 44} 0v336`}
                strokeOpacity="0.35"
              />
            </g>
          );
        })}
      </g>
      <circle cx="600" cy="300" r="58" fill="none" stroke="url(#arch-metal)" strokeWidth="2" />
      <circle cx="600" cy="300" r="86" fill="none" stroke="#c9a46b" strokeOpacity="0.18" />
      <circle cx="600" cy="300" r="22" fill="#e8cf9f" fillOpacity="0.35" />
      <g stroke="#f0e7d9" strokeOpacity="0.18">
        <line x1="80" y1="640" x2="1120" y2="640" />
        <line x1="80" y1="640" x2="80" y2="664" />
        <line x1="1120" y1="640" x2="1120" y2="664" />
      </g>
      <g fill="#f0e7d9" fillOpacity="0.6" fontFamily="Manrope, sans-serif" fontSize="11" letterSpacing="3">
        <text x="120" y="90">SERVICE / EXCHANGE</text>
        <text x="935" y="90">ASTHA</text>
      </g>
      <text x="120" y="690" fill="#a3947f" fontFamily="Manrope, sans-serif" fontSize="10" letterSpacing="3">
        FIG. 02 — COLONNADE STUDY
      </text>
    </>
  );
}

function PlinthStudy() {
  return (
    <>
      <defs>
        <linearGradient id="plinth-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#19130f" />
          <stop offset="1" stopColor="#0a0806" />
        </linearGradient>
        <radialGradient id="plinth-glow" cx="50%" cy="24%" r="48%">
          <stop offset="0" stopColor="#ffb37a" stopOpacity="0.26" />
          <stop offset="1" stopColor="#ffb37a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="plinth-ivory" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7d9c3" />
          <stop offset="1" stopColor="#b99d78" />
        </linearGradient>
        <linearGradient id="plinth-brass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5330" />
          <stop offset="0.5" stopColor="#e0be88" />
          <stop offset="1" stopColor="#7a5330" />
        </linearGradient>
      </defs>
      <rect width="1200" height="720" fill="url(#plinth-bg)" />
      <rect width="1200" height="720" fill="url(#plinth-glow)" />
      <path d="M420 124h360v330H420z" fill="none" stroke="#f0e7d9" strokeOpacity="0.08" />
      <path d="M460 150h280v304H460z" fill="none" stroke="#f0e7d9" strokeOpacity="0.05" />
      <ellipse cx="600" cy="516" rx="250" ry="34" fill="#000" fillOpacity="0.55" />
      <path d="M470 500l130 36 130-36v30l-130 36-130-36z" fill="#21160f" />
      <path d="M470 500l130-36 130 36-130 36z" fill="#33241a" stroke="#c9a46b" strokeOpacity="0.25" />
      <g>
        <path
          d="M540 470V330a60 60 0 0 1 120 0v140l-30 30h-60z"
          fill="url(#plinth-ivory)"
          opacity="0.9"
        />
        <path d="M548 330a52 52 0 0 1 104 0" fill="none" stroke="#7a5330" strokeOpacity="0.45" />
        <rect x="562" y="330" width="76" height="118" fill="#c9a46b" fillOpacity="0.12" />
        <path d="M600 348v96" stroke="url(#plinth-brass)" strokeWidth="2" />
      </g>
      <circle cx="900" cy="250" r="78" fill="none" stroke="url(#plinth-brass)" strokeOpacity="0.6" />
      <circle cx="900" cy="250" r="10" fill="url(#plinth-brass)" />
      <g fill="#f0e7d9" fillOpacity="0.6" fontFamily="Manrope, sans-serif" fontSize="11" letterSpacing="3">
        <text x="120" y="90">OBJECT / COMMERCE</text>
        <text x="960" y="90">BOUTIQUE</text>
      </g>
      <text x="120" y="690" fill="#a3947f" fontFamily="Manrope, sans-serif" fontSize="10" letterSpacing="3">
        FIG. 03 — DISPLAY STUDY
      </text>
    </>
  );
}

function FabricStudy() {
  return (
    <>
      <defs>
        <linearGradient id="fabric-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe6d9" />
          <stop offset="0.55" stopColor="#dfcfb4" />
          <stop offset="1" stopColor="#b99d78" />
        </linearGradient>
        <linearGradient id="fabric-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a281c" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#3a281c" stopOpacity="0.75" />
          <stop offset="1" stopColor="#3a281c" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="fabric-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6e7" />
          <stop offset="0.7" stopColor="#e9d7b8" />
          <stop offset="1" stopColor="#c9a46b" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <rect width="1200" height="720" fill="url(#fabric-bg)" />
      <circle cx="900" cy="190" r="130" fill="url(#fabric-sun)" opacity="0.85" />
      <g fill="none" stroke="#3a281c" strokeOpacity="0.18">
        {Array.from({ length: 10 }).map((_, i) => (
          <ellipse
            key={i}
            cx={520 + i * 14}
            cy={360 + i * 4}
            rx={210 - i * 12}
            ry={300 - i * 18}
          />
        ))}
      </g>
      <g fill="none" stroke="url(#fabric-line)" strokeWidth="1.4">
        <path d="M-40 560C220 380 380 640 620 460s380-80 640 60" />
        <path d="M-40 610C230 450 400 690 650 520s360-60 610 70" />
        <path d="M-40 510C210 330 390 600 610 410s400-110 650 40" strokeOpacity="0.4" />
      </g>
      <path
        d="M-20 660C200 520 320 700 540 600s380-40 700 20v120H-20z"
        fill="#3a281c"
        fillOpacity="0.85"
      />
      <g fill="#3a281c" fontFamily="Manrope, sans-serif" fontSize="11" letterSpacing="3">
        <text x="80" y="88">FASHION / ATMOSPHERE</text>
        <text x="948" y="88">AURA</text>
      </g>
      <text x="80" y="690" fill="#efe6d9" fillOpacity="0.7" fontFamily="Manrope, sans-serif" fontSize="10" letterSpacing="3">
        FIG. 04 — DRAPE STUDY
      </text>
    </>
  );
}

const studies: Record<ArtworkVariant, () => JSX.Element> = {
  grid: GridStudy,
  arch: ArchStudy,
  plinth: PlinthStudy,
  fabric: FabricStudy,
};

export function ProjectArtwork({ project, className }: { project: Project; className?: string }) {
  const Study = studies[project.artwork];
  return (
    <div className={["relative overflow-hidden", className].filter(Boolean).join(" ")}>
      <svg
        viewBox="0 0 1200 720"
        role="img"
        aria-label={`Architectural visual study for ${project.name} — not a product screenshot`}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <Study />
      </svg>
      <div className="grain pointer-events-none absolute inset-0" />
    </div>
  );
}
