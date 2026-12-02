import { ProgramSectionHero } from '@/components/programs/ProgramSectionHero';
import { PageHero } from '@/components/ui/PageHero';
import { getKakaoChatUrl } from '@/lib/kakao';
import { accommodationGallery, stayRoomSlides } from '@/lib/marketing-images';
import type { Metadata } from 'next';
import Link from 'next/link';
import { staticPageMetadata } from '@/lib/seo';

export const metadata: Metadata = staticPageMetadata.accommodation;

const bodyCopy =
  '제주에서 프리다이빙 단기 체류부터 한달살기·장기 체류까지, 체류 기간·인원·예산·목표 과정을 카카오톡으로 편하게 알려주시면 맞춤 상담해 드립니다.';

export default function AccommodationPage() {
  const consultHref = getKakaoChatUrl() ?? '/booking';

  return (
    <>
      <PageHero
        eyebrow="Stay"
        title="숙소 안내"
        description={bodyCopy}
        compact
        slides={stayRoomSlides}
      />

      <section className="pb-20 md:pb-28">
        <div className="page-shell">
          <ProgramSectionHero config={{ gallery: accommodationGallery }} />
          <div className="flex justify-center">
            <Link
              href={consultHref}
              className="cta-button rounded-full px-8 py-3.5 text-center text-sm font-semibold transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              숙소·제주살기 문의
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
