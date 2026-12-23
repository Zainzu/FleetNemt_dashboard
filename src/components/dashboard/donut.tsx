"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const RADIUS = 40;
const LENGTH = 2 * Math.PI * RADIUS;
const GAP = 1.5; // white space between two parts

interface DonutProps {
  parts: { label: string; value: number; color: string }[];
  value: string; // shown in the middle until a part is pointed at
  label: string;
  className?: string;
}

/** Ring chart. Pointing at a part shows its number in the middle; the legend beside it lists them all. */
export function Donut({ parts, value, label, className }: DonutProps) {
  const [active, setActive] = useState<number | null>(null);
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const arcs = parts.map((part, i) => ({
    ...part,
    length: (part.value / total) * LENGTH,
    start: (parts.slice(0, i).reduce((sum, p) => sum + p.value, 0) / total) * LENGTH,
  }));
  const shown = active === null ? { value, label } : { value: parts[active].value.toLocaleString("en-US"), label: parts[active].label };

  return (
    <div className={cn("relative aspect-square", className)}>
      <svg viewBox="0 0 100 100" role="img" aria-label={parts.map((p) => `${p.label}: ${p.value}`).join(", ")} className="size-full -rotate-90">
        {arcs.map((arc, i) => arc.value > 0 && (
          <circle
            key={arc.label}
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke={arc.color}
            strokeWidth={active === i ? 15 : 13}
            strokeDasharray={`${Math.max(arc.length - GAP, 0.5)} ${LENGTH}`}
            strokeDashoffset={-arc.start}
            className="transition-[stroke-width]"
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[22%] text-center">
        <span className="text-2xl font-bold text-foreground">{shown.value}</span>
        <span className="text-xs leading-tight text-foreground/80">{shown.label}</span>
      </div>
    </div>
  );
}
