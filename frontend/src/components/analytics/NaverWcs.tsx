'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const NAVER_ACCOUNT_ID = 's_56908be59746';
const WCS_SRC = 'https://wcs.naver.net/wcslog.js';
const LEAD_CHAT_URL = 'https://pf.kakao.com/_xkzTMxj/chat';

type WcsApi = {
  inflow: (domain?: string) => void;
  trans: (conversion: { type: string }) => void;
};

declare global {
  interface Window {
    wcs?: WcsApi;
    wcs_add?: { wa?: string };
    _nasa?: Record<string, unknown>;
    wcs_do?: () => void;
  }
}

function runCommonScript() {
  if (!window.wcs_add) window.wcs_add = {};
  window.wcs_add.wa = NAVER_ACCOUNT_ID;
  if (!window._nasa) window._nasa = {};
  if (!window.wcs) return;
  window.wcs.inflow();
  window.wcs_do?.();
}

function isLeadChatLink(href: string) {
  try {
    const url = new URL(href, window.location.href);
    const lead = new URL(LEAD_CHAT_URL);
    return url.origin === lead.origin && url.pathname.replace(/\/$/, '') === lead.pathname;
  } catch {
    return false;
  }
}

function trackLeadClick() {
  try {
    if (!window.wcs) return;
    const conversion: { type: string } = { type: 'lead' };
    window.wcs.trans(conversion);
  } catch {
    // 전환 수집이 실패해도 기존 링크 이동은 막지 않습니다.
  }
}

export function NaverWcs() {
  const pathname = usePathname();
  const trackedPath = useRef<string | null>(null);

  const trackPage = () => {
    const path = `${window.location.pathname}${window.location.search}`;
    if (trackedPath.current === path || !window.wcs) return;
    trackedPath.current = path;
    runCommonScript();
  };

  useEffect(() => {
    trackPage();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || !isLeadChatLink(href)) return;
      trackLeadClick();
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <Script
      id="naver-wcslog"
      src={WCS_SRC}
      strategy="afterInteractive"
      onLoad={trackPage}
    />
  );
}
