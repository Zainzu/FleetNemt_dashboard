/** The template's blue wave in the bottom right corner. The parent needs `relative`. */
export function CornerSwoosh({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 200" preserveAspectRatio="none" aria-hidden className={className}>
      <path d="M0 200C240 180 420 100 520 0v200Z" fill="var(--brand)" opacity="0.35" />
      <path d="M50 200C270 190 440 125 520 40v160Z" fill="var(--brand)" />
      <path d="M130 200C310 195 455 150 520 85v115Z" fill="var(--primary)" />
    </svg>
  );
}
