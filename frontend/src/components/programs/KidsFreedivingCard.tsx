import Link from 'next/link';
import { kidsFreediving } from '@/lib/content';

function PricePlan({
  plan,
}: {
  plan: (typeof kidsFreediving.plans)[number];
}) {
  return (
    <article className="overflow-hidden rounded-[1rem] border border-[#5F7C8A]/10">
      <div className="bg-[#123044] px-4 py-4 text-white md:px-5">
        <h3 className="text-base font-semibold tracking-[-0.03em] md:text-lg">{plan.title}</h3>
        <p className="mt-1 text-sm leading-6 text-[#D7EEF6] [word-break:keep-all]">{plan.description}</p>
      </div>
      <div>
        {plan.rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-start justify-between gap-4 px-4 py-3.5 md:px-5 ${
              row.featured ? 'bg-[#DCECEF]/70' : 'bg-[#FAFAF8]'
            } ${index > 0 ? 'border-t border-[#5F7C8A]/10' : ''}`}
          >
            <div className="min-w-0">
              <p className="text-sm text-gray-700 md:text-base">{row.label}</p>
              {'featured' in row && row.featured ? (
                <p className="mt-1 text-[11px] font-semibold tracking-[0.04em] text-[#5F7C8A]">추천</p>
              ) : null}
            </div>
            <div className="shrink-0 text-right">
              <p className="text-sm font-semibold tabular-nums text-gray-900 md:text-base">{row.price}</p>
              {'perSession' in row && row.perSession ? (
                <p className="mt-1 text-xs tabular-nums text-gray-500">{row.perSession}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function KidsFreedivingPrices() {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">Price</p>
      <p className="mt-3 text-sm leading-6 text-gray-600 [word-break:keep-all] md:text-base md:leading-7">
        표시 금액은 현금가입니다. 회당 50분이며, 수영장 입장료는 별도입니다.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {kidsFreediving.plans.map((plan) => (
          <PricePlan key={plan.title} plan={plan} />
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-[1rem] border border-[#5F7C8A]/10">
        <p className="bg-[#FAFAF8] px-4 py-3 text-sm font-semibold text-gray-900 md:px-5">별도 비용</p>
        {kidsFreediving.extras.map((extra) => (
          <div
            key={extra.label}
            className="flex items-center justify-between gap-4 border-t border-[#5F7C8A]/10 bg-white px-4 py-3.5 md:px-5"
          >
            <span className="text-sm text-gray-600 md:text-base">{extra.label}</span>
            <span className="shrink-0 text-sm font-semibold tabular-nums text-gray-900 md:text-base">
              {extra.price}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm leading-6 text-gray-500 [word-break:keep-all]">
        개인 준비물은 수영복, 수모, 수건, 샤워용품입니다.
      </p>
    </div>
  );
}

export function KidsFreedivingCard() {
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
          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex items-center gap-4 px-5 py-5 md:gap-6 md:px-8 md:py-6">
        <span className="hidden w-8 shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]/50 sm:block">
          01
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-sky-700 sm:text-xs">
              Kids
            </span>
            <h3 className="text-lg font-semibold tracking-[-0.03em] text-gray-900 [word-break:keep-all] md:text-2xl">
              {kidsFreediving.title}
            </h3>
          </div>
          <p className="mt-1.5 text-sm tracking-[0.08em] text-gray-500 md:text-base">
            {kidsFreediving.english}
          </p>
          <p className="mt-1 text-sm leading-6 text-gray-600 [word-break:keep-all]">
            1:1 150,000원부터 · 2인 100,000원부터
          </p>
        </div>

        <span className="shrink-0 text-xs font-semibold text-gray-400 transition group-hover:text-[#5F7C8A] md:text-sm">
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
