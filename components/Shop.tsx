"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FIT_NOTE, formatLaunch, formatPrice, type SizeRecord } from "@/lib/sizes";

type Load = "loading" | "ready" | "error";

function todayString(): string {
  // Development only: ?now=YYYY-MM-DD lets you test the launched state.
  const override = new URLSearchParams(window.location.search).get("now");
  if (process.env.NODE_ENV !== "production" && override && /^\d{4}-\d{2}-\d{2}$/.test(override)) {
    return override;
  }
  return new Date().toLocaleDateString("en-CA");
}

// Size button styles. Selected draws its border inside the same box, so nothing moves.
const SIZE_BASE =
  "relative flex h-12 w-31 flex-none cursor-pointer snap-start items-center justify-center rounded-lg border whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1151ff]";

function sizeLook(status: SizeRecord["stock_status"], selected: boolean): string {
  const ring = selected ? "border-ink shadow-[inset_0_0_0_1px_#111]" : "";
  if (status === "sold_out") {
    // Looks disabled but can be chosen: the Buy button then becomes Notify me.
    return `sold-out-line text-[#6f6f6f] ${selected ? ring : "border-[#e1e1e1] hover:border-ink"}`;
  }
  return `bg-white text-ink ${selected ? ring : "border-[#cfcfcf] hover:border-ink"}`;
}

function statusWord(size: SizeRecord): string {
  if (size.stock_status === "low_stock") return "low stock";
  if (size.stock_status === "sold_out") return "sold out";
  return "";
}

