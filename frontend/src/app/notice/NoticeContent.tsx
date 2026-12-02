'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

const STUDENT_PASSWORD = '1004';

export default function NoticePage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.trim() === STUDENT_PASSWORD) {
      setUnlocked(true);
      setError('');
      return;
    }

    setError('비밀번호가 맞지 않습니다. 다시 입력해 주세요.');
  };

  return (
    <>
      <section className="bg-[#FAFAF8] pb-10 pt-[calc(var(--header-h)+3rem)] md:pb-12 md:pt-[calc(var(--header-h)+4rem)]">
        <div className="page-shell">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#5F7C8A]">
            Student Only
          </p>
          <h1 className="mt-5 break-keep text-pretty text-[clamp(2rem,5.5vw,3.75rem)] font-semibold leading-[1.16] tracking-[-0.04em] text-gray-900 [word-break:keep-all] md:leading-[1.1]">
            미미다이브 수강생 전용
          </h1>
          <p className="mt-5 max-w-2xl break-keep text-pretty text-base leading-8 text-gray-600 [word-break:keep-all] md:text-lg md:leading-9">
            수강생에게 필요한 교육 안내와 공지사항을 확인할 수 있는 공간입니다.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="page-shell">
          {!unlocked ? (
            <form
              onSubmit={handleSubmit}
              className="content-card mx-auto max-w-md rounded-[1.75rem] p-6 md:p-8"
            >
              <label htmlFor="student-password" className="block text-sm font-semibold text-gray-900">
                수강생 전용 비밀번호
              </label>
              <input
                id="student-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-3 w-full rounded-2xl border border-[#5F7C8A]/15 bg-white px-4 py-3 text-base text-gray-900 outline-none transition focus:border-[#5F7C8A] focus:ring-4 focus:ring-[#5F7C8A]/10"
                placeholder="비밀번호 입력"
              />
              {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-[#5F7C8A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4f6e7c]"
              >
                입장하기
              </button>
            </form>
          ) : (
            <div className="content-card mx-auto max-w-lg space-y-4 p-6 md:p-8">
              <p className="text-sm leading-7 text-gray-700">
                수강 안내는 학생 센터 공지사항에서, 안전 교육 서약서는 안전 서약서에서 확인할 수 있습니다.
              </p>
              <Link href="/student/notices" className="cta-button">
                공지사항으로 이동
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
