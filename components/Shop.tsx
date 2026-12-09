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

function statusWord(size: SizeRecord): string {
  if (size.stock_status === "low_stock") return "low stock";
  if (size.stock_status === "sold_out") return "sold out";
  return "";
}

export default function Shop() {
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
  const launched = first ? todayString() >= first.launch_date : false;

  // Buy bar: line 1, an optional note after the price, and what the button does.
  let line1 = "Loading sizes";
  let note = "";
  let buyText = "Buy";
  let buyDisabled = true;
  let action: "scroll" | "notify" | "buy" = "scroll";
  if (load === "error") {
    line1 = "Sizes unavailable";
  } else if (load === "ready") {
    const comingText = `Coming ${formatLaunch(first.launch_date)}`;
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
      <section id="size-picker" className={`sizes${FIT_NOTE ? " has-fit" : ""}`} aria-labelledby="size-h">
        <h2 id="size-h">Select size</h2>
        {FIT_NOTE && <p className="fit">{FIT_NOTE}</p>}

        {load === "loading" && (
          <div className="strip" aria-busy="true" aria-label="Loading sizes">
            {Array.from({ length: 26 }, (_, i) => (
              <div className="skel size-skel" key={i} />
            ))}
          </div>
        )}

        {load === "error" && (
          <div className="strip-error" role="alert">
            <span>Sizes could not be loaded.</span>
            <button type="button" className="retry" onClick={() => setAttempt((n) => n + 1)}>
              Try again
            </button>
          </div>
        )}

        {load === "ready" && (
          <div className="strip" role="group" aria-labelledby="size-h">
            {sizes.map((s) => {
              const word = statusWord(s);
              const isSelected = s.sku === selectedSku;
              return (
                <button
                  key={s.sku}
                  type="button"
                  className={`size ${s.stock_status}${isSelected ? " selected" : ""}`}
                  aria-pressed={isSelected}
                  aria-label={`Men's ${s.size_us_men} / women's ${s.size_us_women}${word ? `, ${word}` : ""}`}
                  onClick={() => setSelectedSku(s.sku)}
                >
                  {s.size_label}
                  {s.stock_status === "low_stock" && <i className="dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Buy bar: fixed to the bottom, always 80px tall */}
      <div className="buybar" role="region" aria-label="Buy">
        <div className="buy-info">
          <div className="l1">{line1}</div>
          <div className="l2">
            <b>{formatPrice(first?.price ?? 140)}</b>
            {note && <span className="note"> · {note}</span>}
          </div>
        </div>
        <button type="button" className="buy" ref={buyBtn} disabled={buyDisabled} onClick={onBuy}>
          {buyText}
        </button>
      </div>

      {toast && (
        <div className="toast" role="status">
          Demo only: nothing was bought.
        </div>
      )}

      {sheet !== "closed" && selected && (
        <div className="backdrop" onClick={closeSheet}>
          <div
            className="sheet"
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
                <h2 id="notify-h">Notify me</h2>
                <p>We&rsquo;ll email you if {selected.size_label} comes back in stock.</p>
                <label htmlFor="notify-email">Email address</label>
                <input id="notify-email" type="email" required autoComplete="email" autoFocus />
                <button type="submit" className="sheet-btn">
                  Notify me
                </button>
                <p className="demo">Demo only: your email is not saved or sent.</p>
              </form>
            ) : (
              <div>
                <h2 id="notify-h">You&rsquo;re on the list</h2>
                <p>We&rsquo;ll email you about {selected.size_label}.</p>
                <button type="button" className="sheet-btn" onClick={closeSheet} autoFocus>
                  Close
                </button>
                <p className="demo">Demo only: your email is not saved or sent.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
