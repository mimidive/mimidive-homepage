'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GettingStartedPathGalleries } from '@/components/marketing/GettingStartedPaths';
import { ProgramsSubnav } from '@/components/programs/ProgramsSubnav';
import { AdaptiveFreedivingCard } from '@/components/programs/AdaptiveFreedivingCard';
import { KidsFreedivingCard } from '@/components/programs/KidsFreedivingCard';
import { ProgramCoursesAccordion } from '@/components/programs/ProgramCoursesAccordion';
import { ProgramSectionHero } from '@/components/programs/ProgramSectionHero';
import {
  isAccordionCourseId,
  programNavItems,
  programSections,
  programTabToSectionId,
  programTabs,
  type ProgramAccordionSectionId,
  type ProgramNavId,
  type ProgramTabId,
} from '@/lib/content';
import { programSectionHero } from '@/lib/marketing-images';

const accordionSectionIds: ProgramAccordionSectionId[] = [
  'programs-cert',
  'programs-advanced',
  'programs-experience',
  'programs-special',
];

function isAccordionSectionId(value: string): value is ProgramAccordionSectionId {
  return accordionSectionIds.includes(value as ProgramAccordionSectionId);
}

function getChromeOffset(extraGap = 12): number {
  const header = document.getElementById('site-header');
  const nav = document.getElementById('programs-subnav');
  const headerHeight = header?.getBoundingClientRect().height ?? 72;
  const navHeight = nav?.offsetHeight ?? 61;
  return headerHeight + navHeight + extraGap;
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const offset = getChromeOffset();
  const targetTop = el.getBoundingClientRect().top + window.scrollY - offset;

  if (Math.abs(window.scrollY - targetTop) < 12) return;

  window.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });
}

function resolveHashTarget(hash: string): { sectionId: string; expandId?: string } | null {
  if (!hash) return null;

  if (hash === 'level-intro-package' || isAccordionCourseId(hash)) {
    return { sectionId: 'programs-cert', expandId: hash === 'level-intro-package' ? hash : hash };
  }

  if (hash.startsWith('program-card-')) {
    const slug = hash.replace('program-card-', '');
    if (isAccordionCourseId(slug)) {
      const section = programSections.find((item) =>
        (item.slugs as readonly string[]).includes(slug),
      );
      if (section) {
        return { sectionId: section.id, expandId: slug };
      }
      if (slug === 'level-intro-package') {
        return { sectionId: 'programs-cert', expandId: slug };
      }
    }
  }

  if (hash === 'programs-special') {
    return { sectionId: 'programs-experience', expandId: 'membership' };
  }

  if (isAccordionSectionId(hash) || hash === 'programs-recommended') {
    return { sectionId: hash };
  }

  return { sectionId: hash };
}

