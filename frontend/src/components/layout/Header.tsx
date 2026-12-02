'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useState } from 'react';
import { navigation } from '@/lib/navigation';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    const header = document.getElementById('site-header');
    if (!header) return;

    const update = () => {
      document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);

    return () => {
      observer.disconnect();
      document.documentElement.style.setProperty('--header-h', '4.5rem');
    };
  }, []);

  return (
    <header
      id="site-header"
      className={`fixed top-0 z-[70] w-full border-b border-[#5F7C8A]/12 bg-[#FAFAF8] transition-shadow duration-300 ${
        scrolled ? 'shadow-sm' : 'shadow-none'
      }`}
    >
      <div className="page-shell flex h-[4.5rem] items-center justify-between gap-4 border-b border-[#5F7C8A]/12">
        <Link href="/" className="min-w-0 shrink">
          <span className="block text-sm font-semibold leading-tight tracking-[-0.03em] transition-colors duration-700 sm:text-base lg:text-lg">
            <span className="text-[#5F7C8A]">미미다이브</span>
            <span className="text-[#1A1A1A]"> 프리다이빙</span>
          </span>
        </Link>

        <Link
          href="/booking"
          className="inline-flex min-h-10 shrink-0 items-center rounded-full bg-[#5F7C8A] px-3.5 py-2 text-xs font-semibold text-[#FAFAF8] shadow-[0_12px_32px_rgba(95,124,138,0.2)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-[1.018] hover:bg-[#4f6e7c] sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          교육 문의
        </Link>
      </div>

      <nav aria-label="주요 메뉴" className="page-shell py-2">
        <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-1.5 py-2 text-[13px] font-medium tracking-[-0.02em] transition sm:px-3 sm:text-sm ${
                  isActive ? 'bg-white text-[#5F7C8A] ring-1 ring-[#5F7C8A]/12' : 'text-[#1A1A1A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
