'use client';

import { useEffect, useId, useRef, useState, type AnimationEvent } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { CoverImage } from '@/components/ui/CoverImage';
import { getKakaoChatUrl } from '@/lib/kakao';
import { oceanImages } from '@/lib/marketing-images';

const STORAGE_KEY = 'mimidive.winterSeasonPopup.hiddenOn';
const WINTER_TITLE_LINES = ['겨울에도,', '미미다이브'] as const;

function clearBlur(event: AnimationEvent<HTMLSpanElement>) {
  if (event.animationName !== 'winter-blur-in') return;
  const letter = event.currentTarget;
  letter.style.animation = 'none';
  letter.style.filter = 'none';
  letter.style.opacity = '1';
  letter.style.willChange = 'auto';
}

function WinterBlurTitle({ id }: { id: string }) {
  let glyph = 0;

  return (
    <h2
      id={id}
      aria-label="겨울에도, 미미다이브"
      className="mt-1 font-serif text-[clamp(1.65rem,6.5vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.04em] text-white [word-break:keep-all] sm:mt-2"
    >
      {WINTER_TITLE_LINES.map((line) => (
        <span key={line} className="block">
          {Array.from(line).map((char) => {
            const delay = glyph * 30;
            glyph += 1;
            return (
              <span
                key={`${line}-${glyph}`}
                className="winter-blur-in"
                style={{ animationDelay: `${delay}ms` }}
                onAnimationEnd={clearBlur}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </h2>
  );
}

const programs = [
  {
    icon: 'city',
    title: '수도권 강습',
    lines: ['제주와 동일한', '교육 및 개인 코칭'],
  },
  {
    icon: 'wave',
    title: '제주 강습',
    lines: ['자격증 레벨 교육', '수영장/바다 트레이닝'],
  },
  {
    icon: 'plane',
    title: '해외 투어',
    lines: ['펀다이빙 및', '스페셜 코칭 트립'],
  },
] as const;

function ProgramIcon({ name }: { name: (typeof programs)[number]['icon'] }) {
  const className = 'h-6 w-6 text-[#D7EEF6] sm:h-7 sm:w-7';

  if (name === 'city') {
    return (
      <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M5 26h22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M8 26V15h5v11M13 26V9h7v17M20 26V14h5v12" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M15 13h1.6M18 13h1.6M15 17h1.6M18 17h1.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === 'wave') {
    return (
      <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 14c2.2-2.4 3.8-2.4 6 0s3.8 2.4 6 0 3.8-2.4 6 0 3.8 2.4 6 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M4 21c2.2-2.4 3.8-2.4 6 0s3.8 2.4 6 0 3.8-2.4 6 0 3.8 2.4 6 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path d="M7 16h18M16 7c2.4 2.6 3.6 5.6 3.6 9S18.4 22.4 16 25c-2.4-2.6-3.6-5.6-3.6-9S13.6 9.6 16 7Z" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function todayStamp() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function isHiddenToday() {
  try {
    return localStorage.getItem(STORAGE_KEY) === todayStamp();
  } catch {
    return false;
  }
}

export function WinterSeasonPopup() {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hideTodayRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [hideToday, setHideToday] = useState(false);
  hideTodayRef.current = hideToday;
  const chatUrl = getKakaoChatUrl();
  const inquiryHref = chatUrl ?? '/booking#kakao-consult';

  useEffect(() => {
    if (!isHiddenToday()) setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePopup();
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')];
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [visible]);

  function closePopup() {
    if (hideTodayRef.current) {
      try {
        localStorage.setItem(STORAGE_KEY, todayStamp());
      } catch {
        // 저장을 못 해도 이번 화면에서는 닫는다.
      }
    }
    setVisible(false);
  }

  if (!visible) return null;

  const inquiryClassName =
    'mx-auto mt-3 flex min-h-11 w-full max-w-sm items-center justify-center rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold tracking-[-0.01em] text-[#071624] transition hover:bg-[#F4FBFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071624] sm:mt-4 sm:min-h-12 sm:text-base';
  const programsClassName =
    'mx-auto mt-2 flex min-h-11 w-full max-w-sm items-center justify-center rounded-full border border-white/45 px-4 py-2.5 text-center text-sm font-semibold tracking-[-0.01em] text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071624] sm:min-h-12 sm:text-base';

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#02070d]/72 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative flex max-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-1rem)] w-full max-w-[24rem] flex-col overflow-hidden rounded-[1.4rem] border border-white/15 text-white shadow-[0_24px_80px_rgba(2,8,16,0.45)] sm:max-w-[44rem]"
      >
        <div className="relative shrink-0 px-4 pb-3 pt-4 sm:px-8 sm:pb-5 sm:pt-6">
          <div className="pointer-events-none absolute inset-0">
            <CoverImage
              src={oceanImages.hero}
              alt=""
              imageClassName="object-cover object-[center_22%]"
              sizes="(max-width: 640px) 100vw, 672px"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,34,0.28)_0%,rgba(7,20,34,0.55)_58%,#071422_100%)]" />
          <button
            ref={closeRef}
            type="button"
            onClick={closePopup}
            aria-label="닫기"
            className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#071422]/55 text-white transition hover:bg-[#071422]/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          <div className="relative z-10 pr-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-xs sm:tracking-[0.24em]">
              MIMIDIVE
              <span className="mt-0.5 block tracking-[0.14em] text-[#D7EEF6] sm:tracking-[0.2em]">Freediving School</span>
            </p>
            <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7EEF6] sm:mt-4 sm:text-xs sm:tracking-[0.28em]">
              Winter Season
            </p>
            <WinterBlurTitle id={titleId} />
          </div>
        </div>

        <div className="relative z-10 bg-[#071422] px-3.5 pb-3.5 sm:px-8 sm:pb-6">
          <p id={descriptionId} className="text-[13px] leading-5 text-white [word-break:keep-all] sm:text-[15px] sm:leading-7">
            2027 여름 시즌 전까지,
            <br />
            제주와 수도권, 그리고 해외에서
            <br />
            프리다이빙을 이어갑니다.
          </p>

          <ul className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-3">
            {programs.map((program) => (
              <li key={program.title} className="flex flex-col items-center rounded-xl border border-white/15 bg-[#123044] px-1.5 py-2.5 text-center sm:rounded-2xl sm:px-3 sm:py-4">
                <ProgramIcon name={program.icon} />
                <p className="mt-1.5 text-[13px] font-semibold leading-4 tracking-[-0.03em] text-white [word-break:keep-all] sm:mt-2 sm:text-base sm:leading-5">
                  {program.title}
                </p>
                <p className="mt-1 text-[11px] leading-[1.35] text-[#F3FBFD] [word-break:keep-all] sm:text-[13px] sm:leading-5">
                  {program.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>

          {chatUrl ? (
            <a href={inquiryHref} target="_blank" rel="noopener noreferrer" className={inquiryClassName}>
              강습 · 투어 일정 문의하기
            </a>
          ) : (
            <Link href={inquiryHref} className={inquiryClassName}>
              강습 · 투어 일정 문의하기
            </Link>
          )}

          <Link href="/programs" className={programsClassName}>
            교육 프로그램 보기
          </Link>

          <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D7EEF6] sm:mt-4 sm:text-[11px] sm:tracking-[0.26em]">
          지역과 일정에 맞춰 미미다이브와 함께해 보세요.
            <span className="mt-0.5 block tracking-[0.22em] text-white sm:tracking-[0.3em]">Mimidive</span>
          </p>

          <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 text-[13px] text-white sm:mt-3 sm:text-sm">
            <input
              type="checkbox"
              checked={hideToday}
              onChange={(event) => setHideToday(event.target.checked)}
              className="h-4 w-4 rounded border-white/50 bg-transparent accent-[#D7EEF4]"
            />
            오늘 하루 보지 않기
          </label>
        </div>
      </div>
    </div>,
    document.body,
  );
}
