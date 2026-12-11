import React from "react";
import Link from "next/link";

interface BrandSpec {
  accent: string;
  bg: string;
  text: string;
  category: string;
  mark: React.ReactNode;
}

const BRAND_SPECS: Record<string, BrandSpec> = {
  CIMERWA: {
    accent: "#111827",
    bg: "#f8f4e6",
    text: "#111827",
    category: "Cement",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <polygon points="14,3 25,24 3,24" fill="#111827" />
        <polygon points="14,9 20,21 8,21" fill="#d9a441" />
        <polygon points="14,14 17,21 11,21" fill="#111827" />
      </svg>
    ),
  },
  "Prime Cement": {
    accent: "#0f7a3e",
    bg: "#eef9f2",
    text: "#0f5132",
    category: "Cement",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#0f7a3e" />
        <polyline
          points="5,20 11,10 15,16 19,11 23,20"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  "Anjia Cement": {
    accent: "#1d4ed8",
    bg: "#eff6ff",
    text: "#1e3a8a",
    category: "Cement",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <polygon points="14,3 24,8.5 24,19.5 14,25 4,19.5 4,8.5" fill="#1d4ed8" />
        <polygon points="14,8 19.5,11 19.5,17 14,20 8.5,17 8.5,11" fill="#ffffff" />
        <circle cx="14" cy="14" r="2.5" fill="#1d4ed8" />
      </svg>
    ),
  },
  "Hima Cement": {
    accent: "#0b6b50",
    bg: "#ecfdf5",
    text: "#065f46",
    category: "Cement",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="12" fill="#0b6b50" />
        <path d="M6,18 L12,9 L16,15 L19,11 L23,18 Z" fill="#ffffff" />
      </svg>
    ),
  },
  "Simba Cement": {
    accent: "#b91c1c",
    bg: "#fef2f2",
    text: "#991b1b",
    category: "Cement",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="12" fill="#1e3a8a" />
        <circle cx="14" cy="14" r="8.5" fill="#dc2626" />
        <path d="M10,16 L14,9 L18,16 L14,19 Z" fill="#fef08a" />
      </svg>
    ),
  },
  "Twiga Cement": {
    accent: "#ca8a04",
    bg: "#fefce8",
    text: "#713f12",
    category: "Cement",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#eab308" />
        <path d="M9,21 L12,11 L17,7 L20,10 L16,12 L15,21 Z" fill="#18181b" />
      </svg>
    ),
  },
  Sika: {
    accent: "#d40001",
    bg: "#fef9c3",
    text: "#18181b",
    category: "Chemicals",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#facc15" />
        <polygon points="14,4 25,23 3,23" fill="#d40001" />
        <text x="14" y="20" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="900">
          Sika
        </text>
      </svg>
    ),
  },
  Knauf: {
    accent: "#005aa7",
    bg: "#eff6ff",
    text: "#004684",
    category: "Gypsum",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="5" fill="#005aa7" />
        <path d="M8,7 V21 M8,14 L18,7 M11,12 L20,21" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  Powerfix: {
    accent: "#d40001",
    bg: "#fef2f2",
    text: "#18181b",
    category: "Adhesives",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="10" height="10" rx="2" fill="#d40001" />
        <rect x="15" y="3" width="10" height="10" rx="2" fill="#18181b" />
        <rect x="3" y="15" width="10" height="10" rx="2" fill="#18181b" />
        <rect x="15" y="15" width="10" height="10" rx="2" fill="#fca5a5" stroke="#d40001" strokeWidth="1.5" />
      </svg>
    ),
  },
  "Bosch Pro": {
    accent: "#dc2626",
    bg: "#fef2f2",
    text: "#003d7a",
    category: "Power Tools",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="11" fill="none" stroke="#64748b" strokeWidth="2.4" />
        <path d="M9,10 V18 M19,10 V18 M9,14 H19" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  Makita: {
    accent: "#008290",
    bg: "#ecfeff",
    text: "#006975",
    category: "Power Tools",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#008290" />
        <path d="M6,20 V9 L14,16 L22,9 V20" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  Schneider: {
    accent: "#16a34a",
    bg: "#f0fdf4",
    text: "#15803d",
    category: "Electrical",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#16a34a" />
        <path d="M16,6 L9,15 H14 L12,22 L19,13 H14 Z" fill="#ffffff" />
      </svg>
    ),
  },
  Legrand: {
    accent: "#e11d48",
    bg: "#fff1f2",
    text: "#18181b",
    category: "Electrical",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#18181b" />
        <rect x="6" y="18" width="16" height="4" rx="1" fill="#e11d48" />
        <rect x="9" y="7" width="4" height="9" rx="1" fill="#ffffff" />
        <rect x="15" y="7" width="4" height="9" rx="1" fill="#ffffff" />
      </svg>
    ),
  },
  Philips: {
    accent: "#0b5ed7",
    bg: "#eff6ff",
    text: "#0b5ed7",
    category: "Lighting",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M14,3 L24,7 V15 C24,20.5 19.5,24 14,26 C8.5,24 4,20.5 4,15 V7 Z" fill="#0b5ed7" />
        <circle cx="14" cy="13" r="4" fill="#ffffff" />
      </svg>
    ),
  },
  Stanley: {
    accent: "#eab308",
    bg: "#fefce8",
    text: "#18181b",
    category: "Hand Tools",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <polygon points="3,6 25,6 21,22 3,22" fill="#facc15" stroke="#18181b" strokeWidth="1.8" />
        <text x="13" y="17.5" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="900">
          S
        </text>
      </svg>
    ),
  },
  SteelRwa: {
    accent: "#334155",
    bg: "#f1f5f9",
    text: "#0f172a",
    category: "Steel & Rebar",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#0f172a" />
        <line x1="6" y1="9" x2="22" y2="9" stroke="#e2e8f0" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="6" y1="14" x2="22" y2="14" stroke="#94a3b8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="6" y1="19" x2="22" y2="19" stroke="#e2e8f0" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  Aquatherm: {
    accent: "#15803d",
    bg: "#f0fdf4",
    text: "#14532d",
    category: "PPR Pipes",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="11" fill="#15803d" />
        <circle cx="14" cy="14" r="5.5" fill="#ffffff" />
      </svg>
    ),
  },
  Grohe: {
    accent: "#003087",
    bg: "#eff6ff",
    text: "#003087",
    category: "Sanitary",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#003087" />
        <path d="M6,16 Q10,11 14,16 T22,16" fill="none" stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  Plascon: {
    accent: "#1d4ed8",
    bg: "#eff6ff",
    text: "#1e3a8a",
    category: "Paints",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="11" fill="#1d4ed8" />
        <circle cx="17" cy="12" r="5" fill="#ef4444" />
      </svg>
    ),
  },
  Crown: {
    accent: "#1e40af",
    bg: "#eff6ff",
    text: "#1e3a8a",
    category: "Paints",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#1e40af" />
        <path d="M6,19 L8,10 L14,14 L20,10 L22,19 Z" fill="#facc15" />
      </svg>
    ),
  },
  "Amaco Paints": {
    accent: "#ca8a04",
    bg: "#fefce8",
    text: "#001e56",
    category: "Paints",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#facc15" />
        <path d="M14,6 C10,12 8,15 8,18 A6,6 0 0,0 20,18 C20,15 18,12 14,6 Z" fill="#001e56" />
      </svg>
    ),
  },
  Ameki: {
    accent: "#0f766e",
    bg: "#f0fdfa",
    text: "#115e59",
    category: "Paints",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#0f766e" />
        <polygon points="14,6 22,21 6,21" fill="#ffffff" />
      </svg>
    ),
  },
  "JK White": {
    accent: "#2563eb",
    bg: "#eff6ff",
    text: "#1e40af",
    category: "Whiting",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#2563eb" />
        <text x="14" y="18" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">
          JK
        </text>
      </svg>
    ),
  },
  Safintra: {
    accent: "#b91c1c",
    bg: "#fef2f2",
    text: "#7f1d1d",
    category: "Roofing",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#b91c1c" />
        <polyline points="4,18 9,10 14,18 19,10 24,18" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  "Ingco Pro": {
    accent: "#ea580c",
    bg: "#fff7ed",
    text: "#18181b",
    category: "Tools",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#f59e0b" />
        <rect x="6" y="11" width="16" height="6" rx="2" fill="#18181b" />
      </svg>
    ),
  },
  "Total Tools": {
    accent: "#0d9488",
    bg: "#f0fdfa",
    text: "#115e59",
    category: "Tools",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#0d9488" />
        <path d="M7,9 H21 M14,9 V21" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
    ),
  },
  "Vogel Kop": {
    accent: "#001e56",
    bg: "#eff6ff",
    text: "#001e56",
    category: "Finishing",
    mark: (
      <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#001e56" />
        <polyline points="7,9 14,20 21,9" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinejoin="round" />
      </svg>
    ),
  },
};

