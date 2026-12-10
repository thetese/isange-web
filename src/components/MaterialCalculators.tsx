"use client";

import React, { useState } from "react";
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
  { slug: "cimerwa-portland-cement-32-5r-50kg", label: "CIMERWA SURECEM 32.5N (50kg)" },
  { slug: "cimerwa-surebuild-42-5n-50kg", label: "CIMERWA SUREBUILD 42.5N (50kg)" },
  { slug: "prime-rutare-32-5n-50kg", label: "Prime Rutare 32.5N (50kg)" },
  { slug: "high-strength-structural-cement-42-5n-50kg", label: "Prime Ramba 42.5N (50kg)" },
  { slug: "anjia-cem-ii-32-5n-50kg", label: "Anjia CEM II/B-M 32.5N (50kg)" },
  { slug: "anjia-cem-ii-42-5n-50kg", label: "Anjia CEM II/A-M 42.5N (50kg)" },
  { slug: "hima-multipurpose-32-5n-50kg", label: "Hima Multipurpose 32.5N (50kg)" },
  { slug: "simba-cement-32-5r-50kg", label: "Simba Cement 32.5R (50kg)" },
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

  function sendToQuote(summary: string) {
    router.push(`/quote?calc=${encodeURIComponent(summary)}`);
  }

  function handleAddProduct(slug: string, qty: number) {
    const product = getProductBySlug(slug);
    if (product && qty > 0) {
      addItem(product.id, Math.ceil(qty));
    }
  }

  return (
    <div className="mt-8">
      {/* Tab Strip */}
      <div
        role="tablist"
        aria-label="Material calculators"
        className="flex w-full gap-1 overflow-x-auto scrollbar-none rounded-full bg-concrete p-1 ring-1 ring-line sm:inline-flex sm:w-auto"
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
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 font-display text-sm font-semibold tracking-tight whitespace-nowrap transition-all duration-200 sm:px-5 ${
                isSelected
                  ? "bg-ink text-white shadow-soft"
                  : "text-muted hover:bg-white/70 hover:text-ink"
              }`}
            >
              <Calculator className={`h-4 w-4 ${isSelected ? "text-brand-bright" : "text-muted"}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Calculator Panel */}
      <div className="card mt-5 overflow-hidden rounded-3xl shadow-lift">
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
              <p className="mt-5 rounded-xl bg-concrete px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                Includes 1.54× dry-volume factor and 5% site wastage (50 kg cement bag ≈ 0.0347 m³).
              </p>
            </div>

            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-ink p-5 text-white sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
              />
              {concreteValid ? (
                <>
                  <div>
                    <p className="eyebrow text-white/75">
                      <span className="h-2 w-2 rounded-full bg-brand" />
                      Estimated Quantities
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Wet Volume</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {wetVol.toFixed(2)} m³
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Cement (50kg)</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {cementBags} bags
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">River Sand</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {sandM3.toFixed(2)} m³
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Aggregate</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {aggregateM3.toFixed(2)} m³
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleAddProduct(selectedCement.slug, cementBags)}
                      className="btn btn-outline-light h-auto min-h-12 w-full py-3 text-center leading-snug whitespace-normal"
                    >
                      <Plus className="h-4 w-4 text-brand-bright" />
                      Add {cementBags} × {selectedCement.label.split(" (")[0]} to Quote List
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        sendToQuote(
                          `[Calculator] Concrete ${lenVal}×${widVal} m × ${thickVal} mm, mix ${mixKey} → ${wetVol.toFixed(2)} m³: ${cementBags} bags ${selectedCement.label}, ${sandM3.toFixed(2)} m³ sand, ${aggregateM3.toFixed(2)} m³ aggregate`,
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
              <p className="mt-5 rounded-xl bg-concrete px-3.5 py-2.5 text-xs leading-relaxed text-muted">BS 4449 nominal mass (d²/162)</p>
            </div>

            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-ink p-5 text-white sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
              />
              {rebarValid ? (
                <>
                  <div>
                    <p className="eyebrow text-white/75">
                      <span className="h-2 w-2 rounded-full bg-brand" />
                      Rebar Mass &amp; Tonnage
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Mass / Metre</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {rebarKgPerM.toFixed(2)} kg/m
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Weight / Bar</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {rebarPerBar.toFixed(2)} kg
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Total Weight</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {rebarTotalKg.toFixed(2)} kg
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Metric Tonnes</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {rebarTonnes.toFixed(3)} t
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 font-mono text-xs text-white/75">
                      Est. binding wire (~1.2%): ~{bindingWireKg.toFixed(2)} kg
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {rebarDiameter === 12 && rebarLength === 12 ? (
                      <button
                        type="button"
                        onClick={() => handleAddProduct("deformed-steel-rebar-y12-12m", rebarCount)}
                        className="btn btn-outline-light h-auto min-h-12 w-full py-3 text-center leading-snug whitespace-normal"
                      >
                        <Plus className="h-4 w-4 text-brand-bright" />
                        Add {Math.ceil(rebarCount)} × Y12 12 m bars to Quote List
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() =>
                        sendToQuote(
                          `[Calculator] Rebar D${rebarDiameter} × ${rebarLength} m × ${rebarCount} bars ≈ ${rebarTotalKg.toFixed(2)} kg (${rebarTonnes.toFixed(3)} t) + ~${bindingWireKg.toFixed(2)} kg binding wire`,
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
              <p className="mt-5 rounded-xl bg-concrete px-3.5 py-2.5 text-xs leading-relaxed text-muted">EN 10219 approx., steel 7.85 g/cm³</p>
            </div>

            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-ink p-5 text-white sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
              />
              {hollowValid ? (
                <>
                  <div>
                    <p className="eyebrow text-white/75">
                      <span className="h-2 w-2 rounded-full bg-brand" />
                      Section Weight &amp; Tonnage
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Mass / Metre</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {hollowKgPerM.toFixed(2)} kg/m
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Weight / Bar</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {hollowPerBar.toFixed(2)} kg
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Total Weight</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {hollowTotalKg.toFixed(2)} kg
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">Metric Tonnes</p>
                        <p className="mt-1 font-display text-xl font-bold tracking-tight tabular-nums text-white sm:text-2xl">
                          {hollowTonnes.toFixed(3)} t
                        </p>
                      </div>
                    </div>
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
                        className="btn btn-outline-light h-auto min-h-12 w-full py-3 text-center leading-snug whitespace-normal"
                      >
                        <Plus className="h-4 w-4 text-brand-bright" />
                        Add {Math.ceil(hollowCount)} × SHS 40×40×2mm (6 m) to Quote List
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() =>
                        sendToQuote(
                          `[Calculator] ${hollowProfile} ${activeHollowSize.label} × ${hollowThickness.toFixed(1)} mm × ${hollowLength} m × ${hollowCount} bars ≈ ${hollowTotalKg.toFixed(2)} kg (${hollowTonnes.toFixed(3)} t)`,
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
