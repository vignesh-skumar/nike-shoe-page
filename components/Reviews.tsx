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
    <section id="reviews" ref={ref} className="reviews" aria-labelledby="reviews-h">
      <h2 id="reviews-h">Reviews</h2>
      {near ? (
        <>
          <div className="review-summary">
            <span aria-hidden="true">☆☆☆☆☆</span> No reviews yet
          </div>
          <div className="review-cards">
            <div className="review-card">
              <p>No reviews yet. Placeholder: reviews will appear here.</p>
            </div>
            <div className="review-card" />
            <div className="review-card" />
          </div>
          <div className="see-all" aria-hidden="true" />
        </>
      ) : (
        <>
          <div className="skel review-summary" />
          <div className="review-cards">
            <div className="skel review-card" />
            <div className="skel review-card" />
            <div className="skel review-card" />
          </div>
          <div className="skel see-all" />
        </>
      )}
    </section>
  );
}
