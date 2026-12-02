import Link from 'next/link';
import { adaptiveFreediving } from '@/lib/adaptive-freediving';

export function AdaptiveFreedivingCard({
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
      href={adaptiveFreediving.href}
      className="group block max-w-3xl overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/10 bg-[#FAFAF8] transition hover:border-[#5F7C8A]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123044]"
    >
      <div className="relative aspect-[25/11] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={adaptiveFreediving.image}
          alt={adaptiveFreediving.imageAlt}
          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="px-5 py-5 md:px-8 md:py-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#5F7C8A]">01</p>
        <h2
          id={headingId}
          className="mt-2 break-keep text-pretty text-[clamp(1.375rem,3.5vw,1.875rem)] font-semibold tracking-[-0.04em] text-[#1A1A1A] [word-break:keep-all]"
        >
          {title}
        </h2>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-700">
          {adaptiveFreediving.english}
        </p>
        <p className="mt-3 break-keep text-base leading-7 text-gray-600 [word-break:keep-all] md:leading-8">
          {subtitle}
        </p>
      </div>

      <ul className="space-y-2 border-t border-[#5F7C8A]/12 px-5 py-5 md:px-8 md:py-6">
        {adaptiveFreediving.topics.map((topic) => (
          <li
            key={topic}
            className="flex gap-3 text-sm leading-6 text-gray-700 [word-break:keep-all] md:text-base md:leading-7"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F7C8A]/50" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>

      <p className="border-t border-[#5F7C8A]/12 px-5 py-4 text-right text-sm font-semibold text-[#5F7C8A] transition group-hover:text-[#123044] md:px-8">
        자세히 보기 →
      </p>
    </Link>
  );
}
