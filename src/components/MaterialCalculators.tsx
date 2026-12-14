"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calculator, Plus } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { useQuoteCart } from "@/context/QuoteCartContext";

type CalculatorTab = "concrete" | "rebar" | "hollow";
type MixKey = "1:1.5:3" | "1:2:4" | "1:3:6";
type HollowProfile = "SHS" | "RHS" | "CHS";

const CONCRETE_MIXES: Record<
  MixKey,
  { label: string; c: number; s: number; a: number }
> = {
  "1:1.5:3": { label: "1:1.5:3 — C25 columns & beams", c: 1, s: 1.5, a: 3 },
  "1:2:4": { label: "1:2:4 — C20 slabs & foundations", c: 1, s: 2, a: 4 },
  "1:3:6": { label: "1:3:6 — C15 blinding & floors", c: 1, s: 3, a: 6 },
};

const CEMENT_OPTIONS = [
  { slug: "cimerwa-portland-cement-32-5r-50kg", label: "CIMERWA SURECEM 32.5N — Sima 32.5 (50kg)" },
  { slug: "cimerwa-surebuild-42-5n-50kg", label: "CIMERWA SUREBUILD 42.5N — Sima Béton / Dalle (50kg)" },
  { slug: "prime-rutare-32-5n-50kg", label: "Prime Rutare 32.5N — Sima ya Prime 32.5 (50kg)" },
  { slug: "high-strength-structural-cement-42-5n-50kg", label: "Prime Ramba 42.5N — Sima Béton / Dalle (50kg)" },
  { slug: "anjia-cem-ii-32-5n-50kg", label: "Anjia 32.5N — Sima ya Anjia 32.5 (50kg)" },
  { slug: "anjia-cem-ii-42-5n-50kg", label: "Anjia 42.5N — Sima Béton / Dalle (50kg)" },
  { slug: "twiga-cement-plus-32-5n-50kg", label: "Twiga Cement PLUS+ 32.5R — Sima ya Twiga (50kg)" },
  { slug: "hima-multipurpose-32-5n-50kg", label: "Hima Multipurpose 32.5N — Sima ya Hima (50kg)" },
  { slug: "simba-cement-32-5r-50kg", label: "Simba 32.5R — Sima ya Simba (50kg)" },
] as const;

const REBAR_DIAMETERS = [8, 10, 12, 14, 16, 20, 25, 32] as const;
const REBAR_LENGTHS = [12, 6, 4, 3] as const;

const HOLLOW_SIZES: Record<
  HollowProfile,
  Array<{ key: string; label: string; b: number; h: number; d?: number }>
> = {
  SHS: [
    { key: "20x20", label: "20 × 20 mm", b: 20, h: 20 },
    { key: "25x25", label: "25 × 25 mm", b: 25, h: 25 },
    { key: "40x40", label: "40 × 40 mm", b: 40, h: 40 },
    { key: "50x50", label: "50 × 50 mm", b: 50, h: 50 },
    { key: "60x60", label: "60 × 60 mm", b: 60, h: 60 },
    { key: "80x80", label: "80 × 80 mm", b: 80, h: 80 },
    { key: "100x100", label: "100 × 100 mm", b: 100, h: 100 },
  ],
  RHS: [
    { key: "40x20", label: "40 × 20 mm", b: 40, h: 20 },
    { key: "50x25", label: "50 × 25 mm", b: 50, h: 25 },
    { key: "60x40", label: "60 × 40 mm", b: 60, h: 40 },
    { key: "80x40", label: "80 × 40 mm", b: 80, h: 40 },
    { key: "100x50", label: "100 × 50 mm", b: 100, h: 50 },
  ],
  CHS: [
    { key: "21.3", label: "21.3 mm OD (1/2\" NB)", b: 0, h: 0, d: 21.3 },
    { key: "26.9", label: "26.9 mm OD (3/4\" NB)", b: 0, h: 0, d: 26.9 },
    { key: "33.7", label: "33.7 mm OD (1\" NB)", b: 0, h: 0, d: 33.7 },
    { key: "42.4", label: "42.4 mm OD (1¼\" NB)", b: 0, h: 0, d: 42.4 },
    { key: "48.3", label: "48.3 mm OD (1½\" NB)", b: 0, h: 0, d: 48.3 },
    { key: "60.3", label: "60.3 mm OD (2\" NB)", b: 0, h: 0, d: 60.3 },
    { key: "76.1", label: "76.1 mm OD (2½\" NB)", b: 0, h: 0, d: 76.1 },
  ],
};

