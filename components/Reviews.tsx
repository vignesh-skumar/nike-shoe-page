"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reviews load only when the shopper scrolls near. No review data has been
 * supplied, so once near it shows the empty state. Both states fill the same
 * 756px box.
 */
const PULSE = "animate-pulse bg-ph motion-reduce:animate-none";

export default function Reviews() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="reviews" ref={ref} className="h-[656px] p-4 shadow-[inset_0_1px_0_var(--color-line)]" aria-labelledby="reviews-h">
      <h2 id="reviews-h" className="mb-3 h-7 truncate text-xl font-bold">Reviews</h2>
      {/* The same elements in both states: only their fill and text change, so nothing shifts. */}
      <div className={`mb-3 flex h-8 items-center gap-2 rounded-lg ${near ? "" : PULSE}`}>
        {near && (
          <>
            <span aria-hidden="true">☆☆☆☆☆</span> No reviews yet
          </>
        )}
      </div>
      <div className="mb-3 grid auto-rows-[152px] gap-3">
        <div className={`rounded-lg bg-ph ${near ? "" : PULSE}`} />
        <div className={`rounded-lg bg-ph ${near ? "" : PULSE}`} />
        <div className={`rounded-lg bg-ph ${near ? "" : PULSE}`} />
      </div>
      <div className={`h-12 rounded-lg ${near ? "" : PULSE}`} aria-hidden="true" />
    </section>
  );
}