export function ProgramTabs() {
  const [activeNavId, setActiveNavId] = useState<ProgramNavId | null>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [navHeight, setNavHeight] = useState(0);
  const [headerOffset, setHeaderOffset] = useState(72);
  const [mounted, setMounted] = useState(false);
  const hasScrolledFromUrl = useRef(false);
  const navRef = useRef<HTMLElement>(null);

  const updateActiveNav = useCallback(() => {
    const nav = navRef.current;
    const header = document.getElementById('site-header');
    if (header) {
      setHeaderOffset(header.getBoundingClientRect().height);
    }
    if (!nav) return;

    const height = nav.offsetHeight;
    setNavHeight(height);

    const scrollLine = getChromeOffset(0);
    let active: ProgramNavId | null = null;

    for (const item of programNavItems) {
      const el = document.getElementById(item.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= scrollLine) {
        active = item.id;
      }
    }

    setActiveNavId(active);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const header = document.getElementById('site-header');
    if (!header) return;

    const updateHeaderOffset = () => {
      setHeaderOffset(header.getBoundingClientRect().height);
    };

    updateHeaderOffset();
    const resizeObserver = new ResizeObserver(updateHeaderOffset);
    resizeObserver.observe(header);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (hasScrolledFromUrl.current) return;

    const params = new URLSearchParams(window.location.search);
    const tabFromUrl = params.get('tab');
    const hash = window.location.hash.replace('#', '');
    const tabTarget =
      tabFromUrl && programTabs.some((tab) => tab.id === tabFromUrl) && isProgramTabId(tabFromUrl)
        ? programTabToSectionId(tabFromUrl)
        : null;

    const hashTarget = resolveHashTarget(hash);
    const targetId = hashTarget?.sectionId || tabTarget;
    if (!targetId) return;

    hasScrolledFromUrl.current = true;
    requestAnimationFrame(() => {
      if (hashTarget?.expandId) {
        setExpandedSlug(hashTarget.expandId);
      }
      scrollToSection(targetId);
      if (programNavItems.some((item) => item.id === targetId)) {
        setActiveNavId(targetId as ProgramNavId);
      }
    });
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;

      const hashTarget = resolveHashTarget(hash);
      if (hashTarget?.expandId) {
        setExpandedSlug(hashTarget.expandId);
      }

      const targetId = hashTarget?.sectionId ?? hash;
      requestAnimationFrame(() => {
        scrollToSection(targetId);
        if (programNavItems.some((item) => item.id === targetId)) {
          setActiveNavId(targetId as ProgramNavId);
        }
      });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const offset = headerOffset + navHeight;
    document.documentElement.style.setProperty(
      '--programs-chrome-offset',
      `${offset}px`,
    );

    return () => {
      document.documentElement.style.removeProperty('--programs-chrome-offset');
    };
  }, [mounted, headerOffset, navHeight]);

  useEffect(() => {
    if (!mounted) return;

    const frame = requestAnimationFrame(updateActiveNav);
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    window.addEventListener('resize', updateActiveNav);

    const nav = navRef.current;
    const resizeObserver = nav ? new ResizeObserver(updateActiveNav) : null;
    if (nav) resizeObserver?.observe(nav);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateActiveNav);
      window.removeEventListener('resize', updateActiveNav);
      resizeObserver?.disconnect();
    };
  }, [mounted, updateActiveNav]);

  const handleToggle = (slug: string) => {
    setExpandedSlug((current) => (current === slug ? null : slug));
  };

  const chromeOffset = headerOffset + (navHeight || 61);

  const accordionSections = useMemo(
    () => new Set<ProgramAccordionSectionId>(accordionSectionIds),
    [],
  );

  return (
    <div className="relative" style={{ paddingTop: chromeOffset }}>
      {mounted && (
        <ProgramsSubnav
          activeId={activeNavId}
          navRef={navRef}
          onMetrics={({ headerOffset: nextHeader, navHeight: nextNav }) => {
            setHeaderOffset(nextHeader);
            setNavHeight(nextNav);
          }}
          onSelect={(id) => {
            setActiveNavId(id);
            scrollToSection(id);
          }}
        />
      )}

      <div className="space-y-16 md:space-y-20">
        <section
          id="programs-recommended"
          style={{ scrollMarginTop: chromeOffset + 12 }}
          aria-label="시작하기"
        >
          <GettingStartedPathGalleries embedded />
        </section>

        {programSections.map((section) => {
          const scrollMarginTop = chromeOffset + 12;
          const hero = programSectionHero[section.id as keyof typeof programSectionHero];

          return (
            <section
              key={section.id}
              id={section.id}
              style={{ scrollMarginTop }}
              aria-labelledby={`${section.id}-heading`}
              className={section.id === 'programs-adaptive' ? 'pt-10 md:pt-14' : undefined}
            >
              {hero ? <ProgramSectionHero config={hero} /> : null}

              {section.id !== 'programs-kids' && section.id !== 'programs-adaptive' && (
                <div className="mb-6 max-w-2xl md:mb-7">
                  <h2
                    id={`${section.id}-heading`}
                    className="break-keep text-pretty text-[clamp(1.375rem,3.5vw,1.875rem)] font-semibold tracking-[-0.04em] text-[#1A1A1A] [word-break:keep-all]"
                  >
                    {section.title}
                  </h2>
                  <p className="mt-2 break-keep text-base leading-7 text-gray-600 [word-break:keep-all] md:leading-8">
                    {section.subtitle}
                  </p>
                </div>
              )}

              {accordionSections.has(section.id as ProgramAccordionSectionId) && (
                <ProgramCoursesAccordion
                  sectionId={section.id as ProgramAccordionSectionId}
                  expandedId={expandedSlug}
                  onToggle={handleToggle}
                  chromeOffset={chromeOffset}
                />
              )}
              {section.id === 'programs-kids' && (
                <KidsFreedivingCard
                  headingId={`${section.id}-heading`}
                  title={section.title}
                  subtitle={section.subtitle}
                />
              )}
              {section.id === 'programs-adaptive' && (
                <AdaptiveFreedivingCard
                  headingId={`${section.id}-heading`}
                  title={section.title}
                  subtitle={section.subtitle}
                />
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function isProgramTabId(value: string): value is ProgramTabId {
  return programTabs.some((tab) => tab.id === value);
}