function getMonogram(brand: string): string {
  const words = brand.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return brand.slice(0, 2).toUpperCase();
}

function BrandTile({ brand, duplicate = false }: { brand: string; duplicate?: boolean }) {
  const spec = BRAND_SPECS[brand];
  return (
    <Link
      href={`/catalog?brand=${encodeURIComponent(brand)}`}
      tabIndex={duplicate ? -1 : undefined}
      className="group/tile flex h-14 shrink-0 items-center gap-3 rounded-lg border border-line bg-white px-4 shadow-[0_1px_2px_rgb(0_21_61/0.04)] transition-all duration-150 hover:border-ink hover:shadow-subtle"
    >
      {spec ? (
        spec.mark
      ) : (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-ink font-mono text-[10px] font-bold text-white">
          {getMonogram(brand)}
        </span>
      )}
      <div className="min-w-0">
        <span
          className="block whitespace-nowrap font-display text-sm font-bold tracking-[-0.01em] transition-colors group-hover/tile:text-brand"
          style={{ color: spec?.text ?? "#001e56" }}
        >
          {brand}
        </span>
        {spec ? (
          <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
            {spec.category}
          </span>
        ) : null}
      </div>
    </Link>
  );
}

interface BrandMarqueeProps {
  brands: string[];
}

export function BrandMarquee({ brands }: BrandMarqueeProps) {
  // Prioritize iconic trade brands first, exclude generic "Assorted"
  const priorityOrder = [
    "CIMERWA",
    "Prime Cement",
    "Anjia Cement",
    "Hima Cement",
    "Simba Cement",
    "Twiga Cement",
    "Sika",
    "Knauf",
    "Powerfix",
    "Bosch Pro",
    "Makita",
    "Schneider",
    "Legrand",
    "Philips",
    "SteelRwa",
    "Aquatherm",
    "Grohe",
    "Plascon",
    "Crown",
    "Amaco Paints",
    "Ameki",
    "Stanley",
    "Safintra",
    "JK White",
    "Vogel Kop",
    "Ingco Pro",
    "Total Tools",
  ];

  const ordered = [
    ...priorityOrder.filter((b) => brands.includes(b)),
    ...brands.filter((b) => b !== "Assorted" && !priorityOrder.includes(b)),
  ];

  return (
    <div className="mt-10 border-t border-line pt-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-muted">
          <span className="h-[2px] w-4 bg-brand" />
          Branded Stock
        </span>
        <span className="text-xs text-muted">Click any brand to filter catalog</span>
      </div>

      <div
        className="group relative mt-4 overflow-hidden mask-fade-x"
        aria-label="Stocked hardware brands"
      >
        <div className="flex w-max py-1 animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          <div className="flex shrink-0 gap-3 pr-3">
            {ordered.map((brand) => (
              <BrandTile key={`a-${brand}`} brand={brand} />
            ))}
          </div>
          <div className="flex shrink-0 gap-3 pr-3" aria-hidden="true">
            {ordered.map((brand) => (
              <BrandTile key={`b-${brand}`} brand={brand} duplicate />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
