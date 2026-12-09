"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reviews load only when the shopper scrolls near. No review data has been
 * supplied, so once near it shows the empty state. Both states fill the same
 * 756px box.
 */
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
      {near ? (
        <>
          <div className="mb-3 flex h-8 items-center gap-2">
            <span aria-hidden="true">☆☆☆☆☆</span> No reviews yet
          </div>
          <div className="mb-3 grid auto-rows-[152px] gap-3">
            <div className="rounded-lg bg-ph" />
            <div className="rounded-lg bg-ph" />
            <div className="rounded-lg bg-ph" />
          </div>
          <div className="h-12" aria-hidden="true" />
        </>
      ) : (
        <>
          <div className="mb-3 h-8 animate-pulse rounded-lg bg-ph motion-reduce:animate-none" />
          <div className="mb-3 grid auto-rows-[152px] gap-3">
            <div className="animate-pulse rounded-lg bg-ph motion-reduce:animate-none" />
            <div className="animate-pulse rounded-lg bg-ph motion-reduce:animate-none" />
            <div className="animate-pulse rounded-lg bg-ph motion-reduce:animate-none" />
          </div>
          <div className="h-12 animate-pulse rounded-lg bg-ph motion-reduce:animate-none" />
        </>
      )}
    </section>
  );
}
