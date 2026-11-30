'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { CoverImage } from '@/components/ui/CoverImage';
import { getKakaoChatUrl } from '@/lib/kakao';
import { oceanImages } from '@/lib/marketing-images';

const STORAGE_KEY = 'mimidive.winterSeasonPopup.hiddenOn';

const programs = [
  {
    index: '01',
    title: '수도권 강습',
    description: '제주와 동일한 프리다이빙 교육 및 개인 코칭',
  },
  {
    index: '02',
    title: '제주 강습',
    description: '프리다이빙 교육 및 바다 트레이닝',
  },
  {
    index: '03',
    title: '해외 투어',
    description: '해외 프리다이빙 투어 및 스페셜 트립',
  },
] as const;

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
    'mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-white px-5 py-3 text-center text-[15px] font-semibold tracking-[-0.01em] text-[#071624] transition hover:bg-[#F4FBFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071624]';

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
        className="relative max-h-[min(40rem,calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-1.5rem))] w-full max-w-[26.5rem] overflow-hidden rounded-[1.6rem] border border-white/15 text-white shadow-[0_24px_80px_rgba(2,8,16,0.45)] sm:max-w-[28rem]"
      >
        <div className="pointer-events-none absolute inset-0">
          <CoverImage
            src={oceanImages.hero}
            alt=""
            imageClassName="object-cover object-[center_18%]"
            sizes="(max-width: 640px) 100vw, 448px"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,32,0.42)_0%,rgba(5,20,38,0.78)_42%,rgba(4,14,26,0.92)_100%)]" />
        <button
          ref={closeRef}
          type="button"
          onClick={closePopup}
          aria-label="닫기"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <div className="relative z-10 max-h-[min(40rem,calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-1.5rem))] overflow-y-auto px-5 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6">
          <p className="pr-10 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
            MIMIDIVE
            <span className="mt-1 block tracking-[0.22em] text-white/60">Freediving School</span>
          </p>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#B7D7E2]">Winter Season</p>
          <h2 id={titleId} className="mt-3 font-serif text-[clamp(1.85rem,7vw,2.45rem)] font-semibold leading-[1.18] tracking-[-0.04em] text-white">
            겨울에도,
            <br />
            미미다이브
          </h2>
          <p id={descriptionId} className="mt-4 text-sm leading-7 text-white/88 sm:text-[15px] sm:leading-8">
            2027 여름 시즌 전까지,
            <br />
            제주와 수도권, 그리고 해외에서
            <br />
            프리다이빙을 이어갑니다.
          </p>

          <ul className="mt-5 space-y-2.5">
            {programs.map((program) => (
              <li
                key={program.title}
                className="rounded-2xl border border-white/12 bg-[#0B2438]/55 px-4 py-3 backdrop-blur-md"
              >
                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#9FCBD8]">{program.index}</p>
                <p className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-white">{program.title}</p>
                <p className="mt-1 text-[13px] leading-6 text-white/75">{program.description}</p>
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

          <p className="mt-5 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
            See you underwater.
            <span className="mt-1 block tracking-[0.34em] text-white/90">Mimidive</span>
          </p>

          <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 text-[13px] text-white/80">
            <input
              type="checkbox"
              checked={hideToday}
              onChange={(event) => setHideToday(event.target.checked)}
              className="h-4 w-4 rounded border-white/40 bg-transparent accent-[#D7EEF4]"
            />
            오늘 하루 보지 않기
          </label>
        </div>
      </div>
    </div>,
    document.body,
  );
}
