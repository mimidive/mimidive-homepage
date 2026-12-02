'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth';

const MENU: { label: string; href?: string }[] = [
  { label: 'MY PROFILE', href: '/student' },
  { label: '수강 정보' },
  { label: '전자서약서', href: '/student/waiver' },
  { label: '안전 서약서', href: '/student/safety' },
  { label: 'MY LOGBOOK' },
  { label: '훈련 기록' },
  { label: '교육 이력' },
  { label: '공지사항', href: '/student/notices' },
  { label: '회원 정보 관리' },
];

export function StudentMenu() {
  const pathname = usePathname();
  const logout = useAuthStore((s) => s.logout);

  return (
    <nav className="content-card h-fit p-4" aria-label="학생 메뉴">
      <ul className="space-y-1 text-sm">
        {MENU.map((item) => {
          const active = item.href === pathname;
          const className = `block rounded-lg px-3 py-2 ${
            active ? 'bg-[#123044] text-white' : item.href ? 'text-[#123044]' : 'text-[#123044]/45'
          }`;
          return (
            <li key={item.label}>
              {item.href ? (
                <Link href={item.href} className={className} aria-current={active ? 'page' : undefined}>
                  {item.label}
                </Link>
              ) : (
                <span className={className}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={logout} className="mt-4 px-3 text-sm text-[#5f7c8a] underline">
        로그아웃
      </button>
    </nav>
  );
}
