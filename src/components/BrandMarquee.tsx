import React from "react";
import Image from "next/image";
import Link from "next/link";

interface BrandLogo {
  brand: string;
  logo: string;
  width: number;
  height: number;
  heightClass: string;
}

const BRAND_LOGOS: BrandLogo[] = [
  {
    brand: "CIMERWA",
    logo: "/images/brands/cimerwa.png",
    width: 195,
    height: 140,
    heightClass: "h-10",
  },
  {
    brand: "Hima Cement",
    logo: "/images/brands/hima.png",
    width: 219,
    height: 120,
    heightClass: "h-9",
  },
  {
    brand: "Simba Cement",
    logo: "/images/brands/simba.png",
    width: 340,
    height: 105,
    heightClass: "h-8",
  },
  {
    brand: "Twiga Cement",
    logo: "/images/brands/twiga.png",
    width: 301,
    height: 140,
    heightClass: "h-9",
  },
  {
    brand: "Sika",
    logo: "/images/brands/sika.png",
    width: 161,
    height: 140,
    heightClass: "h-10",
  },
  {
    brand: "Knauf",
    logo: "/images/brands/knauf.svg",
    width: 1024,
    height: 509,
    heightClass: "h-9",
  },
  {
    brand: "Powerfix",
    logo: "/images/brands/powerfix.png",
    width: 335,
    height: 140,
    heightClass: "h-9",
  },
  {
    brand: "Bosch Pro",
    logo: "/images/brands/bosch.svg",
    width: 433,
    height: 97,
    heightClass: "h-6",
  },
  {
    brand: "Makita",
    logo: "/images/brands/makita.svg",
    width: 815,
    height: 287,
    heightClass: "h-8",
  },
  {
    brand: "Total Tools",
    logo: "/images/brands/total-tools.png",
    width: 320,
    height: 100,
    heightClass: "h-8",
  },
  {
    brand: "Ingco Pro",
    logo: "/images/brands/ingco.png",
    width: 306,
    height: 113,
    heightClass: "h-8",
  },
  {
    brand: "Stanley",
    logo: "/images/brands/stanley.svg",
    width: 189,
    height: 92,
    heightClass: "h-9",
  },
  {
    brand: "Schneider",
    logo: "/images/brands/schneider.svg",
    width: 189,
    height: 57,
    heightClass: "h-8",
  },
  {
    brand: "Legrand",
    logo: "/images/brands/legrand.svg",
    width: 250,
    height: 62,
    heightClass: "h-6",
  },
  {
    brand: "Philips",
    logo: "/images/brands/philips.svg",
    width: 800,
    height: 160,
    heightClass: "h-6",
  },
  {
    brand: "Grohe",
    logo: "/images/brands/grohe.svg",
    width: 240,
    height: 145,
    heightClass: "h-10",
  },
  {
    brand: "Aquatherm",
    logo: "/images/brands/aquatherm.png",
    width: 199,
    height: 140,
    heightClass: "h-10",
  },
  {
    brand: "Crown",
    logo: "/images/brands/crown.png",
    width: 280,
    height: 140,
    heightClass: "h-9",
  },
  {
    brand: "Safintra",
    logo: "/images/brands/safintra.png",
    width: 103,
    height: 42,
    heightClass: "h-8",
  },
  {
    brand: "Delta Plus",
    logo: "/images/brands/deltaplus.png",
    width: 198,
    height: 140,
    heightClass: "h-10",
  },
];

function BrandTile({ item, duplicate = false }: { item: BrandLogo; duplicate?: boolean }) {
  return (
    <Link
      href={`/catalog?brand=${encodeURIComponent(item.brand)}`}
      tabIndex={duplicate ? -1 : undefined}
      aria-label={`Filter catalog by ${item.brand}`}
      title={item.brand}
      className="group/tile flex h-16 min-w-[144px] shrink-0 items-center justify-center rounded-lg border border-line bg-white px-5 shadow-[0_1px_2px_rgb(0_21_61/0.04)] transition-all duration-150 hover:border-ink hover:shadow-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Image
        src={item.logo}
        alt={item.brand}
        width={item.width}
        height={item.height}
        loading="eager"
        className={`${item.heightClass} w-auto max-w-[128px] object-contain transition-transform duration-200 group-hover/tile:scale-[1.04]`}
      />
    </Link>
  );
}

interface BrandMarqueeProps {
  brands: string[];
}

export function BrandMarquee({ brands }: BrandMarqueeProps) {
  const activeBrands = BRAND_LOGOS.filter((item) => brands.includes(item.brand));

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
          <div className="flex shrink-0 gap-3.5 pr-3.5">
            {activeBrands.map((item) => (
              <BrandTile key={`a-${item.brand}`} item={item} />
            ))}
          </div>
          <div className="flex shrink-0 gap-3.5 pr-3.5" aria-hidden="true">
            {activeBrands.map((item) => (
              <BrandTile key={`b-${item.brand}`} item={item} duplicate />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
