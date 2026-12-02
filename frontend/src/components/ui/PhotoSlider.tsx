'use client';

import { useState } from 'react';

type Slide = {
  src: string;
  alt: string;
};

export function PhotoSlider({ slides }: { slides: readonly Slide[] }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const go = (next: number) => {
    setIndex((next + count) % count);
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-white/35 ring-1 ring-white/60">
        <div
          className="flex motion-reduce:transition-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className="aspect-[16/10] w-full min-w-full shrink-0 object-cover lg:aspect-[4/3]"
              draggable={false}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="이전 사진"
          onClick={() => go(index - 1)}
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#123044] ring-1 ring-[#5F7C8A]/15"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M14.5 6.5 9 12l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="다음 사진"
          onClick={() => go(index + 1)}
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#123044] ring-1 ring-[#5F7C8A]/15"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="m9.5 6.5 5.5 5.5-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#123044]/75 px-3 py-1 text-xs font-semibold tabular-nums text-white">
          {index + 1} / {count}
        </p>
      </div>
      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
        {slides.map((slide, slideIndex) => {
          const selected = slideIndex === index;
          return (
            <button
              key={slide.src}
              type="button"
              aria-label={slide.alt}
              aria-current={selected ? 'true' : undefined}
              onClick={() => setIndex(slideIndex)}
              className={`h-11 w-14 shrink-0 overflow-hidden rounded-lg ring-2 ring-offset-1 ring-offset-transparent ${
                selected ? 'ring-[#123044]' : 'ring-transparent'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={slide.src} alt="" className="h-full w-full object-cover" draggable={false} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
