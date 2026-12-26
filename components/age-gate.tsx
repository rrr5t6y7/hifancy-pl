"use client";

import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";
import type { Locale } from "@/lib/site";
import { getCopy } from "@/lib/i18n";

const STORAGE_KEY = "hifancy-pl-age-ok";

export function AgeGate({ locale }: { locale: Locale }) {
  const t = getCopy(locale).ageGate;
  const [state, setState] = useState<"loading" | "ask" | "ok" | "denied">("loading");

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate age verification from localStorage after mount
      setState(window.localStorage.getItem(STORAGE_KEY) === "1" ? "ok" : "ask");
    } catch {
      setState("ask");
    }
  }, []);

  useEffect(() => {
    if (state === "ask" || state === "denied") {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
    return undefined;
  }, [state]);

  if (state === "loading" || state === "ok") return null;

  const accept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    setState("ok");
  };

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-labelledby="age-gate-title">
      <div className="age-card rise-in">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-violet-500/40 bg-violet-500/10 text-violet-300">
          <ShieldAlert size={26} strokeWidth={1.6} />
        </div>
        {state === "denied" ? (
          <>
            <h2 id="age-gate-title" className="display mt-5 text-xl font-semibold uppercase">
              {t.deniedTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{t.deniedBody}</p>
          </>
        ) : (
          <>
            <h2 id="age-gate-title" className="display mt-5 text-xl font-semibold uppercase">
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{t.body}</p>
            <div className="mt-7 grid gap-3">
              <button type="button" className="btn-primary w-full" onClick={accept}>
                {t.yes}
              </button>
              <button type="button" className="btn-secondary w-full" onClick={() => setState("denied")}>
                {t.no}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
