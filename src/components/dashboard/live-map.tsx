"use client";

import { CarFront, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SampleTag } from "./panel";
import { MAP_VEHICLES } from "./sample-data";

const WIDTH = 580;
const HEIGHT = 330;
const ZOOMS = [1, 1.35, 1.8];

const PARKS = ["M150 118l62-22 34 38-28 46-58-10z", "M206 268l44-10 10 60-54 12z", "M516 168l64-12v60l-48 8z", "M0 108l34 14-8 34-26-8z", "M396 296l48-18 22 52h-60z", "M456 60l44 14 6 44-40-4z"];
const MAIN_ROADS = ["M0 176C130 128 260 148 366 60S470 14 580 24", "M352-10C396 80 372 220 330 340", "M-10 60C120 40 200 190 300 200S480 130 590 262", "M70 340C110 220 190 120 214-10"];
const ROUTE = "M312 82L136 100L62 142L94 206L206 242L302 212L364 192L472 248L490 142";

/** A drawn map with example vehicles. Click a vehicle for its details. */
export function LiveMap({ className }: { className?: string }) {
  const [zoom, setZoom] = useState(0);
  const [selectedId, setSelectedId] = useState(MAP_VEHICLES[0].id);
  const selected = MAP_VEHICLES.find((v) => v.id === selectedId) ?? MAP_VEHICLES[0];

  return (
    <section className={cn("relative isolate min-h-88 min-w-0 overflow-hidden rounded-2xl border border-border/70 bg-white shadow-sm", className)}>
      <div className="absolute inset-0 origin-center transition-transform duration-300" style={{ transform: `scale(${ZOOMS[zoom]})` }}>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden className="size-full">
          <defs>
            <pattern id="streets" width="46" height="38" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
              <path d="M0 0H46M0 19H46M0 0V38M17 0V19M31 19V38" stroke="white" strokeWidth="1.6" fill="none" />
            </pattern>
          </defs>
          <rect width={WIDTH} height={HEIGHT} fill="oklch(0.93 0.012 255)" />
          {PARKS.map((d) => (
            <path key={d} d={d} fill="oklch(0.9 0.06 155)" />
          ))}
          <rect width={WIDTH} height={HEIGHT} fill="url(#streets)" />
          {MAIN_ROADS.map((d, i) => (
            <path key={d} d={d} fill="none" stroke={i === 1 ? "oklch(0.92 0.07 90)" : "white"} strokeWidth="5" />
          ))}
          <path d={ROUTE} fill="none" stroke="var(--brand-strong)" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {MAP_VEHICLES.map(({ id, driver, x, y }) => (
          <button
            key={id}
            type="button"
            aria-label={`${driver}, vehicle ${id}`}
            aria-pressed={id === selected.id}
            onClick={() => setSelectedId(id)}
            style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
            className={cn(
              "absolute flex h-8 w-11 -translate-1/2 items-center justify-center rounded-full shadow-md ring-2 ring-white outline-none focus-visible:ring-ring",
              id === selected.id ? "bg-brand-strong text-white" : "bg-white text-primary",
            )}
          >
            <CarFront className="size-5" />
          </button>
        ))}
      </div>

      <div className="absolute inset-x-0 top-0 flex items-center gap-3 bg-white/85 px-5 py-3.5 backdrop-blur-xs">
        <h2 className="text-lg font-bold tracking-tight">Live Fleet Tracking</h2>
        <SampleTag className="ml-auto" />
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white p-3 pr-5 shadow-lg" aria-live="polite">
        <span className="flex size-11 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">
          {selected.driver.split(" ").map((part) => part[0])}
        </span>
        <div className="text-xs leading-relaxed">
          <p className="flex items-center gap-2 text-sm font-semibold">
            {selected.driver}
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[0.7rem] font-medium text-emerald-800">On Trip</span>
          </p>
          <p>
            {selected.id} · {selected.speed} km/h · ETA {selected.eta}
          </p>
        </div>
      </div>

      <div className="absolute right-4 bottom-4 grid gap-1.5">
        <ZoomButton label="Zoom in" disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom(zoom + 1)}>
          <Plus />
        </ZoomButton>
        <ZoomButton label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}>
          <Minus />
        </ZoomButton>
      </div>
    </section>
  );
}

function ZoomButton({ label, ...props }: { label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-lg bg-white shadow-md outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:text-muted-foreground/50 [&_svg]:size-4"
      {...props}
    />
  );
}