const HOLLOW_THICKNESSES = [1.2, 1.5, 2.0, 2.5, 3.0, 4.0] as const;

export function MaterialCalculators() {
  const router = useRouter();
  const { addItem } = useQuoteCart();
  const addedInSessionRef = useRef<Set<string>>(new Set());

  const [activeTab, setActiveTab] = useState<CalculatorTab>("concrete");

  // Concrete & Cement state
  const [lengthM, setLengthM] = useState("5");
  const [widthM, setWidthM] = useState("4");
  const [thicknessMm, setThicknessMm] = useState("150");
  const [mixKey, setMixKey] = useState<MixKey>("1:2:4");
  const [cementSlug, setCementSlug] = useState<string>(CEMENT_OPTIONS[0].slug);

  // Rebar Weight state
  const [rebarDiameter, setRebarDiameter] = useState<number>(12);
  const [rebarLength, setRebarLength] = useState<number>(12);
  const [rebarBars, setRebarBars] = useState("10");

  // Hollow Sections state
  const [hollowProfile, setHollowProfile] = useState<HollowProfile>("SHS");
  const [hollowSizeKey, setHollowSizeKey] = useState("40x40");
  const [hollowThickness, setHollowThickness] = useState<number>(2.0);
  const [hollowLength, setHollowLength] = useState<number>(6);
  const [hollowQty, setHollowQty] = useState("10");

  // Derived Concrete values
  const lenVal = Number(lengthM) || 0;
  const widVal = Number(widthM) || 0;
  const thickVal = Number(thicknessMm) || 0;
  const concreteValid = lenVal > 0 && widVal > 0 && thickVal > 0;
  const mix = CONCRETE_MIXES[mixKey];
  const wetVol = concreteValid ? lenVal * widVal * (thickVal / 1000) : 0;
  const dryVol = wetVol * 1.54;
  const partSum = mix.c + mix.s + mix.a;
  const cementBags = concreteValid
    ? Math.ceil(((dryVol * (mix.c / partSum)) / 0.0347) * 1.05)
    : 0;
  const sandM3 = concreteValid ? dryVol * (mix.s / partSum) * 1.05 : 0;
  const aggregateM3 = concreteValid ? dryVol * (mix.a / partSum) * 1.05 : 0;
  const selectedCement =
    CEMENT_OPTIONS.find((option) => option.slug === cementSlug) ?? CEMENT_OPTIONS[0];

  // Derived Rebar values
  const rebarCount = Number(rebarBars) || 0;
  const rebarValid = rebarCount > 0;
  const rebarKgPerM = (rebarDiameter * rebarDiameter) / 162;
  const rebarPerBar = rebarKgPerM * rebarLength;
  const rebarTotalKg = rebarValid ? rebarPerBar * rebarCount : 0;
  const rebarTonnes = rebarTotalKg / 1000;
  const bindingWireKg = rebarTotalKg * 0.012;

  // Derived Hollow Section values
  const hollowCount = Number(hollowQty) || 0;
  const hollowValid = hollowCount > 0;
  const activeHollowSize =
    HOLLOW_SIZES[hollowProfile].find((item) => item.key === hollowSizeKey) ??
    HOLLOW_SIZES[hollowProfile][0];
  const hollowKgPerM =
    hollowProfile === "CHS"
      ? Math.PI * hollowThickness * ((activeHollowSize.d ?? 0) - hollowThickness) * 0.00785
      : 2 *
        hollowThickness *
        (activeHollowSize.b + activeHollowSize.h - 2 * hollowThickness) *
        0.00785;
  const hollowPerBar = hollowKgPerM * hollowLength;
  const hollowTotalKg = hollowValid ? hollowPerBar * hollowCount : 0;
  const hollowTonnes = hollowTotalKg / 1000;

  function handleProfileChange(nextProfile: HollowProfile) {
    setHollowProfile(nextProfile);
    setHollowSizeKey(HOLLOW_SIZES[nextProfile][0].key);
  }

  function handleAddProduct(slug: string, qty: number) {
    const product = getProductBySlug(slug);
    const wholeQty = Math.ceil(qty);
    if (product && wholeQty > 0) {
      addItem(product.id, wholeQty);
      addedInSessionRef.current.add(`${slug}:${wholeQty}`);
    }
  }

  function sendToQuote(
    summary: string,
    options?: {
      productSlug?: string;
      productQty?: number;
      boqLines?: Array<{ description: string; quantity: string }>;
    },
  ) {
    if (options?.productSlug && options.productQty && options.productQty > 0) {
      const wholeQty = Math.ceil(options.productQty);
      const key = `${options.productSlug}:${wholeQty}`;
      if (!addedInSessionRef.current.has(key)) {
        handleAddProduct(options.productSlug, wholeQty);
      }
    }

    const params = new URLSearchParams();
    params.set("calc", summary);
    if (options?.boqLines && options.boqLines.length > 0) {
      const encodedBoq = options.boqLines
        .map((line) => `${line.description.replace(/[|;]/g, " ")}|${line.quantity.replace(/[|;]/g, " ")}`)
        .join(";;");
      params.set("boq", encodedBoq);
    }
    router.push(`/quote?${params.toString()}`);
  }

  return (
    <div className="mt-8">
      {/* Structured Tab Strip */}
      <div
        role="tablist"
        aria-label="Material calculators"
        className="flex gap-2 overflow-x-auto scrollbar-none border-b border-line"
      >
        {(
          [
            { id: "concrete", label: "Concrete & Cement" },
            { id: "rebar", label: "Rebar Weight" },
            { id: "hollow", label: "Hollow Sections" },
          ] as const
        ).map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 font-display text-sm font-semibold whitespace-nowrap transition-colors ${
                isSelected
                  ? "border-brand text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <Calculator className={`h-4 w-4 ${isSelected ? "text-brand" : "text-muted"}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Calculator Panel */}
      <div className="mt-5 overflow-hidden rounded-lg border border-line bg-white shadow-subtle">
        {activeTab === "concrete" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="calc-length" className="label">
                    Length (m)
                  </label>
                  <input
                    id="calc-length"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.1"
                    value={lengthM}
                    onChange={(e) => setLengthM(e.target.value)}
                    className="input mt-1.5 font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="calc-width" className="label">
                    Width (m)
                  </label>
                  <input
                    id="calc-width"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.1"
                    value={widthM}
                    onChange={(e) => setWidthM(e.target.value)}
                    className="input mt-1.5 font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="calc-thickness" className="label">
                    Thickness (mm)
                  </label>
                  <input
                    id="calc-thickness"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="10"
                    value={thicknessMm}
                    onChange={(e) => setThicknessMm(e.target.value)}
                    className="input mt-1.5 font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="calc-mix" className="label">
                    Concrete Mix Ratio
                  </label>
                  <select
                    id="calc-mix"
                    value={mixKey}
                    onChange={(e) => setMixKey(e.target.value as MixKey)}
                    className="input mt-1.5"
                  >
                    {(Object.keys(CONCRETE_MIXES) as MixKey[]).map((key) => (
                      <option key={key} value={key}>
                        {CONCRETE_MIXES[key].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="calc-cement-brand" className="label">
                    Preferred Cement Brand &amp; Grade
                  </label>
                  <select
                    id="calc-cement-brand"
                    value={cementSlug}
                    onChange={(e) => setCementSlug(e.target.value)}
                    className="input mt-1.5"
                  >
                    {CEMENT_OPTIONS.map((option) => (
                      <option key={option.slug} value={option.slug}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <p className="mt-5 border-t border-line pt-4 text-xs text-muted">
                Includes 1.54× dry-volume factor and 5% site wastage (50 kg cement bag ≈ 0.0347 m³).
              </p>
            </div>

            <div className="flex flex-col justify-between bg-ink p-5 text-white sm:p-7 lg:col-span-5">
              {concreteValid ? (
                <>
                  <div>
                    <p className="eyebrow text-white/60">Estimated Quantities</p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-5">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Wet Volume
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {wetVol.toFixed(2)} m³
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Cement (50kg)
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {cementBags} bags
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          River Sand
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {sandM3.toFixed(2)} m³
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Aggregate
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {aggregateM3.toFixed(2)} m³
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleAddProduct(selectedCement.slug, cementBags)}
                      className="btn btn-outline-light h-auto min-h-11 w-full py-2.5 text-center leading-snug whitespace-normal"
                    >
                      <Plus className="h-4 w-4 shrink-0" />
                      <span className="text-balance">Add {cementBags} × {selectedCement.label.split(" (")[0]} to Quote List</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        sendToQuote(
                          `[Calculator] Concrete ${lenVal}×${widVal} m × ${thickVal} mm, mix ${mixKey} → ${wetVol.toFixed(2)} m³: ${cementBags} bags ${selectedCement.label}, ${sandM3.toFixed(2)} m³ sand, ${aggregateM3.toFixed(2)} m³ aggregate`,
                          {
                            productSlug: selectedCement.slug,
                            productQty: cementBags,
                            boqLines: [
                              {
                                description: `River Sand (for Concrete ${lenVal}×${widVal}m × ${thickVal}mm, mix ${mixKey})`,
                                quantity: `${sandM3.toFixed(2)} m³`,
                              },
                              {
                                description: `Crushed Aggregate / Gravel (mix ${mixKey} concrete)`,
                                quantity: `${aggregateM3.toFixed(2)} m³`,
                              },
                            ],
                          },
                        )
                      }
                      className="btn btn-primary w-full"
                    >
                      Send calculation to Quote
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-white/70">
                  Enter length, width, and thickness greater than 0 to see estimates.
                </p>
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "rebar" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="rebar-diameter" className="label">
                    Bar Diameter
                  </label>
                  <select
                    id="rebar-diameter"
                    value={rebarDiameter}
                    onChange={(e) => setRebarDiameter(Number(e.target.value))}
                    className="input mt-1.5 font-mono"
                  >
                    {REBAR_DIAMETERS.map((d) => (
                      <option key={d} value={d}>
                        D{d} ({d} mm)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="rebar-length" className="label">
                    Bar Length
                  </label>
                  <select
                    id="rebar-length"
                    value={rebarLength}
                    onChange={(e) => setRebarLength(Number(e.target.value))}
                    className="input mt-1.5 font-mono"
                  >
                    {REBAR_LENGTHS.map((len) => (
                      <option key={len} value={len}>
                        {len} m {len === 12 ? "(Standard)" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="rebar-bars" className="label">
                    Number of Bars
                  </label>
                  <input
                    id="rebar-bars"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="1"
                    value={rebarBars}
                    onChange={(e) => setRebarBars(e.target.value)}
                    className="input mt-1.5 font-mono"
                  />
                </div>
              </div>
              <p className="mt-5 border-t border-line pt-4 text-xs text-muted">
                BS 4449 nominal mass calculation (d² / 162).
              </p>
            </div>

            <div className="flex flex-col justify-between bg-ink p-5 text-white sm:p-7 lg:col-span-5">
              {rebarValid ? (
                <>
                  <div>
                    <p className="eyebrow text-white/60">Rebar Mass &amp; Tonnage</p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-5">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Mass / Metre
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {rebarKgPerM.toFixed(2)} kg/m
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Weight / Bar
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {rebarPerBar.toFixed(2)} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Total Weight
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {rebarTotalKg.toFixed(2)} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Metric Tonnes
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {rebarTonnes.toFixed(3)} t
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-3 font-mono text-xs text-white/75">
                      Est. binding wire (~1.2%): ~{bindingWireKg.toFixed(2)} kg
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {rebarDiameter === 12 && rebarLength === 12 ? (
                      <button
                        type="button"
                        onClick={() => handleAddProduct("deformed-steel-rebar-y12-12m", rebarCount)}
                        className="btn btn-outline-light h-auto min-h-11 w-full py-2.5 text-center leading-snug whitespace-normal"
                      >
                        <Plus className="h-4 w-4 shrink-0" />
                        <span className="text-balance">Add {Math.ceil(rebarCount)} × Y12 12 m bars to Quote List</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        const isStockedY12 = rebarDiameter === 12 && rebarLength === 12;
                        sendToQuote(
                          `[Calculator] Rebar D${rebarDiameter} × ${rebarLength} m × ${rebarCount} bars ≈ ${rebarTotalKg.toFixed(2)} kg (${rebarTonnes.toFixed(3)} t) + ~${bindingWireKg.toFixed(2)} kg binding wire`,
                          {
                            productSlug: isStockedY12 ? "deformed-steel-rebar-y12-12m" : undefined,
                            productQty: isStockedY12 ? rebarCount : undefined,
                            boqLines: [
                              ...(!isStockedY12
                                ? [
                                    {
                                      description: `Deformed Steel Rebar D${rebarDiameter} (${rebarLength}m) — est. ${rebarTotalKg.toFixed(1)} kg`,
                                      quantity: `${Math.ceil(rebarCount)} bars`,
                                    },
                                  ]
                                : []),
                              {
                                description: `Binding Wire (for D${rebarDiameter} rebar)`,
                                quantity: `~${bindingWireKg.toFixed(2)} kg`,
                              },
                            ],
                          },
                        );
                      }}
                      className="btn btn-primary w-full"
                    >
                      Send calculation to Quote
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-white/70">
                  Enter a number of bars greater than 0 to calculate weight.
                </p>
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "hollow" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hollow-profile" className="label">
                    Profile Type
                  </label>
                  <select
                    id="hollow-profile"
                    value={hollowProfile}
                    onChange={(e) => handleProfileChange(e.target.value as HollowProfile)}
                    className="input mt-1.5"
                  >
                    <option value="SHS">SHS — Square Hollow Section</option>
                    <option value="RHS">RHS — Rectangular Hollow Section</option>
                    <option value="CHS">CHS — Round Hollow Section</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="hollow-size" className="label">
                    Section Size
                  </label>
                  <select
                    id="hollow-size"
                    value={activeHollowSize.key}
                    onChange={(e) => setHollowSizeKey(e.target.value)}
                    className="input mt-1.5 font-mono"
                  >
                    {HOLLOW_SIZES[hollowProfile].map((size) => (
                      <option key={size.key} value={size.key}>
                        {size.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="hollow-thickness" className="label">
                    Wall Thickness (mm)
                  </label>
                  <select
                    id="hollow-thickness"
                    value={hollowThickness}
                    onChange={(e) => setHollowThickness(Number(e.target.value))}
                    className="input mt-1.5 font-mono"
                  >
                    {HOLLOW_THICKNESSES.map((t) => (
                      <option key={t} value={t}>
                        {t.toFixed(1)} mm
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="hollow-length" className="label">
                    Bar Length
                  </label>
                  <select
                    id="hollow-length"
                    value={hollowLength}
                    onChange={(e) => setHollowLength(Number(e.target.value))}
                    className="input mt-1.5 font-mono"
                  >
                    <option value={6}>6 m (Standard stock)</option>
                    <option value={12}>12 m (Mill length)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="hollow-qty" className="label">
                    Quantity of Bars
                  </label>
                  <input
                    id="hollow-qty"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="1"
                    value={hollowQty}
                    onChange={(e) => setHollowQty(e.target.value)}
                    className="input mt-1.5 font-mono"
                  />
                </div>
              </div>
              <p className="mt-5 border-t border-line pt-4 text-xs text-muted">
                EN 10219 approx., structural steel density 7.85 g/cm³.
              </p>
            </div>

            <div className="flex flex-col justify-between bg-ink p-5 text-white sm:p-7 lg:col-span-5">
              {hollowValid ? (
                <>
                  <div>
                    <p className="eyebrow text-white/60">Section Weight &amp; Tonnage</p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-5">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Mass / Metre
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {hollowKgPerM.toFixed(2)} kg/m
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Weight / Bar
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {hollowPerBar.toFixed(2)} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Total Weight
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {hollowTotalKg.toFixed(2)} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                          Metric Tonnes
                        </dt>
                        <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                          {hollowTonnes.toFixed(3)} t
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {hollowProfile === "SHS" &&
                    activeHollowSize.key === "40x40" &&
                    hollowThickness === 2.0 &&
                    hollowLength === 6 ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleAddProduct(
                            "square-hollow-section-steel-tube-40x40x2mm-6m",
                            hollowCount,
                          )
                        }
                        className="btn btn-outline-light h-auto min-h-11 w-full py-2.5 text-center leading-snug whitespace-normal"
                      >
                        <Plus className="h-4 w-4 shrink-0" />
                        <span className="text-balance">Add {Math.ceil(hollowCount)} × SHS 40×40×2mm (6 m) to Quote List</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => {
                        const isStockedShs40 =
                          hollowProfile === "SHS" &&
                          activeHollowSize.key === "40x40" &&
                          hollowThickness === 2.0 &&
                          hollowLength === 6;
                        sendToQuote(
                          `[Calculator] ${hollowProfile} ${activeHollowSize.label} × ${hollowThickness.toFixed(1)} mm × ${hollowLength} m × ${hollowCount} bars ≈ ${hollowTotalKg.toFixed(2)} kg (${hollowTonnes.toFixed(3)} t)`,
                          {
                            productSlug: isStockedShs40
                              ? "square-hollow-section-steel-tube-40x40x2mm-6m"
                              : undefined,
                            productQty: isStockedShs40 ? hollowCount : undefined,
                            boqLines: !isStockedShs40
                              ? [
                                  {
                                    description: `${hollowProfile} Steel Tube ${activeHollowSize.label} × ${hollowThickness.toFixed(1)}mm (${hollowLength}m) — est. ${hollowTotalKg.toFixed(1)} kg`,
                                    quantity: `${Math.ceil(hollowCount)} bars`,
                                  },
                                ]
                              : [],
                          },
                        );
                      }}
                      className="btn btn-primary w-full"
                    >
                      Send calculation to Quote
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-white/70">
                  Enter a quantity greater than 0 to calculate section weight.
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
