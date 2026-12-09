"use client";

import { useRef, useState } from "react";
import Photo from "./Photo";

interface Slide {
  label: string;
  alt: string;
  src?: string;
}

/**
 * Photo carousel, always a 1:1 box. The first photo is the hero: highest
 * loading priority. The others load as the shopper swipes toward them. The
 * counter sits on top of the photo, so it never changes the box.
 */
export default function Carousel({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function onScroll() {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.min(slides.length - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Product photos">
      <div className="track" ref={track} tabIndex={0} onScroll={onScroll}>
        {slides.map((s, i) => (
          <div
            className="slide"
            key={s.label}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <Photo label={s.label} alt={s.alt} src={s.src} priority={i === 0} />
          </div>
        ))}
      </div>
      <div className="counter" aria-live="polite">
        {index + 1} / {slides.length}
      </div>
    </div>
  );
}
