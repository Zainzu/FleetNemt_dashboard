"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ON_TIME_BY_MONTH } from "./sample-data";

const MIN = 80;
const MAX = 95;
const LAST = ON_TIME_BY_MONTH.length - 1;
// Middle of each month's column, and height, both in percent of the plot.
const POINTS = ON_TIME_BY_MONTH.map(({ value }, i) => ({ x: ((i + 0.5) / (LAST + 1)) * 100, y: 100 - ((value - MIN) / (MAX - MIN)) * 100 }));
const LINE = `M${POINTS.map(({ x, y }) => `${x} ${y}`).join("L")}`;

/** On-time share by month. Pointing at a month, or tabbing to it, shows its number; the last is always shown. */
export function OnTimeChart() {
  const [active, setActive] = useState(LAST);

  return (
    <figure>
      <figcaption className="text-xs text-muted-foreground">Trips on time by month</figcaption>
      <div className="relative mt-6 h-18">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="absolute inset-0 size-full border-b border-border">
          <path d={`${LINE}L${POINTS[LAST].x} 100L${POINTS[0].x} 100Z`} fill="var(--brand)" opacity="0.1" />
          <path d={LINE} fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {POINTS.map(({ x, y }, i) => (
          <span key={x} style={{ left: `${x}%`, top: `${y}%` }} className={cn("absolute size-2.5 -translate-1/2 rounded-full bg-brand ring-2 ring-white", i === active && "size-3")}>
            {i === active && <span className="absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 text-xs font-semibold text-foreground">{ON_TIME_BY_MONTH[i].value}%</span>}
          </span>
        ))}
        <div className="absolute inset-x-0 -top-6 -bottom-7 flex" onPointerLeave={() => setActive(LAST)}>
          {ON_TIME_BY_MONTH.map(({ month, value }, i) => (
            <button
              key={month}
              type="button"
              aria-label={`${month}: ${value}% on time`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="flex flex-1 items-end justify-center rounded-lg pb-1 text-xs text-foreground/80 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {month}
            </button>
          ))}
        </div>
      </div>
      <div className="h-7" />
    </figure>
  );
}
