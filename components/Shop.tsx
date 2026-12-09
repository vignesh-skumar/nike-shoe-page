"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  NOTIFY_SIZE_LABEL,
  formatLaunch,
  formatPrice,
  type SizeRecord,
} from "@/lib/sizes";

type Load = "loading" | "ready" | "error";

function todayString(): string {
  // Development only: ?now=YYYY-MM-DD lets you test the launched state.
  const override = new URLSearchParams(window.location.search).get("now");
  if (process.env.NODE_ENV !== "production" && override && /^\d{4}-\d{2}-\d{2}$/.test(override)) {
    return override;
  }
  return new Date().toLocaleDateString("en-CA");
}

function statusLabel(size: SizeRecord): string {
  if (size.stock_status === "low_stock") return "Low stock";
  if (size.stock_status === "sold_out") return "Sold out";
  return "";
}

export default function Shop() {
  const [load, setLoad] = useState<Load>("loading");
  const [sizes, setSizes] = useState<SizeRecord[]>([]);
  const [selectedSku, setSelectedSku] = useState<string | null>(null);
  const [sheet, setSheet] = useState<"closed" | "form" | "done">("closed");
  const [notified, setNotified] = useState(false);
  const [toast, setToast] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const notifyBtn = useRef<HTMLButtonElement>(null);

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
    notifyBtn.current?.focus();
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
  const notifySize = sizes.find((s) => s.size_label === NOTIFY_SIZE_LABEL);
  const first = sizes[0];
  const launched = first ? todayString() >= first.launch_date : false;
  const allSold = load === "ready" && sizes.every((s) => s.stock_status === "sold_out");

  // Buy bar text and button
  let line1 = "Loading sizes";
  let buyText = "Buy";
  let buyDisabled = true;
  if (load === "error") {
    line1 = "Sizes unavailable";
  } else if (load === "ready") {
    if (allSold) {
      line1 = "Sold out";
      buyText = "Sold out";
    } else {
      line1 = selected ? `Size ${selected.size_label}` : "Select a size";
      if (!launched) {
        buyText = `Coming ${formatLaunch(first.launch_date)}`;
      } else {
        buyDisabled = false;
      }
    }
  }

  function onBuy() {
    if (!selected) {
      const el = document.getElementById("size-picker");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      return;
    }
    setToast(true);
  }

  return (
    <>
      <section id="size-picker" className="sizes" aria-labelledby="size-h">
        <h2 id="size-h">Select size</h2>
        <p className="fit">Fit note placeholder: wording to be supplied.</p>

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
              const soldOut = s.stock_status === "sold_out";
              const label = statusLabel(s);
              const isSelected = s.sku === selectedSku;
              return (
                <button
                  key={s.sku}
                  type="button"
                  className={`size ${s.stock_status}${isSelected ? " selected" : ""}`}
                  disabled={soldOut}
                  aria-pressed={isSelected}
                  aria-label={`Men's ${s.size_us_men}, women's ${s.size_us_women}${label ? `, ${label.toLowerCase()}` : ""}`}
                  onClick={() => setSelectedSku(s.sku)}
                >
                  <span>M {s.size_us_men}</span>
                  <span>W {s.size_us_women}</span>
                  {s.stock_status === "low_stock" && <i className="dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Status words live here, not on the buttons. Always one 24px line. */}
        <p className="status-line" aria-live="polite">
          {selected?.stock_status === "low_stock" ? (
            <span className="key">
              <i className="dot" aria-hidden="true" /> Low stock: {selected.size_label}
            </span>
          ) : (
            <>
              <span className="key">
                <i className="dot" aria-hidden="true" /> Low stock
              </span>
              <span className="key">
                <i className="slash" aria-hidden="true" /> Sold out
              </span>
            </>
          )}
        </p>

        <div className="notify">
          {load === "loading" && <div className="skel notify-skel" />}
          {load === "ready" && notified && (
            <span>We&rsquo;ll email you about M {notifySize?.size_us_men}</span>
          )}
          {load === "ready" && !notified && notifySize?.stock_status === "sold_out" && (
            <>
              <span>{NOTIFY_SIZE_LABEL} sold out</span>
              <button
                type="button"
                className="notify-link"
                ref={notifyBtn}
                onClick={() => setSheet("form")}
              >
                Notify me
              </button>
            </>
          )}
        </div>
      </section>

      {/* Buy bar: fixed to the bottom, always 80px tall */}
      <div className="buybar" role="region" aria-label="Buy">
        <div className="buy-info">
          <div className="l1">{line1}</div>
          <div className="l2">{formatPrice(first?.price ?? 140)}</div>
        </div>
        <button type="button" className="buy" disabled={buyDisabled} onClick={onBuy}>
          {buyText}
        </button>
      </div>

      {toast && (
        <div className="toast" role="status">
          Demo only: nothing was bought.
        </div>
      )}

      {sheet !== "closed" && (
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
                  setNotified(true);
                  setSheet("done");
                }}
              >
                <h2 id="notify-h">Notify me</h2>
                <p>We&rsquo;ll email you if {NOTIFY_SIZE_LABEL} comes back in stock.</p>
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
                <p>We&rsquo;ll email you about {NOTIFY_SIZE_LABEL}.</p>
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
