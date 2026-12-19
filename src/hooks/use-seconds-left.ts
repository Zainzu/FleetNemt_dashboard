import { useEffect, useState } from "react";

/** Seconds until `until` (ms timestamp), ticking once a second, stopping at 0. */
export function useSecondsLeft(until: number) {
  const [now, setNow] = useState(() => Date.now());
  const left = Math.max(0, Math.ceil((until - now) / 1000));
  const running = left > 0;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [running]);

  return left;
}
