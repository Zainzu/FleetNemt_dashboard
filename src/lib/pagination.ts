/** Page buttons to show, e.g. [1, "…", 4, 5, 6, "…", 12]. */
export function getPageItems(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);

  return sorted.flatMap((page, i) => (i > 0 && page - sorted[i - 1] > 1 ? ["…" as const, page] : [page]));
}
