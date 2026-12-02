import Link from 'next/link';
import { BRAND, kidsFreediving, trainerProfile, type KidsFreedivingPlan } from '@/lib/content';
import { imageAlt, marketingImages } from '@/lib/marketing-images';

const classFacts = [
  { label: '대상', value: '어린이 및 청소년' },
  { label: '권장 시작 연령', value: '만 4세부터 상담 후 참여' },
  { label: '수업 형태', value: '1:1 개인 수업 (그룹 수업은 상담 후 진행)' },
  { label: '수업 장소', value: '실내 수영장 및 제주 바다' },
  { label: '교육 방식', value: '연령, 발달 단계, 수영 능력과 적응 수준에 따른 맞춤 교육' },
  {
    label: '수업 시간',
    value: '1시간 30분~2시간',
    note: '수업 장소와 수업 전 안전 브리핑 및 실제 교육 시간은 아이의 적응도에 따라 달라질 수 있습니다.',
  },
] as const;

const safetyPoints = [
  { icon: 'child', text: '아이의 발달 단계와 수영 능력 확인' },
  { icon: 'list', text: '수업 전 안전수칙 안내' },
  { icon: 'eye', text: '강사의 직접적인 감독 아래 진행' },
  { icon: 'stop', text: '무리한 잠수 및 숨 참기 강요 금지' },
  { icon: 'heart', text: '아이의 컨디션에 따른 수업 강도 조절' },
  { icon: 'pause', text: '귀 통증이나 불편함 발생 시 즉시 활동 중단' },
  { icon: 'shield', text: '적절한 안전 장비와 수업 환경 확보' },
] as const;

function SafetyIcon({ name }: { name: (typeof safetyPoints)[number]['icon'] | 'float' | 'mask' }) {
  const props = {
    viewBox: '0 0 24 24',
    className: 'h-5 w-5',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (name === 'child') {
    return (
      <svg {...props}>
        <circle cx="12" cy="8" r="3" />
        <path d="M6.5 19c1.1-2.8 3-4.2 5.5-4.2s4.4 1.4 5.5 4.2" />
      </svg>
    );
  }
  if (name === 'list') {
    return (
      <svg {...props}>
        <path d="M8 7h9M8 12h9M8 17h9" />
        <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" />
      </svg>
    );
  }
  if (name === 'eye') {
    return (
      <svg {...props}>
        <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    );
  }
  if (name === 'stop') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="8" />
        <path d="m7.5 7.5 9 9" />
      </svg>
    );
  }
  if (name === 'heart') {
    return (
      <svg {...props}>
        <path d="M12 19s-6.2-3.8-6.2-8.1A3.4 3.4 0 0 1 12 8.2a3.4 3.4 0 0 1 6.2 2.7C18.2 15.2 12 19 12 19Z" />
      </svg>
    );
  }
  if (name === 'pause') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="8" />
        <path d="M10 9v6M14 9v6" />
      </svg>
    );
  }
  if (name === 'shield') {
    return (
      <svg {...props}>
        <path d="M12 3.5 19 6.2v5.3c0 4.2-2.8 7.1-7 8.9-4.2-1.8-7-4.7-7-8.9V6.2L12 3.5Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (name === 'float') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v3.2M12 17.3v3.2M3.5 12h3.2M17.3 12h3.2M6 6l2.2 2.2M15.8 15.8 18 18M18 6l-2.2 2.2M8.2 15.8 6 18" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M4 14.5c2.2-4.2 4.4-6.3 8-6.3s5.8 2.1 8 6.3" />
      <path d="M8 14.5c1-1.8 2.2-2.7 4-2.7s3 .9 4 2.7" />
      <path d="M3 17.5h18" />
    </svg>
  );
}

