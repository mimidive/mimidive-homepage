'use client';

import { useEffect, type ReactNode } from 'react';

type PenProps = {
  children: ReactNode;
  className?: string;
};

export function HeroPen({ children, className = '' }: PenProps) {
  return (
    <span className={`hero-pen is-on ${className}`}>
      <span className="hero-pen__ink">{children}</span>
    </span>
  );
}

function restart(selector: string, reduced: boolean) {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    el.classList.remove('is-on');
    if (reduced) return;
    void el.offsetWidth;
    el.classList.add('is-on');
  });
}

function replayHeroPen() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  restart('.hero-pen', reduced);
  restart('.hero-drop', reduced);
  restart('.hero-reveal-line', reduced);
}

export function HeroReveal({ children, className = '' }: PenProps) {
  return (
    <span className={`hero-reveal ${className}`}>
      <span className="hero-reveal-line is-on" data-hero-reveal="" data-reveal="x" aria-hidden="true" />
      <span
        className="hero-drop is-on inline-block max-w-full break-keep text-pretty [word-break:keep-all] [overflow-wrap:normal]"
        data-hero-reveal=""
        data-reveal="x"
      >
        {children}
      </span>
    </span>
  );
}

export function HeroScrollReplay() {
  useEffect(() => {
    const target = document.querySelector<HTMLElement>('[data-hero-title]');
    if (!target) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const headerH = Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
    );
    let away = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.2) {
          away = true;
          return;
        }
        if (!away) return;
        away = false;
        replayHeroPen();
      },
      {
        rootMargin: `-${Number.isFinite(headerH) ? headerH : 0}px 0px -12% 0px`,
        threshold: [0, 0.2, 0.5],
      },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return null;
}