export default function Shop({ launchDate, price }: { launchDate: string; price: number }) {
  const [load, setLoad] = useState<Load>("loading");
  const [sizes, setSizes] = useState<SizeRecord[]>([]);
  const [selectedSku, setSelectedSku] = useState<string | null>(null);
  const [notified, setNotified] = useState<string[]>([]);
  const [sheet, setSheet] = useState<"closed" | "form" | "done">("closed");
  const [toast, setToast] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const buyBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let cancelled = false;
    setLoad("loading");
    fetch(`/api/sizes${window.location.search}`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<SizeRecord[]>;
      })
      .then((data) => {
        if (cancelled) return;
        setSizes(data);
        setLoad("ready");
      })
      .catch(() => {
        if (!cancelled) setLoad("error");
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const closeSheet = useCallback(() => {
    setSheet("closed");
    buyBtn.current?.focus();
  }, []);

  useEffect(() => {
    if (sheet === "closed") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSheet();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet, closeSheet]);

  const selected = sizes.find((s) => s.sku === selectedSku) ?? null;
  const first = sizes[0];
  const launched = first ? todayString() >= launchDate : false;
  const comingText = `Coming ${formatLaunch(launchDate)}`;

  // Buy bar: line 1, an optional note after the price, and what the button does.
  let line1 = "Loading sizes";
  let note = "";
  let buyText = "Buy";
  let buyDisabled = true;
  let action: "scroll" | "notify" | "buy" = "scroll";
  if (load === "error") {
    line1 = "Sizes unavailable";
  } else if (load === "ready") {
    if (!selected) {
      line1 = "Select a size";
      if (launched) buyDisabled = false;
      else buyText = comingText;
    } else {
      line1 = `Size ${selected.size_label}`;
      if (selected.stock_status === "sold_out") {
        note = "Sold out";
        if (notified.includes(selected.sku)) {
          buyText = "We’ll email you";
        } else {
          buyText = "Notify me";
          buyDisabled = false;
          action = "notify";
        }
      } else {
        if (selected.stock_status === "low_stock") note = "Low stock";
        if (launched) {
          buyDisabled = false;
          action = "buy";
        } else {
          buyText = comingText;
        }
      }
    }
  }

  function onBuy() {
    if (action === "notify") {
      setSheet("form");
    } else if (action === "buy") {
      setToast(true);
    } else {
      const el = document.getElementById("size-picker");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <>
      <section
        id="size-picker"
        className={`p-4 shadow-[inset_0_1px_0_var(--color-line)] ${FIT_NOTE ? "h-[176px]" : "h-[120px]"}`}
        aria-labelledby="size-h"
      >
        <h2 id="size-h" className={`h-7 truncate text-xl font-bold ${FIT_NOTE ? "mb-2" : "mb-3"}`}>
          Select size
        </h2>
        {FIT_NOTE && <p className="mb-3 line-clamp-2 h-12">{FIT_NOTE}</p>}

        {/* The speed check tracks this wrapper's top edge: it exists from first paint, at a fixed 48px. */}
        <div data-testid="size-grid" className="h-12">
          {load === "loading" && (
            <div className="no-scrollbar -mx-4 flex h-12 snap-x snap-proximity scroll-px-4 gap-2 overflow-x-auto overflow-y-hidden px-4" aria-busy="true" aria-label="Loading sizes">
              {Array.from({ length: 26 }, (_, i) => (
                <div className="h-12 w-31 flex-none animate-pulse rounded-lg bg-ph motion-reduce:animate-none" key={i} />
              ))}
            </div>
          )}

          {load === "error" && (
            <div className="flex h-12 items-center justify-between gap-2 rounded-lg bg-ph pl-3" role="alert">
              <span>Sizes could not be loaded.</span>
              <button type="button" className="h-12 min-w-12 cursor-pointer whitespace-nowrap px-4 font-bold underline" onClick={() => setAttempt((n) => n + 1)}>
                Try again
              </button>
            </div>
          )}

          {load === "ready" && (
            <div className="no-scrollbar -mx-4 flex h-12 snap-x snap-proximity scroll-px-4 gap-2 overflow-x-auto overflow-y-hidden px-4" role="group" aria-labelledby="size-h">
              {sizes.map((s) => {
                const word = statusWord(s);
                const isSelected = s.sku === selectedSku;
                return (
                  <button
                    key={s.sku}
                    type="button"
                    className={`${SIZE_BASE} ${sizeLook(s.stock_status, isSelected)}`}
                    data-testid={s.stock_status === "sold_out" ? "size-button-sold-out" : "size-button"}
                  aria-pressed={isSelected}
                    aria-label={`Men's ${s.size_us_men} / women's ${s.size_us_women}${word ? `, ${word}` : ""}`}
                    onClick={() => setSelectedSku(s.sku)}
                  >
                    {s.size_label}
                    {s.stock_status === "low_stock" && <i className="absolute top-1.5 right-1.5 size-2 rounded-full bg-low" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Buy bar: fixed to the bottom, always 80px tall */}
      <div
        className="fixed bottom-0 left-1/2 z-10 flex h-[calc(80px_+_env(safe-area-inset-bottom,0px))] w-full max-w-[430px] -translate-x-1/2 items-start gap-3 border-t border-line bg-white px-4 pt-3 pb-[env(safe-area-inset-bottom,0px)]"
        role="region"
        aria-label="Buy"
      >
        <div className="flex h-14 min-w-0 flex-1 flex-col justify-center">
          <div className="h-6 truncate font-bold">{line1}</div>
          <div className="h-6 truncate">
            <b className="text-[18px] font-bold">{formatPrice(price)}</b>
            {note && (
              <span className={note === "Low stock" ? "text-low" : "text-muted"}> · {note}</span>
            )}
          </div>
        </div>
        <button type="button" className="h-14 w-40 flex-none cursor-pointer rounded-full bg-ink font-bold whitespace-nowrap text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1151ff] disabled:cursor-not-allowed disabled:bg-line disabled:text-[#6f6f6f]" ref={buyBtn} disabled={buyDisabled} onClick={onBuy}>
          {/* Every label sits in the same grid cell; only the current one is visible.
              The words swap without the text moving, so the bar never shifts. */}
          <span className="grid">
            {["Buy", comingText, "Notify me", "We\u2019ll email you"].map((label) => (
              <span key={label} className={`[grid-area:1/1] ${label === buyText ? "" : "invisible"}`}>
                {label}
              </span>
            ))}
          </span>
        </button>
      </div>

      {toast && (
        <div className="fixed bottom-[calc(88px_+_env(safe-area-inset-bottom,0px))] left-1/2 z-[15] -translate-x-1/2 rounded-lg bg-ink px-4 py-3 text-white" role="status">
          Demo only: nothing was bought.
        </div>
      )}

      {sheet !== "closed" && selected && (
        <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/50" onClick={closeSheet}>
          <div
            className="w-full max-w-[430px] rounded-t-2xl bg-white px-4 pt-6 pb-[calc(24px_+_env(safe-area-inset-bottom,0px))]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notify-h"
            onClick={(e) => e.stopPropagation()}
          >
            {sheet === "form" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNotified((n) => [...n, selected.sku]);
                  setSheet("done");
                }}
              >
                <h2 id="notify-h" className="mb-2 text-xl font-bold">Notify me</h2>
                <p>We&rsquo;ll email you if {selected.size_label} comes back in stock.</p>
                <label htmlFor="notify-email" className="mt-4 block font-bold">Email address</label>
                <input className="mt-1 block h-12 w-full rounded-lg border border-[#767676] px-3 text-base" id="notify-email" type="email" required autoComplete="email" autoFocus />
                <button type="submit" className="mt-4 h-14 w-full cursor-pointer rounded-full bg-ink font-bold text-white">
                  Notify me
                </button>
                <p className="mt-3 text-muted">Demo only: your email is not saved or sent.</p>
              </form>
            ) : (
              <div>
                <h2 id="notify-h" className="mb-2 text-xl font-bold">You&rsquo;re on the list</h2>
                <p>We&rsquo;ll email you about {selected.size_label}.</p>
                <button type="button" className="mt-4 h-14 w-full cursor-pointer rounded-full bg-ink font-bold text-white" onClick={closeSheet} autoFocus>
                  Close
                </button>
                <p className="mt-3 text-muted">Demo only: your email is not saved or sent.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
