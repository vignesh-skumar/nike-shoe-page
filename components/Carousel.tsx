"use client";

import { useRef, useState } from "react";
import Photo from "./Photo";

interface Slide {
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
    <div className="relative aspect-square bg-ph" role="region" aria-roledescription="carousel" aria-label="Product photos">
      <div className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1151ff]" ref={track} tabIndex={0} onScroll={onScroll}>
        {slides.map((s, i) => (
          <div
            className="h-full flex-[0_0_100%] snap-start snap-always"
            key={s.alt}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <Photo alt={s.alt} src={s.src} priority={i === 0} className="h-full" testId={i === 0 ? "main-photo" : undefined} />
          </div>
        ))}
      </div>
      {/* Position dots, centered at the bottom of the photo. They sit on top, so the box does not change. */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden="true">
        {slides.map((s, i) => (
          <span
            key={s.alt}
            className={`size-2 rounded-full ring-1 ${i === index ? "bg-ink ring-white" : "bg-white ring-black/25"}`}
          />
        ))}
      </div>
      <span className="sr-only" aria-live="polite">
        Photo {index + 1} of {slides.length}
      </span>
    </div>
  );
}
