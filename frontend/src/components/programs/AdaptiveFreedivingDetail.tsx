import Link from 'next/link';
import { adaptiveFreediving } from '@/lib/adaptive-freediving';
import { getKakaoChatUrl } from '@/lib/kakao';

const buttonBase =
  'inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

function InquiryLinks({
  tone,
  secondLabel,
  showConsult = true,
}: {
  tone: 'light' | 'dark';
  secondLabel: string;
  showConsult?: boolean;
}) {
  const kakao = getKakaoChatUrl();
  const primary =
    tone === 'light'
      ? 'bg-[#123044] text-white focus-visible:outline-white'
      : 'bg-white text-[#123044] focus-visible:outline-[#123044]';
  const secondary =
    tone === 'light'
      ? 'border border-[#123044]/20 bg-white text-[#123044] focus-visible:outline-[#123044]'
      : 'border border-white/40 text-white focus-visible:outline-white';

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {showConsult ? (
        <Link href="/booking" className={`${buttonBase} ${primary}`}>
          프로그램 상담하기
        </Link>
      ) : null}
      {kakao ? (
        <a href={kakao} target="_blank" rel="noopener noreferrer" className={`${buttonBase} ${secondary}`}>
          {secondLabel}
        </a>
      ) : (
        <Link href="/booking" className={`${buttonBase} ${secondary}`}>
          {secondLabel}
        </Link>
      )}
    </div>
  );
}

function VoucherNote() {
  return (
    <aside className="rounded-[1.5rem] bg-[#123044] px-6 py-6 text-white">
      <p className="text-lg font-semibold tracking-[-0.03em] [word-break:keep-all]">
        {adaptiveFreediving.voucherTitle}
      </p>
      <p className="mt-2 text-sm leading-7 text-[#D7EEF6] [word-break:keep-all] md:text-base md:leading-8">
        {adaptiveFreediving.voucherBody}
      </p>
    </aside>
  );
}

export function AdaptiveFreedivingDetail() {
  return (
    <>
      <section className="ocean-hero pb-16 pt-[calc(var(--header-h)+2.75rem)] md:pb-24 md:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="page-shell grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <p className="text-sm font-semibold tracking-[-0.02em] text-[#123044] [word-break:keep-all] md:text-base">
              {adaptiveFreediving.title}
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700">
              {adaptiveFreediving.english}
            </p>
            <h1 className="mt-4 break-keep text-pretty text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.2] tracking-[-0.04em] text-gray-900 [word-break:keep-all]">
              모두가 같은 방식으로 물을 경험할 필요는 없습니다.
            </h1>
            <p className="mt-5 text-base leading-8 text-gray-600 [word-break:keep-all] md:text-lg">
              물 적응, 생존수영, 프리다이빙, 호흡과 이완을 함께합니다.
            </p>
            <div className="mt-8">
              <InquiryLinks tone="light" secondLabel="교육 문의하기" />
            </div>
          </div>
          <div className="order-1 overflow-hidden rounded-[1.75rem] border border-[#5F7C8A]/10 md:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={adaptiveFreediving.heroImage}
              alt={adaptiveFreediving.heroImageAlt}
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="page-shell max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-gray-900 [word-break:keep-all] md:text-3xl">
            모든 사람에게 같은 수업이 필요한 것은 아닙니다.
          </h2>
          <div className="mt-4 space-y-4 text-base leading-8 text-gray-600 [word-break:keep-all]">
            <p>같은 장애 유형이라도 신체적 특성과 활동 능력, 감각과 의사소통 방식, 물에 대한 경험은 모두 다릅니다.</p>
            <p>MIMIDIVE는 장애 유형만으로 교육 가능 여부를 판단하지 않습니다.</p>
            <p>사전 상담을 통해 참여자의 특성과 필요한 지원을 확인하고, 개인에게 적합한 교육 목표와 방법을 함께 설계합니다.</p>
            <p>물에 대한 낯섦을 줄이고, 몸과 호흡을 이해하며, 안전하게 수중 환경을 경험하도록 돕습니다.</p>
          </div>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="page-shell">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-gray-900 [word-break:keep-all] md:text-3xl">
            세부 교육 프로그램
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {adaptiveFreediving.areas.map((area) => (
              <article key={area.no} className="content-card overflow-hidden rounded-[1.5rem]">
                {'image' in area && area.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={area.image}
                    alt={'imageAlt' in area ? area.imageAlt : ''}
                    className="aspect-[25/11] w-full object-cover object-[center_24%]"
                  />
                ) : null}
                <div className="p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5F7C8A]">{area.no}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700">{area.english}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-gray-900 [word-break:keep-all]">
                  {area.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {area.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 text-gray-700 [word-break:keep-all] md:text-base">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F7C8A]/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {'note' in area && area.note ? (
                  <p className="mt-4 text-sm leading-7 font-medium text-sky-700 [word-break:keep-all]">{area.note}</p>
                ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="page-shell">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5F7C8A]">Program Information</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-gray-900 md:text-3xl">프로그램 운영 안내</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <dl className="content-card divide-y divide-[#5F7C8A]/10 rounded-[1.5rem]">
              {adaptiveFreediving.facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4 md:px-6">
                  <dt className="text-sm font-semibold text-[#123044]">{fact.label}</dt>
                  <dd className="text-sm leading-7 text-gray-700 [word-break:keep-all] md:text-base">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <VoucherNote />
          </div>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="page-shell">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-gray-900 md:text-3xl">교육 진행 과정</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {adaptiveFreediving.steps.map((step) => (
              <li key={step.step} className="content-card rounded-[1.5rem] p-6">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5F7C8A]">{step.step}</p>
                <h3 className="mt-3 text-lg font-semibold tracking-[-0.03em] text-gray-900 [word-break:keep-all]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-700 [word-break:keep-all] md:text-base md:leading-8">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="page-shell max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-gray-900 md:text-3xl">자주 묻는 질문</h2>
          <div className="mt-6 divide-y divide-[#5F7C8A]/10 overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/10 bg-white">
            {adaptiveFreediving.faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="cursor-pointer list-none px-5 py-4 text-base font-semibold text-gray-900 [word-break:keep-all] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#123044] md:px-6 md:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    <span>{faq.question}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-1 h-4 w-4 shrink-0 text-[#5F7C8A] transition-transform duration-200 group-open:rotate-180"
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
                </summary>
                <p className="px-5 pb-5 text-sm leading-7 text-gray-700 [word-break:keep-all] md:px-6 md:text-base md:leading-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y pt-0">
        <div className="page-shell">
          <div className="rounded-[2rem] bg-[#123044] px-6 py-12 text-white md:px-12 md:py-16">
            <h2 className="text-2xl font-semibold tracking-[-0.04em] [word-break:keep-all] md:text-4xl">
              나에게 맞는 수중활동을 시작해 보세요.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D7EEF6] [word-break:keep-all] md:text-base md:leading-8">
              나에게 맞는 속도와 방법으로, 물과 친해지는 첫걸음부터 함께합니다.
            </p>
            <p className="mt-4 text-sm font-semibold text-white [word-break:keep-all] md:text-base">
              {adaptiveFreediving.voucherTitle}. {adaptiveFreediving.voucherBody}
            </p>
            <div className="mt-8">
              <InquiryLinks tone="dark" secondLabel="문의하기" showConsult={false} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
