import Link from 'next/link';
import { kidsFreediving } from '@/lib/content';

export function KidsFreedivingCard({
  headingId,
  title,
  subtitle,
}: {
  headingId: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Link
      href={kidsFreediving.href}
      className="group block overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/10 bg-[#FAFAF8] transition hover:border-[#5F7C8A]/30"
    >
      <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={kidsFreediving.image}
          alt={kidsFreediving.imageAlt}
          className="h-full w-full object-cover object-[center_40%] transition duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex items-start gap-4 px-5 py-5 md:gap-6 md:px-8 md:py-6">
        <span className="hidden w-8 shrink-0 pt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]/50 sm:block">
          01
        </span>

        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-sky-700 sm:text-xs">
            Kids
          </span>
          <h2
            id={headingId}
            className="mt-2 break-keep text-pretty text-[clamp(1.375rem,3.5vw,1.875rem)] font-semibold tracking-[-0.04em] text-[#1A1A1A] [word-break:keep-all]"
          >
            {title}
          </h2>
          <p className="mt-2 break-keep text-base leading-7 text-gray-600 [word-break:keep-all] md:leading-8">
            {subtitle}
          </p>
          <p className="mt-1.5 text-sm leading-6 text-gray-600 [word-break:keep-all] md:text-base md:leading-7">
            만 4세 이상 어린이를 위한 생존수영 프리다이빙 체험, 교육 프로그램
          </p>
        </div>

        <span className="shrink-0 pt-1 text-xs font-semibold text-gray-400 transition group-hover:text-[#5F7C8A] md:text-sm">
          자세히 보기 →
        </span>
      </div>

      <ul className="space-y-2 border-t border-[#5F7C8A]/12 px-5 py-5 md:px-8 md:py-6">
        {kidsFreediving.topics.map((topic) => (
          <li
            key={topic}
            className="flex gap-3 text-sm leading-6 text-gray-700 [word-break:keep-all] md:text-base md:leading-7"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F7C8A]/50" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>
    </Link>
  );
}