function PriceRows({ plan }: { plan: KidsFreedivingPlan }) {
  return (
    <div>
      {plan.rows.map((row, index) => (
        <div
          key={row.label}
          className={`flex items-center justify-between gap-4 px-5 py-4 md:px-6 ${
            row.featured ? 'bg-[#DCECEF]/70' : 'bg-[#FAFAF8]'
          } ${index > 0 ? 'border-t border-[#5F7C8A]/10' : ''}`}
        >
          <div>
            <p className="text-sm text-gray-700 md:text-base">{row.label}</p>
            {row.featured ? (
              <p className="mt-1 inline-flex rounded-full bg-[#123044] px-2 py-0.5 text-[10px] font-semibold tracking-[0.04em] text-[#FAFAF8]">
                추천
              </p>
            ) : null}
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold tabular-nums tracking-[-0.03em] text-gray-900 md:text-xl">
              {row.price}
            </p>
            {row.perSession ? (
              <p className="mt-1 text-xs tabular-nums text-gray-500">{row.perSession}</p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function PriceHeading({ plan }: { plan: KidsFreedivingPlan }) {
  return (
    <>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7EEF6]">{plan.english}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em]">{plan.title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#D7EEF6] [word-break:keep-all]">{plan.description}</p>
    </>
  );
}

function PriceTable({ plan, collapsible = false }: { plan: KidsFreedivingPlan; collapsible?: boolean }) {
  if (!collapsible) {
    return (
      <article className="overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/10 bg-white">
        <div className="bg-[#123044] px-5 py-5 text-white md:px-6">
          <PriceHeading plan={plan} />
        </div>
        <PriceRows plan={plan} />
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/10 bg-white">
      <details className="group">
        <summary className="cursor-pointer list-none bg-[#123044] px-5 py-5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white md:px-6 [&::-webkit-details-marker]:hidden">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <PriceHeading plan={plan} />
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 transition-transform duration-200 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
              <p className="text-xs font-semibold text-[#D7EEF6] group-open:hidden">눌러서 가격 보기</p>
            </div>
          </div>
        </summary>
        <PriceRows plan={plan} />
      </details>
    </article>
  );
}

export function KidsFreedivingDetail() {
  const [privateClass, groupClass] = kidsFreediving.plans;

  return (
    <>
      <section className="ocean-hero pb-16 pt-[calc(var(--header-h)+2.75rem)] md:pb-24 md:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="page-shell grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-700">
              {kidsFreediving.english}
            </p>
            <h1 className="mt-4 break-keep text-pretty text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.16] tracking-[-0.04em] text-gray-900 [word-break:keep-all]">
              물과 친해지고, 바다를 배우다.
            </h1>
            <p className="mt-5 text-base leading-8 text-gray-600 [word-break:keep-all] md:text-lg">
              아이들의 첫 물 경험부터 생존수영과 해양환경 교육까지. 안전하고 즐거운 물속 경험을 만들어갑니다.
            </p>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] border border-[#5F7C8A]/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={kidsFreediving.heroImage}
              alt={kidsFreediving.heroImageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="kids-intro" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <div className="mx-auto max-w-3xl">
          <div className="content-card rounded-[2rem] p-6 md:p-12">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-sky-700">
              <svg viewBox="0 0 80 48" className="h-8 w-12 shrink-0" fill="currentColor" aria-hidden="true">
                <path d="M72 20c-2.2-.8-6-.4-8 1.4 1.2-6.4-2.2-12.6-8.4-14.6-1.6 4.2-.4 8.2 2.6 10.4-6.2 1.2-12.2 4.6-16.2 9.6-2.8 3.6-3.6 8.2-1.6 12 4.2-2.6 9.2-3.4 14-2.2-1.2 4.2.8 8.4 4.6 9.6 3.2-4 2.6-9 .2-12.8 6.2-.6 12.2-3.6 16-8.6 2.2 2.2 5.8 3.2 9 2.2-1.4-2.4-3.8-4-6.4-4.6 3.2-1 5.4-3.6 5.6-6.6-2 .8-4.2.8-6 .2 1.2-2 1.6-4.2 1.4-6.4z" />
                <path d="M18 30c-4.2 1-8.4 4.2-10.6 8.4 4.2-1.2 7.2-.2 9.2 2.2-4.4 2.2-8.6 2.4-12.6.4 5.2 1.2 9.4 4.4 11.4 8.6.2-4.4 2.4-8.4 6.2-10.6-2.2-2.4-3.2-5.6-3.6-9z" />
                <circle cx="60" cy="18.5" r="1.5" fill="white" />
              </svg>
              키즈 프리다이빙
            </h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-gray-700 [word-break:keep-all] md:text-lg md:leading-9">
              <p>
                미미다이브 키즈 프리다이빙은 어린이의 눈높이에 맞춘 교육으로 물에 대한 친밀감과 자신감을 키우고, 호흡과 신체 움직임을 이해하며 안전한 물놀이 습관을 배우는 프로그램입니다.
              </p>
              <p>
                단순히 잠수하는 기술을 배우는 것을 넘어 물속에서 새로운 경험을 하고 도전하는 즐거움을 알아갑니다.
              </p>
            </div>
          </div>
          </div>
        </div>
      </section>

      <section id="kids-class" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kids-briefing.jpg"
              alt="강사가 어린이들에게 노트북으로 바닷속 모습을 설명하는 수업"
              className="aspect-[3/2] w-full object-cover object-center"
            />
          </div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]">Kids Class</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-gray-900 [word-break:keep-all] md:text-3xl">
            교육 대상 및 수업 방식
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 [word-break:keep-all] md:text-base md:leading-8">
            모든 어린이가 같은 속도로 진도를 나가지 않습니다. 아이의 상태에 맞춰 교육 단계를 조절합니다.
          </p>
          <dl className="content-card mt-6 divide-y divide-[#5F7C8A]/10 rounded-[1.5rem]">
            {classFacts.map((fact) => (
              <div key={fact.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4 md:px-6">
                <dt className="text-sm font-semibold text-[#123044]">{fact.label}</dt>
                <dd className="text-sm leading-6 text-gray-700 [word-break:keep-all] md:text-base">
                  {fact.value}
                  {'note' in fact ? (
                    <span className="mt-1 block text-sm leading-6 text-gray-500 [word-break:keep-all]">
                      {fact.note}
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>

      <section id="kids-safety" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]">Kids Safety</p>
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-[-0.04em] text-gray-900 [word-break:keep-all] md:text-3xl">
            어린이 교육은 기록이나 잠수 깊이를 목표로 하지 않습니다.
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="content-card rounded-[1.5rem] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                  <SafetyIcon name="float" />
                </span>
                <h3 className="text-base font-semibold text-gray-900">생존수영</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-gray-700 [word-break:keep-all] md:text-base md:leading-8">
                물 위에서 쉬고, 뜨고, 이동하고, 도움을 요청하는 안전 교육입니다.
              </p>
            </article>
            <article className="content-card rounded-[1.5rem] p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-700">
                  <SafetyIcon name="mask" />
                </span>
                <h3 className="text-base font-semibold text-gray-900">프리다이빙 체험</h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-gray-700 [word-break:keep-all] md:text-base md:leading-8">
                강사가 옆에서 보는 수중 적응과 기초 움직임입니다. 아이가 혼자 잠수하거나 숨을 참도록 이끌지 않습니다.
              </p>
            </article>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {safetyPoints.map((point) => (
              <li
                key={point.text}
                className="flex items-center gap-3 rounded-[1.25rem] border border-[#5F7C8A]/10 bg-[#FAFAF8] px-4 py-3 text-sm leading-6 text-gray-700 [word-break:keep-all]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sky-700 ring-1 ring-sky-700/10">
                  <SafetyIcon name={point.icon} />
                </span>
                <span>{point.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kids-curriculum" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]">Curriculum</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-gray-900 md:text-3xl">
            단계별 교육 커리큘럼
          </h2>
          <div className="mt-8 space-y-6">
            {kidsFreediving.sessions.map((session) => (
              <article
                key={session.step}
                className="overflow-hidden rounded-[1.75rem] border border-[#5F7C8A]/10 bg-[#FAFAF8]"
              >
                <div>
                  <div className="relative">
                    {'images' in session && session.images ? (
                      <div className="grid sm:grid-cols-2">
                        {session.images.map((photo) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={photo.src}
                            src={photo.src}
                            alt={photo.alt}
                            className="aspect-[3/2] w-full object-cover"
                          />
                        ))}
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={session.image}
                        alt={session.imageAlt}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F7C8A]">
                      {session.step}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-gray-900 [word-break:keep-all] md:text-2xl">
                      {session.title} · {session.subtitle}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">
                      {session.english}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-gray-600 [word-break:keep-all] md:text-base md:leading-8">
                      {session.summary}
                    </p>
                    <details className="group mt-5">
                      <summary className="inline-flex cursor-pointer list-none text-sm font-semibold text-[#5F7C8A] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123044] [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">상세 내용 더보기</span>
                        <span className="hidden group-open:inline">접기</span>
                      </summary>
                      <div className="mt-6 space-y-5">
                        {session.items.map((item) => (
                          <div key={item.title}>
                            <h4 className="text-sm font-semibold text-gray-900 md:text-base">{item.title}</h4>
                            <ul className="mt-2 space-y-1.5">
                              {item.details.map((detail) => (
                                <li
                                  key={detail}
                                  className="flex gap-3 text-sm leading-6 text-gray-600 [word-break:keep-all] md:text-base md:leading-7"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F7C8A]/45" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <p className="mt-6 text-sm font-semibold leading-7 text-[#123044] [word-break:keep-all]">
                        교육 목표: {session.goal}
                      </p>
                      {'note' in session && session.note ? (
                        <p className="mt-3 text-sm leading-7 text-gray-500 [word-break:keep-all]">
                          {session.note}
                        </p>
                      ) : null}
                    </details>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section id="kids-price" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-gray-900 md:text-3xl">수업료</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 [word-break:keep-all] md:text-base">
            표시 금액은 현금가입니다. 
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {privateClass ? <PriceTable plan={privateClass} /> : null}
            {groupClass ? <PriceTable plan={groupClass} collapsible /> : null}
          </div>
          <div className="mt-5 flex justify-end">
            <p className="inline-flex rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 ring-1 ring-sky-700/15 [word-break:keep-all] md:text-base">
              가족 수업은 별도 문의입니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <article className="content-card rounded-[1.5rem] p-6 md:p-8">
            <h2 className="text-lg font-semibold tracking-[-0.03em] text-gray-900">시설 이용 및 추가 비용</h2>
            <ul className="mt-4 space-y-2">
              {kidsFreediving.extras.map((extra) => (
                <li key={extra.label} className="text-sm text-gray-700 md:text-base">
                  {extra.label}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-sky-700">수업료와 별도 · 문의</p>
          </article>
        </div>
      </section>

      <section id="kids-instructor" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <article className="content-card rounded-[1.75rem] p-6 md:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="w-36 shrink-0 overflow-hidden rounded-[1.25rem] sm:w-44">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={marketingImages.instructorPortrait}
                  alt={imageAlt.instructor}
                  className="aspect-[4/5] w-full object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]">Instructor</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-gray-900">{trainerProfile.name}</h2>
                <p className="mt-2 text-sm text-gray-500">{trainerProfile.title}</p>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-600 [word-break:keep-all] md:text-base md:leading-8">
                  어린이 수업에서는 안전, 세심한 관찰, 아이마다 다른 속도에 맞춘 지도를 먼저 둡니다.
                </p>
                <ul className="mt-5 space-y-2">
                  {trainerProfile.credentials.map((item) => (
                    <li key={item} className="text-sm leading-7 text-gray-700 md:text-base">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/instructor/intro" className="mt-6 inline-block text-sm font-semibold text-sky-700">
                  강사 소개 보기 →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="kids-contact" className="section-y scroll-mt-[calc(var(--header-h)+8rem)] pt-0 sm:scroll-mt-[calc(var(--header-h)+9.5rem)]">
        <div className="page-shell">
          <div className="overflow-hidden rounded-[2rem] bg-[#123044] text-white md:grid md:grid-cols-2 md:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/kids-closing.jpg"
              alt="마스크와 스노클을 쓰고 물속에서 웃는 두 어린이"
              className="aspect-[16/9] w-full object-cover object-center"
            />
            <div className="px-6 py-12 text-center md:px-12 md:py-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D7EEF6]">MIMIDIVE KIDS</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] [word-break:keep-all] md:text-4xl">
                작은 도전이 만드는 큰 자신감.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#D7EEF6] [word-break:keep-all] md:text-base md:leading-8">
                아이에게 새로운 물속 세상을 경험하게 해주세요.
              </p>
              <p className="mt-3 text-sm font-semibold text-white">키즈 프리다이빙 상담 및 예약 문의</p>
              <Link
                href="/booking"
                className="mx-auto mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-[#123044]"
              >
                수업 일정 및 상담 문의하기
              </Link>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-semibold text-[#D7EEF6]">
                <a href={BRAND.kakaoChatUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  카카오톡 상담
                </a>
                <a href={`tel:${BRAND.phone.replace(/-/g, '')}`} className="underline-offset-4 hover:underline">
                  {BRAND.phone}
                </a>
                <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  인스타그램
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
