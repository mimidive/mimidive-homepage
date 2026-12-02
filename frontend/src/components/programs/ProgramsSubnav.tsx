'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { programNavItems, type ProgramNavId } from '@/lib/content';

const itemClassName =
  'shrink-0 rounded-full px-2.5 py-1.5 text-center text-[11px] font-semibold leading-[1.15] tracking-[-0.03em] whitespace-nowrap transition-colors sm:px-3 sm:py-2 lg:px-4 lg:py-2 lg:text-sm lg:leading-normal';

type Props = {
  activeId: ProgramNavId | null;
  navRef?: RefObject<HTMLElement | null>;
  onSelect?: (id: ProgramNavId) => void;
  onMetrics?: (metrics: { headerOffset: number; navHeight: number }) => void;
};

export function ProgramsSubnav({ activeId, navRef, onSelect, onMetrics }: Props) {
  const [mounted, setMounted] = useState(false);
  const [headerOffset, setHeaderOffset] = useState(72);
  const onMetricsRef = useRef(onMetrics);
  const innerRef = useRef<HTMLElement>(null);
  onMetricsRef.current = onMetrics;

  const setNavNode = useCallback(
    (node: HTMLElement | null) => {
      innerRef.current = node;
      if (navRef) navRef.current = node;
    },
    [navRef],
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const header = document.getElementById('site-header');
    const nav = innerRef.current;

    const report = () => {
      const nextHeader = header?.getBoundingClientRect().height ?? 72;
      const nextNav = nav?.offsetHeight ?? 0;
      setHeaderOffset(nextHeader);
      onMetricsRef.current?.({ headerOffset: nextHeader, navHeight: nextNav });
    };

    report();
    const observer = new ResizeObserver(report);
    if (header) observer.observe(header);
    if (nav) observer.observe(nav);
    window.addEventListener('resize', report);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', report);
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted || onSelect) return;
    const nav = innerRef.current;
    const current = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !current) return;

    const left = current.offsetLeft - (nav.clientWidth - current.clientWidth) / 2;
    nav.scrollTo({ left: Math.max(0, left) });
  }, [activeId, mounted, onSelect]);

  if (!mounted) return null;

  return createPortal(
    <nav
      id="programs-subnav"
      ref={setNavNode}
      aria-label="교육 과정 구역 이동"
      style={{ top: headerOffset }}
      className="fixed inset-x-0 z-40 overflow-x-auto border-b border-[#5F7C8A]/16 bg-[#FAFAF8] py-2 sm:py-3"
    >
      <div className="mx-auto flex w-full max-w-7xl items-stretch gap-0.5 px-2 sm:gap-1 sm:px-3 lg:justify-start lg:gap-2 lg:px-8">
        {programNavItems.map((item) => {
          const selected = activeId === item.id;
          const className = `${itemClassName} ${
            selected
              ? 'bg-[#5F7C8A] text-[#FAFAF8]'
              : 'border border-[#5F7C8A]/12 bg-white text-gray-500 hover:text-[#5F7C8A]'
          }`;
          const label = (
            <>
              <span className="lg:hidden">{item.shortLabel}</span>
              <span className="hidden lg:inline">{item.label}</span>
            </>
          );

          if (onSelect) {
            return (
              <button
                key={item.id}
                type="button"
                aria-current={selected ? 'true' : undefined}
                onClick={() => onSelect(item.id)}
                className={className}
              >
                {label}
              </button>
            );
          }

          return (
            <Link
              key={item.id}
              href={`/programs#${item.id}`}
              aria-current={selected ? 'page' : undefined}
              className={className}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>,
    document.body,
  );
}
