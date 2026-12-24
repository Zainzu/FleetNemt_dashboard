"use client";

import { Loader2, LogOut, ShieldAlert } from "lucide-react";
import { useEffect } from "react";
import { useExitImpersonation } from "@/hooks/impersonation/use-exit-impersonation";
import { useSecondsLeft } from "@/hooks/use-seconds-left";
import { useAuthStore } from "@/store/auth-store";
import type { User } from "@/types/auth";

const TITLE_MARK = "⚠ Impersonating · ";

/**
 * Bar and frame shown on every page while impersonating. globals.css moves the page down below it.
 * Removing it in the browser changes nothing: the limits are in the API.
 */
export function ImpersonationBanner({ user, endsAt }: { user: User; endsAt: number }) {
  const secondsLeft = useSecondsLeft(endsAt);
  const setOver = useAuthStore((s) => s.setImpersonationOver);
  const { mutate: exit, isPending, isSuccess } = useExitImpersonation();
  const time = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;

  useEffect(() => {
    if (secondsLeft === 0) setOver();
  }, [secondsLeft, setOver]);

  // Every page sets its own title, so mark it again whenever it changes.
  useEffect(() => {
    const mark = () => {
      if (!document.title.startsWith(TITLE_MARK)) document.title = TITLE_MARK + document.title;
    };
    mark();
    const observer = new MutationObserver(mark);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      document.title = document.title.replace(TITLE_MARK, "");
    };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-60 border-4 border-red-700" />
      <section
        data-impersonation-banner
        aria-label="Impersonation"
        className="fixed inset-x-0 top-0 z-60 flex h-(--impersonation-bar) items-center gap-3 bg-red-700 px-4 text-white md:px-6"
      >
        <ShieldAlert className="size-5 shrink-0" />
        <div className="min-w-0 flex-1 text-sm leading-tight">
          <p className="line-clamp-3 text-[0.8125rem] font-semibold break-words sm:line-clamp-2 sm:text-sm" title={user.company?.name}>You are currently impersonating {user.company?.name}.</p>
          <p className="mt-0.5 truncate text-xs text-white/90">
            Signed in as {user.firstName} {user.lastName}
            <span className="hidden sm:inline"> ({user.email}), Super Admin</span>
          </p>
        </div>
        <span className="shrink-0 text-sm tabular-nums">
          <span className="sr-only">Time left: </span>
          {time}
          <span className="hidden sm:inline"> left</span>
        </span>
        <button
          type="button"
          disabled={isPending || isSuccess}
          onClick={() => exit()}
          className="flex h-9 shrink-0 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-red-700 outline-none hover:bg-red-50 focus-visible:ring-3 focus-visible:ring-white/70 disabled:opacity-70"
        >
          {isPending ? <Loader2 className="size-4 animate-spin" /> : <LogOut className="size-4" />}
          <span>
            Exit<span className="sr-only sm:not-sr-only"> Impersonation</span>
          </span>
        </button>
      </section>
    </>
  );
}
