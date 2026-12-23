import Image from "next/image";
import { CornerSwoosh } from "@/components/brand/swoosh";
import { AuthIntro, type AuthPortal } from "./auth-intro";

/** Photo and headline on the left, a white card with the form on the right: every page before the dashboard. */
export function AuthShell({ portal = "company", children }: { portal?: AuthPortal; children: React.ReactNode }) {
  return (
    <main className="relative isolate flex-1">
      <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-canvas">
        <div className="absolute inset-y-0 left-0 hidden w-[58%] lg:block">
          <Image src="/brand/auth-road.webp" alt="" fill priority sizes="58vw" className="object-cover object-bottom" />
        </div>
        <svg viewBox="0 0 1536 1024" preserveAspectRatio="none" className="absolute inset-0 hidden size-full lg:block">
          <defs>
            <linearGradient id="wave" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="var(--brand)" stopOpacity="0.75" />
              <stop offset="1" stopColor="var(--brand)" />
            </linearGradient>
            <linearGradient id="wave-dark" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="var(--primary)" />
              <stop offset="1" stopColor="var(--brand-strong)" />
            </linearGradient>
          </defs>
          <path d="M594 0C690 160 740 390 846 640C800 470 740 200 676 0Z" fill="url(#wave)" />
          <path d="M862 0C770 230 762 440 848 660V1024H900V0Z" fill="var(--canvas)" />
          <path d="M676 0C725 170 780 420 848 660C785 450 790 220 862 0Z" fill="url(#wave-dark)" />
          <path d="M812 0C755 240 765 430 848 660C785 450 790 220 862 0Z" fill="var(--brand)" />
        </svg>
        <CornerSwoosh className="absolute right-0 bottom-0 h-[20svh] w-[70vw] lg:w-[34vw]" />
      </div>

      <div className="grid min-h-svh lg:grid-cols-[54fr_46fr]">
        <section className="sticky top-0 hidden h-svh pt-[4svh] pl-[5.5vw] lg:block">
          <AuthIntro portal={portal} />
        </section>
        <section className="flex items-center justify-center px-4 py-6 sm:px-8 lg:pl-4">
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] bg-white px-6 py-8 shadow-2xl shadow-blue-950/15 ring-1 ring-border/60 sm:px-12 sm:py-10">
            <div className="pointer-events-none absolute top-14 right-0 h-18 w-28 bg-[radial-gradient(var(--color-brand)_1.5px,transparent_1.5px)] bg-size-[14px_14px] opacity-20" />
            <div className="relative">{children}</div>
          </div>
        </section>
      </div>
    </main>
  );
}
