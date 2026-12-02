import { adaptiveFreediving } from '@/lib/adaptive-freediving';
import { marketingImages } from '@/lib/marketing-images';

export const BRAND = {
  name: '미미다이브 프리다이빙',
  nameEn: 'MIMIDIVE',
  representative: '김혜미',
  location: '제주특별자치도 서귀포시 말질로170번길 4-1, 1층',
  email: 'mimifreediving@gmail.com',
  phone: '010-3111-4140',
  kakao: '미미다이브',
  /** 카카오 비즈니스 채널 1:1 채팅 URL */
  kakaoChatUrl: 'https://pf.kakao.com/_xkzTMxj/chat',
  instagram: 'mimidive',
  instagramUrl: 'https://www.instagram.com/mimidive',
  youtube: 'mimidive',
  youtubeUrl: 'https://www.youtube.com/@mimidive',
  blogUrl: 'https://m.blog.naver.com/mimidive',
  tagline: '제주 프리다이빙 교육',
  subTagline:
    '대한민국 아시아 신기록·국가대표 김혜미 트레이너의 소수정예 교육. 입문, 자격증, 트레이닝 과정 운영.',
  slogan: 'Breath Better, Dive Deeper.',
} as const;

export const stats = [
  {
    value: '한국 신기록 달성',
    label: '총 12회, 현재 여자 노핀 한국 1등',
    detail: '노핀 종목 기술과 경기 경험 기반 교육.',
  },
  {
    value: '아시아 신기록',
    label: '대한민국 AIDA,CAMS 국가대표 선수',
    detail: 'AIDA, CAMS 대회 경험 기반 수업.',
  },
  {
    value: 'AIDA 트레이너',
    label: 'Instructor Trainer',
    detail: '강사 교육 기준의 이론 및 실습 구성.',
  },
  {
    value: '11년 바다경력',
    label: '무사고 교육 운영',
    detail: '해양 조건과 수강생 컨디션 확인 후 진행.',
  },
] as const;

export const coreBenefits = [
  '발차기, 유선형, 이퀄라이징 개인 피드백',
  '제주도 중심의 제주 해양 조건 확인',
  '호흡 루틴, 버디 시스템, 안전 절차 교육',
  '수업 전 안내와 수업 후 연습 방향 정리',
] as const;

export const trainerProfile = {
  name: '김혜미',
  title: '대표 강사 트레이너 · AIDA Instructor Trainer',
  credentials: [
    '대한민국 AIDA, CMAS 국가대표 선수',
    '프리다이빙 노핀 아시아 신기록 보유',
    '한국 신기록 11회 달성',
    'AIDA Instructor Trainer',
    '11년 무사고 교육 운영',
  ],
} as const;

export const proofCards = [
  {
    icon: '🏅',
    title: '검증된 강사',
    body: '아시아 신기록과 한국 신기록 11회. 경기 경험 기반 자세·호흡 지도.',
  },
  {
    icon: '🛟',
    title: '안전 관리',
    body: '컨디션, 장비, 날씨, 수면 동선 확인 후 수업 진행.',
  },
  {
    icon: '🌊',
    title: '제주 해양 환경',
    body: '조류, 시야, 기상 조건 기준 교육 범위 설정.',
  },
  {
    icon: '📷',
    title: '영상 피드백',
    body: '수중 촬영 기반 자세, 긴장도, 이퀄라이징 타이밍 확인.',
  },
] as const;

export const conversionCards = [
  {
    concern: '입문 가능 여부',
    answer: '수영 실력과 물 공포 여부 확인 후 적합 과정 배정.',
  },
  {
    concern: '안전 기준',
    answer: '버디 시스템, 수면 감시, 장비 점검 우선 교육.',
  },
  {
    concern: '포함 내용',
    answer: '강사 지도, 수중 촬영, 개인 피드백 포함.',
  },
] as const;

export const instructorTimeline = [
  {
    year: '2016',
    title: '프리다이빙 시작',
    body: '프리다이빙 훈련 시작. 호흡과 움직임 기록.',
  },
  {
    year: '2017-2019',
    title: '국내외 대회 출전',
    body: '대회 경험 기반 루틴과 안전 절차 체계화.',
  },
  {
    year: '국가대표',
    title: '대한민국 노핀 국가대표 선발',
    body: '노핀 종목 대한민국 국가대표 선발.',
  },
  {
    year: 'Record',
    title: '아시아 신기록 및 한국 신기록 11회',
    body: '기록 달성 경험 기반 레벨별 교육.',
  },
  {
    year: 'Now',
    title: '제주에서 교육 활동',
    body: '제주도 기반 입문·강사 과정 운영.',
  },
] as const;

export const careerMilestones = [
  { label: '2016', title: '프리다이빙 시작' },
  { label: 'National', title: 'AIDA·CMAS · 대한민국 노핀 국가대표' },
  { label: 'Record', title: '한국 신기록 12회 · 아시아 신기록' },
  { label: 'World', title: 'AIDA·CMAS 월드챔피언십 국가대표' },
  { label: 'AIDA', title: 'AIDA Instructor Trainer' },
  { label: 'Now', title: '미미다이브 대표 강사' },
] as const;

export const recordHighlights = [
  { label: '아시아 신기록', detail: 'DNF 180m · 2025' },
  { label: '한국 신기록', detail: '노핀·모노핀 종목 12회' },
  { label: '국가대표', detail: 'AIDA · CMAS 월드챔피언십' },
  { label: '교육 자격', detail: 'AIDA Instructor Trainer' },
] as const;

export type CompetitionEntry = {
  event: string;
  result: string;
  highlight?: boolean;
};

export type CompetitionYear = {
  year: number;
  summary?: string;
  entries: readonly CompetitionEntry[];
};

export const competitionHistory: readonly CompetitionYear[] = [
  {
    year: 2026,
    entries: [
      { event: 'AIDA Korea National Championship', result: 'DNF 노핀 2위', highlight: true },
    ],
  },
  {
    year: 2025,
    summary: '아시아 기록 경신 · 한국 신기록 경신',
    entries: [
      { event: 'AIDA RAUM Pool Competition (2월)', result: '출전' },
      { event: 'AIDA RAUM Pool Competition (3월)', result: '출전' },
      { event: '2nd AIDA WCS CUP', result: '출전' },
      { event: 'AIDA Korea National Championship', result: '출전' },
      {
        event: 'AIDA 2025 3월 월간프리다이빙',
        result: '아시아 여자 신기록 경신 (DNF 180m)',
        highlight: true,
      },
      { event: 'AIDA RAUM ENC Pool Competition (4월)', result: '출전' },
      { event: 'AIDA RAUM ENC Pool Competition (5월)', result: '출전' },
      { event: 'AIDA RAUM ENC Pool Competition (6월)', result: '출전' },
      {
        event: '2025 JEJU International Freediving Masters',
        result: '여자 DNF 1위 (144m)',
        highlight: true,
      },
    ],
  },
  {
    year: 2024,
    summary: 'CMAS·AIDA 국가대표 · 한국 신기록 경신 (노핀 수심, 노핀 인도어)',
    entries: [
      {
        event: '32nd AIDA Freediving World Championship',
        result: '국가대표 출전',
        highlight: true,
      },
      {
        event: 'CMAS Freediving World Championship',
        result:
          '국가대표 출전 · DNF 143m 한국 여자 노핀 신기록 · DYN 209.5m 한국 여자 모노핀 신기록',
        highlight: true,
      },
      {
        event: 'JEJU Freediving Masters AIDA Pool Competition',
        result: 'STA 1위 (5분 37초)',
        highlight: true,
      },
    ],
  },
  {
    year: 2023,
    summary: 'CMAS·AIDA 국가대표 · 한국 신기록 경신 (모노핀, 노핀 인도어)',
    entries: [
      {
        event: '9th AIDA Panglao Pool Games',
        result: 'DNF 135m 국내 여자 노핀 신기록',
        highlight: true,
      },
      {
        event: 'AIDA Anilao Freediving Pool Cup',
        result: '종합 1위 · 여자부 1위 · 노핀 1위 · DNF 155m 국내 여자 노핀 신기록',
        highlight: true,
      },
      {
        event: '30th AIDA Pool World Championship',
        result:
          '국가대표 출전 · DNF 162m 국내 여자 노핀 신기록 · DYN 214m 국내 여자 모노핀 신기록',
        highlight: true,
      },
      {
        event: '14th AIDA Panglao Depth Games',
        result: '한국 여자 CNF 신기록 연속 2회 수립 (54m, 57m)',
        highlight: true,
      },
      {
        event: '15th AIDA Panglao Depth Games',
        result: 'CWT 90m 기록',
        highlight: true,
      },
      {
        event: 'CMAS 국가대표 선발전',
        result: '여자 종합 1위 · DYN 202m 여자 1위 신기록 · DNF 142m 여자 1위 신기록',
        highlight: true,
      },
    ],
  },
  {
    year: 2021,
    entries: [
      { event: 'AIDA Freediving World Cup October', result: '여자 종합 1위', highlight: true },
      { event: 'AIDA Freediving World Cup November', result: '여자 종합 3위 · CWT 3위' },
    ],
  },
  {
    year: 2020,
    entries: [
      {
        event: 'AIDA Indoor Competition',
        result: '여자 종합 1위 · DNF 1위 · STA 2위 · DYN 3위',
        highlight: true,
      },
      { event: 'Blue Ocean Pool Competition', result: '여자 종합 1위', highlight: true },
      { event: 'AIDA Dahab Apnea October Competition', result: '' },
    ],
  },
  {
    year: 2019,
    entries: [
      {
        event: 'CMAS 무호흡 선수권대회',
        result: '여자 종합 2위 · STA 1위 · DYN 2위 · DNF 3위',
        highlight: true,
      },
    ],
  },
  {
    year: 2018,
    entries: [{ event: 'Red C Cup (12th Edition)', result: '' }],
  },
  {
    year: 2017,
    entries: [
      { event: 'Red C Cup (9th Edition)', result: '' },
      { event: '첫 국제대회 출전', result: '국제 대회 데뷔', highlight: true },
    ],
  },
] as const;

export type ProgramCategory = 'intro' | 'cert' | 'training' | 'instructor' | 'special';

export const programNavItems = [
  { id: 'programs-recommended', label: '추천 코스', shortLabel: '추천 코스' },
  { id: 'programs-cert', label: '자격증 코스', shortLabel: '자격증' },
  { id: 'programs-advanced', label: '심화 코스', shortLabel: '심화' },
  { id: 'programs-experience', label: '체험, 펀 스페셜', shortLabel: '체험, 펀 스페셜' },
  { id: 'programs-kids', label: '어린이', shortLabel: '어린이' },
  { id: 'programs-adaptive', label: '장애인 맞춤형 수중활동 교육', shortLabel: '장애인 수중활동' },
] as const;

export type ProgramNavId = (typeof programNavItems)[number]['id'];

const courseSlugNavAliases: Record<string, ProgramNavId> = {
  depth: 'programs-advanced',
  indoor: 'programs-advanced',
};

export function programNavIdForCourse(slug: string): ProgramNavId | null {
  const alias = courseSlugNavAliases[slug];
  if (alias) return alias;

  for (const section of programSections) {
    if ((section.slugs as readonly string[]).includes(slug)) {
      return section.id;
    }
  }

  return null;
}

export const programSections = [
  {
    id: 'programs-cert' as const,
    title: '자격증 코스',
    subtitle: '국제공인 자격증이 발급되는 코스 과정입니다.',
    slugs: ['aida1', 'aida2', 'aida3', 'aida4', 'instructor'] as const,
  },
  {
    id: 'programs-advanced' as const,
    title: '심화 코스',
    subtitle: '노핀, 인도어·수심 트레이닝, 온라인 코칭 등 실력 향상 과정',
    slugs: ['nofin', 'training', 'online-coaching'] as const,
  },
  {
    id: 'programs-experience' as const,
    title: '체험, 펀 스페셜',
    subtitle: '펀다이빙, 체험다이빙, 제주한달살기, 횟수권 트레이닝',
    slugs: ['fun', 'intro-dive', 'long-stay-package', 'membership'] as const,
  },
  {
    id: 'programs-kids' as const,
    title: '키즈 프리다이빙',
    subtitle: '생존수영을 배우고, 물놀이와 수중 체험을 합니다.',
    slugs: ['kids-freediving'] as const,
  },
  {
    id: 'programs-adaptive' as const,
    title: '장애인 맞춤형 수중활동 교육',
    subtitle: '사전 상담 후 물 적응, 생존수영, 프리다이빙을 개인에게 맞게 구성합니다.',
    slugs: ['adaptive-freediving'] as const,
  },
] as const;

/** @deprecated Use programNavItems — kept for ?tab= URL compatibility */
export const programTabs = [
  { id: 'all', label: '전체' },
  { id: 'intro', label: '입문·초보' },
  { id: 'cert', label: '자격증' },
  { id: 'training', label: '트레이닝' },
  { id: 'instructor', label: '강사' },
] as const;

export type ProgramTabId = (typeof programTabs)[number]['id'];

const tabToSectionId: Record<Exclude<ProgramTabId, 'all'>, ProgramNavId> = {
  intro: 'programs-experience',
  cert: 'programs-cert',
  training: 'programs-advanced',
  instructor: 'programs-cert',
};

export function programTabToSectionId(tab: ProgramTabId): ProgramNavId | 'level-intro-package' | null {
  if (tab === 'all') return null;
  return tabToSectionId[tab];
}

export const PROGRAMS_START_ANCHOR = '/programs#programs-recommended' as const;
export const PROGRAMS_INTRO_HREF = PROGRAMS_START_ANCHOR;

export const programsPage = {
  title: '교육 과정',
  subtitle: '제주 프리다이빙 교육 — 입문부터 심화까지',
  closingConsult:
    '어떤 과정이 맞을지 모르시겠다면, 편하게 상담해 주세요. 상담을 통해 적합한 프로그램을 안내해 드립니다.',
  closingCta: '카카오톡 상담하기',
} as const;

export const HOME_GETTING_STARTED_ANCHOR = PROGRAMS_START_ANCHOR;
export const HOME_PACKAGE_ANCHOR = '/programs#level-intro-package' as const;
export const PROGRAMS_CERT_ANCHOR = '/programs#programs-cert' as const;

export const homeCta = {
  programsEntry: {
    label: '교육 프로그램 바로가기',
    href: PROGRAMS_START_ANCHOR,
  },
  packageInquiry: {
    label: '전체 교육 프로그램 보기',
    href: '/programs',
  },
  freeConsultation: {
    label: '카카오톡 상담하기',
    href: BRAND.kakaoChatUrl,
  },
} as const;

export const concernsBridge = '이 고민, 수준과 관계없이 누구에게나 올 수 있습니다.';

export const homeMoments = {
  eyebrow: 'Jeju Moments',
  title: '같은 고민을 나눈 수강생들',
  subtitle: '수강생들의 리얼 교육 후기',
} as const;

export const courseProgression =
  '체험다이빙 → Level 1 → Level 1+2 패키지(가장 많이 선택) → Level 2~';

export const priceComparison = {
  experience: { label: '체험다이빙', price: '130,000원~' },
  level1: { label: 'Level 1', price: '200,000원' },
  note: '5만원 더 투자하면 정식 레벨교육으로 시작할 수 있습니다.',
} as const;

export const levelIntroPackage = {
  packageEyebrow: '가장 인기',
  packageLead: 'Level 1·2를 연속으로 이수할 때 가장 많이 선택하는 패키지입니다.',
  title: 'Level 1 + 2 패키지',
  price: '600,000원',
  originalPrice: '750,000원',
  discount: '150,000원 할인',
  pricingBreakdown: [
    { label: 'Level 1', price: '200,000원', shortPrice: '20만' },
    { label: 'Level 2', price: '550,000원', shortPrice: '55만' },
  ] as const,
  subtotalLabel: '개별 수강 합계',
  packagePriceLabel: '패키지 한 번에',
  totalShortPrice: '75만',
  packageShortPrice: '60만',
  savingsBadge: '15만원 절약',
  savingsPercent: '20% 할인',
  comparisonLabel: '개별 신청',
  packageHighlightLabel: '패키지 신청',
  summary: '입문부터 초보과정까지 순차적으로 이어가는 프로그램입니다.',
  homeHeadline: '처음 시작하는 분들이 가장 많이 선택하는 과정',
  homeBullets: [
    '수영장 적응부터',
    '제주 바다 교육까지',
    '국제 자격증 취득 가능',
    '대한민국 노핀 국가대표 김혜미 강사 직접 교육',
  ],
  details: [
    'Level 1 — 제한수역에서 호흡·이완·안전',
    'Level 2 — 개방수역 12~20m 자격 과정',
  ],
  href: '/programs#level-intro-package',
  detailHref: '/courses/level/aida2',
  ctaLabel: '과정 상세 보기',
  bookingHref: '/booking',
  bookingLabel: '패키지 문의',
} as const;

export const gettingStarted = {
  title: '어디서부터 시작할까요?',
  subtitle: '나에게 맞는 방식으로 시작해보세요.',
  bridge: '세 가지 길. 하나의 바다.',
  beat1Eyebrow: '시작하기',
  scrollEyebrow: '심화 과정',
  experiencePath: {
    intent: '제주 바다를 가볍게 경험해보고 싶다',
    title: '체험다이빙',
    href: '/courses/intro-dive',
    cta: '체험다이빙 보기',
    image: marketingImages.gettingStartedExperience,
  },
  packagePath: {
    intent: '프리다이빙을 체계적으로 배워보고 싶다',
    badge: '추천',
    title: '자격증 입문 코스',
    href: PROGRAMS_CERT_ANCHOR,
    cta: '자격증코스 보기',
    note: '레벨교육은 제주 바다를 스스로 즐길 수 있는 프리다이버가 되는 과정입니다.',
    image: marketingImages.gettingStartedFeatured,
  },
  funPath: {
    intent: '이미 자격증이 있는데 제주 바다를 즐기고 싶다',
    title: '펀다이빙',
    href: '/courses/fun',
    cta: '펀다이빙 보기',
    image: marketingImages.programFun,
  },
  trainingPath: {
    intent: '수심과 기술을 체계적으로 끌어올리고 싶다',
    title: '인도어*수심 트레이닝',
    href: '/courses/training/depth',
    cta: '인도어·수심 트레이닝 보기',
    image: marketingImages.programTraining,
  },
  nofinPath: {
    intent: '아시아 기록 보유자의 노핀 기술을 배우고 싶다',
    title: '노핀 코스',
    href: '/courses/training/nofin',
    cta: '노핀 코스 보기',
    image: marketingImages.programNofin,
  },
  comparison: {
    leadLine:
      '레벨교육은 제주 바다를 스스로 즐길 수 있는 프리다이버가 되는 과정입니다.',
  },
  footerLink: {
    href: '/programs#programs-cert',
    label: '전체 프로그램 보기',
  },
  closingLine: '아직 모르겠다면, 천천히 둘러보셔도 괜찮습니다.',
} as const;

export const introDiveLevelUpsell = {
  title: '이런 분들은 레벨교육이 더 적합합니다.',
  audience: [
    '프리다이빙을 꾸준히 배우고 싶은 분',
    '제주 바다를 자유롭게 즐기고 싶은 분',
    '국제 자격증 취득을 원하는 분',
    '안전하게 실력을 키우고 싶은 분',
  ],
  packageLabel: '가장 많이 선택하는 과정',
  level1Cta: {
    label: '레벨1 교육 바로가기',
    href: '/courses/level/aida1',
  },
} as const;

export const funDiveTarget = {
  target: '프리다이빙 자격증 보유자',
  note: '*다이빙 자격증이 없을 시에는 체험 다이빙 or 레벨교육을 먼저 이용해주세요.',
  levelCta: {
    label: '레벨교육 바로가기',
    href: PROGRAMS_CERT_ANCHOR,
  },
  includes: ['포인트 브리핑', '수중 촬영'],
  excludes: [
    '보팅비(섬 다이빙시)',
    '프리다이빙 장비(렌탈장비 원하시면 미리 신청해주세요)',
  ],
  faqs: [
    {
      question: '프리다이빙 자격증이 없어도 참여할 수 있나요?',
      answer:
        '펀다이빙은 자격 보유자 대상 세션입니다. 자격증이 없다면 체험다이빙 또는 레벨교육을 먼저 이용해 주세요.',
    },
    {
      question: '어떤 자격증이 필요한가요?',
      answer:
        'AIDA 등 국제 프리다이빙 자격증 보유자라면 참여 가능합니다. 보유 자격과 경험을 확인한 뒤 안전 범위 내에서 진행합니다.',
    },
    {
      question: '장비는 제공되나요?',
      answer:
        '프리다이빙 장비는 포함되지 않습니다. 렌탈이 필요하시면 미리 신청해 주세요.',
    },
    {
      question: '섬 다이빙 시 추가 비용이 있나요?',
      answer: '섬 다이빙 진행 시 보팅비는 별도입니다. 일정과 포인트에 따라 안내드립니다.',
    },
    {
      question: '바다 상태가 안 좋으면 어떻게 되나요?',
      answer:
        '바다 상황과 해양조건을 확인한 뒤 안전한 장소를 선정합니다. 상황에 따라 일정 조정이 있을 수 있습니다.',
    },
  ],
} as const;

export type KidsFreedivingPriceRow = {
  label: string;
  price: string;
  perSession?: string;
  featured?: boolean;
};

export type KidsFreedivingPlan = {
  title: string;
  english?: string;
  description: string;
  rows: readonly KidsFreedivingPriceRow[];
};

export const kidsFreediving = {
  id: 'kids-freediving',
  title: '키즈 프리다이빙',
  english: 'KIDS FREEDIVING',
  href: '/courses/kids-freediving',
  image: '/kids-card.jpg',
  imageAlt: '수영장에서 강사가 어린이의 마스크를 맞춰 주는 키즈 수업',
  heroImage: '/kids-play.jpg',
  heroImageAlt: '강사와 함께 물속에서 장난감 물고기를 향해 손을 뻗는 어린이',
  topics: [
    '물과 친해지고 숨을 고르기',
    '생존수영으로 물에 떠 있기',
    '마스크와 스노클로 물놀이하기',
    '얕은 물에서 수중 체험 놀이하기',
  ],
  sessions: [
    {
      step: 'STEP 01',
      title: 'STEP 1',
      subtitle: '물에 적응하기',
      english: 'WATER ADAPTATION',
      summary: '처음 물을 접하는 아이들이 편안하게 수중 환경에 적응하는 단계입니다.',
      image: '/kids-step1.jpg',
      imageAlt: '마스크와 핀을 착용하고 물속에서 웃으며 헤엄치는 어린이',
      goal: '물에 대한 두려움을 줄이고 장비 사용과 수면 활동에 익숙해지기.',
      items: [
        {
          title: '물에 적응하기',
          details: [
            '얼굴과 몸을 차분히 익히기',
            '물속에서 호흡을 조절하기',
            '눈을 뜨고 물속 환경 보기',
            '힘을 빼고 떠 있는 감각 익히기',
          ],
        },
        {
          title: '장비 착용하기',
          details: ['마스크 스트랩 맞추기', '핀을 안전하게 신고 벗기'],
        },
        {
          title: '스노클링 적응',
          details: ['수면에서 이동하기', '입으로 호흡하기', '방향을 바꾸고 멈추기'],
        },
      ],
    },
    {
      step: 'STEP 02',
      title: 'STEP 2',
      subtitle: '생존수영과 기초 잠영',
      english: 'WATER SAFETY & BASIC UNDERWATER MOVEMENT',
      summary: '물속에서 자신의 신체를 이해하고 기본적인 안전 활동을 익히는 단계입니다.',
      image: '/kids-swim.jpg',
      imageAlt: '강사가 곁에서 함께하며 마스크를 쓰고 헤엄치는 어린이',
      images: [
        { src: '/kids-swim.jpg', alt: '강사가 곁에서 함께하며 마스크를 쓰고 헤엄치는 어린이' },
        { src: '/kids-step2.jpg', alt: '수영장에서 어린이가 고리를 통과하고 강사가 곁에서 함께하는 모습' },
      ],
      goal: '물속에서 안전하게 움직이는 방법과 자신의 신체 움직임 이해하기.',
      note: '1~5m 수심 활동은 아이의 연령, 수영 능력, 수중 적응도 및 현장 안전 조건을 먼저 평가한 후 강사의 직접 감독과 적절한 안전 체계가 확보되는 경우에만 개별적으로 진행합니다. 깊이 도달 자체를 교육 목표로 삼지 않습니다.',
      items: [
        {
          title: '생존수영',
          details: ['물 위에서 쉬고 뜨기', '힘을 아끼며 이동하기', '구조 요청하기'],
        },
        {
          title: '얕은 구간 잠영',
          details: [
            '안전하게 관리되는 수중 환경에서 기초 잠영 경험하기',
            '바닥을 밀고 떠오르는 움직임 이해하기',
            '진행 방향 확인하기',
            '수면으로 천천히 올라오는 움직임 익히기',
          ],
        },
      ],
    },
    {
      step: 'STEP 03',
      title: 'STEP 3',
      subtitle: '수중 적응 및 프리다이빙 기초',
      english: 'UNDERWATER ADAPTATION',
      summary: '기초적인 수중 환경에 익숙해진 아이들을 대상으로 개인의 적응 수준에 맞춰 진행하는 단계입니다.',
      image: '/kids-step3.jpg',
      imageAlt: '풀사이드에서 강사가 어린이의 핀을 채워 주는 모습',
      goal: '수압과 귀 압력의 개념을 이해하고 수중 환경에 대한 적응력 높이기.',
      note: '이퀄라이징은 무리하게 압력을 가하지 않고 강사의 지도 아래 개념을 익히는 수준으로 진행합니다. 귀 통증이나 불편함이 있으면 즉시 중단합니다.',
      items: [
        {
          title: '수중 이동 및 방향 이해',
          details: [
            '강사의 신호에 맞춰 이동하기',
            '수면에서 입 호흡을 유지하기',
            '수중에서 방향과 움직임 이해하기',
            '자신의 상태를 강사에게 표현하기',
          ],
        },
        {
          title: '이퀄라이징 맛보기',
          details: [
            '선 자세에서 수압을 느껴보기',
            '손으로 코를 잡아보며 귀 압력 조절의 개념 이해하기',
            '수심에 따른 안전한 이퀄라이징 방법 익히기',
          ],
        },
      ],
    },
    {
      step: 'STEP 04',
      title: 'STEP 4',
      subtitle: '바다에서 안전하게 즐기기',
      english: 'OCEAN SAFETY',
      summary:
        '수영장에서 익힌 내용을 바탕으로 제주 바다와 해양생물, 해양환경을 이해하고 안전수칙을 익히는 단계입니다.',
      image: '/kids-step4-1.jpg',
      imageAlt: '강사와 어린이가 얕은 바다에서 로프를 함께 잡고 있는 모습',
      images: [
        { src: '/kids-step4-1.jpg', alt: '강사와 어린이가 얕은 바다에서 로프를 함께 잡고 있는 모습' },
        { src: '/kids-step4-2.jpg', alt: '어린이가 로프를 잡고 강사와 함께 바다에 있는 모습' },
      ],
      goal: '바다와 해양생물을 존중하고, 안전수칙 안에서 얕은 바다를 즐기는 방법을 이해하기.',
      note: '바다 활동은 모든 아이에게 같은 방식으로 진행하지 않습니다. 연령, 수영 능력, 수중 적응도와 당일 바다 상태를 먼저 확인한 뒤, 강사가 함께하는 얕은 바다에서만 개별적으로 진행합니다. 숨 참기나 깊이 도달을 목표로 하지 않습니다.',
      items: [
        {
          title: '바다와 해양생물',
          details: [
            '제주 바다에서 보이는 물고기와 해양생물 살펴보기',
            '생물과 자리를 만지지 않고 바라보기',
            '강사와 함께 얕은 바다에서 관찰하기',
          ],
        },
        {
          title: '해양환경 이해',
          details: [
            '파도, 조류, 시야에 따라 바다 활동이 달라지는 이유 알기',
            '산호와 바닷속 자리를 밟거나 꺾지 않기',
            '가져온 물건은 다시 가져가기',
          ],
        },
        {
          title: '안전수칙',
          details: [
            '강사 곁을 벗어나지 않기',
            '약속한 수신호에 맞추기',
            '불편하거나 무서우면 바로 말하기',
            '바다 상태가 좋지 않으면 수영장에서 이어서 진행하기',
          ],
        },
      ],
    },
  ],
  plans: [
    {
      title: '1:1 개인 수업',
      english: '1:1 PRIVATE CLASS',
      description: '아이 단독으로 진행하는 맞춤형 소규모 수업입니다.',
      rows: [
        { label: '월 1회', price: '150,000원', perSession: '회당 150,000원' },
        { label: '월 2회', price: '280,000원', perSession: '회당 140,000원' },
        { label: '월 3회', price: '390,000원', perSession: '회당 130,000원' },
        { label: '월 4회', price: '480,000원', perSession: '회당 120,000원', featured: true },
        { label: '월 5회 이상', price: '회당 120,000원', perSession: '120,000원' },
      ],
    },
    {
      title: '2인 그룹 수업',
      english: '2 PERSON CLASS',
      description: '친구 또는 형제자매와 함께하는 수업',
      rows: [
        { label: '월 1회', price: '200,000원', perSession: '인당 100,000원' },
        { label: '월 2회', price: '380,000원', perSession: '인당 95,000원' },
        { label: '월 3회', price: '540,000원', perSession: '인당 90,000원' },
        { label: '월 4회', price: '680,000원', perSession: '인당 85,000원', featured: true },
        { label: '월 5회 이상', price: '회당 160,000원', perSession: '인당 80,000원' },
      ],
    },
  ],
  extras: [
    { label: '수영장 입장료' },
    { label: '자격증 발급비' },
    { label: '슈트·핀 장비 렌탈비' },
  ],
  faqs: [
    {
      question: '아이가 수영을 못해도 괜찮은가요?',
      answer:
        '생존 수영을 바탕으로, 장비 없이 물에 적응하는 교육부터 진행합니다. 소규모 수업과 강사 전담 케어로 안전하게 수업합니다.',
    },
    {
      question: '몇 세부터 수업할 수 있나요?',
      answer: '만 4세 이상 어린이부터 수업할 수 있습니다.',
    },
    {
      question: '부모도 함께 들어갈 수 있나요?',
      answer:
        '키즈 클래스는 아이 단독으로 진행합니다. 만약 부모님도 함께 수업을 받고 싶으시면 1:2수업이나 패밀리 과정으로 참여할 수 있습니다.',
    },
    {
      question: '샤워는 어떻게 하나요?',
      answer:
        '수업 장소와 아이 성별에 따라 다릅니다. 여아는 여강사가 샤워를 도울 수 있고, 남아는 아빠가 함께할 수 있을 때 가능합니다.',
    },
    {
      question: '원하는 일정에 진행할 수 있나요?',
      answer:
        '스케줄 상담 조율 후 가능합니다. 회차마다 원하는 일정으로 조율할 수 있고, 희망하는 요일에 매주 고정으로 진행할 수도 있습니다.',
    },
    {
      question: '수업 시간은 얼마나 되나요?',
      answer:
        '준비시간 1시간 30분 ~ 2시간, 수업시간 1시간 30분 ~ 2시간입니다. 아이의 컨디션과 집중력에 따라 수업 시간이 정해집니다.',
    },
    
    {
      question: '준비물은 무엇인가요?',
      answer:
        '수영복(레시가드,슈트 등 수영장 온도에 따라 공지), 오리발, 수모, 수건, 샤워용품을 준비해 주세요. 수영장 입장료, 슈트·핀 장비 렌탈비, 자격증 발급비는 별도입니다.',
    },
  ],
} as const satisfies {
  id: string;
  title: string;
  english: string;
  href: string;
  image: string;
  imageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  topics: readonly string[];
  sessions: readonly {
    step: string;
    title: string;
    subtitle: string;
    english: string;
    summary: string;
    image: string;
    imageAlt: string;
    images?: readonly { src: string; alt: string }[];
    goal: string;
    note?: string;
    items: readonly { title: string; details: readonly string[] }[];
  }[];
  plans: readonly KidsFreedivingPlan[];
  extras: readonly { label: string; price?: string }[];
  faqs: readonly { question: string; answer: string }[];
};

export const programs = [
  {
    slug: 'aida1',
    category: 'intro' as const,
    title: 'Level 1',
    summary:
      '프리다이빙에 대한 기초 이론을 배우고, 실습하는 입문 과정. 5미터 수영장에서 진행',
    href: '/courses/level/aida1',
    badge: '레벨교육',
    price: '200,000원',
  },
  {
    slug: 'aida2',
    category: 'cert' as const,
    title: 'Level 2',
    summary: '12미터 바다에서 진행하는 초급과정',
    href: '/courses/level/aida2',
    badge: '초보',
    price: '550,000원',
  },
  {
    slug: 'aida3',
    category: 'cert' as const,
    title: 'Level 3',
    summary:
      '프리폴, 이퀄라이징, 중급 안전 절차 과정.',
    href: '/courses/level/aida3',
    badge: '중급',
    price: '650,000원',
  },
  {
    slug: 'aida4',
    category: 'cert' as const,
    title: 'Level 4',
    summary:
      '버디 리드, 구조 절차, 상급 이론 중심 마스터 과정.',
    href: '/courses/level/aida4',
    badge: '상급/마스터',
    price: '800,000원',
  },
  {
    slug: 'instructor',
    category: 'instructor' as const,
    title: 'AIDA 강사과정',
    summary:
      'AIDA 강사 준비 과정. 티칭, 안전 판단, 수업 운영.',
    href: '/courses/level/instructor',
    badge: '프로 과정',
    price: '2,000,000원',
    priceNote: '크로스오버 1,200,000원',
  },
  {
    slug: 'nofin',
    category: 'training' as const,
    title: '노핀 코스',
    summary:
      '핀 없이 진행하는 입문 노핀 과정.',
    href: '/courses/training/nofin',
    badge: '노핀 집중',
    price: '450,000원 (2인이상)',
    priceNote: '550,000원 (1인)',
  },
  {
    slug: 'training',
    category: 'training' as const,
    title: '인도어·수심 트레이닝',
    summary:
      '자세, 핀 영법, 이퀄라이징, 수심 적응 맞춤 트레이닝.',
    href: '/courses/training/depth',
    badge: '집중 코칭',
    price: '130,000원 (2회이상)',
    priceNote: '150,000원 (1회) · 별도 문의 (5회 이상 횟수권 할인)',
  },
  {
    slug: 'intro-dive',
    category: 'intro' as const,
    title: '체험다이빙',
    summary: '프리다이빙을 가볍게 경험해보는 과정.',
    href: '/courses/intro-dive',
    badge: '체험',
    price: '130,000원 (2인이상)',
    priceNote: '1인 150,000원',
  },
  {
    slug: 'fun',
    category: 'training' as const,
    title: '펀다이빙',
    summary:
      '자격 보유자 대상 제주 펀다이빙 세션.',
    href: '/courses/fun',
    badge: '제주 여행',
    price: '130,000원 (2인이상)',
    priceNote: '150,000원 (1인)',
  },
  {
    slug: 'online-coaching',
    category: 'training' as const,
    title: '온라인 코칭',
    summary:
      '비대면 1:1 코칭. 호흡, 드라이 훈련, 이퀄라이징.',
    href: '/courses/online-coaching',
    badge: '비대면',
    price: '별도 문의 / 월',
  },
  {
    slug: 'long-stay-package',
    category: 'special' as const,
    title: '제주한달살기',
    summary:
      '제주 여행 오시는 분들을 위한 패키지 프로그램. 트레이닝과 숙식을 함께 구성합니다.',
    href: '/courses/special/long-stay-package',
    badge: '트레이닝+숙식',
    price: '별도 문의',
  },
  {
    slug: 'membership',
    category: 'special' as const,
    title: '정기 회원권',
    summary:
      '제주에 살면서 꾸준히 트레이닝을 받으시는 정기 회원 프로그램.',
    href: '/courses/special/membership',
    badge: '정기 회원',
    price: '별도 문의',
  },
  {
    slug: 'kids-freediving',
    category: 'intro' as const,
    title: '키즈 프리다이빙',
    summary: '만 4세 이상 어린이를 위한 생존 수영 기반 프리다이빙입니다.',
    href: '/courses/kids-freediving',
    badge: 'Kids',
    price: '1:1 150,000원부터',
    priceNote: '현금가 · 수영장 입장료 별도',
  },
  {
    slug: 'adaptive-freediving',
    category: 'special' as const,
    title: '장애인 맞춤형 수중활동 교육',
    summary: '사전 상담 후 물 적응, 생존수영, 프리다이빙을 개인에게 맞게 구성하는 교육입니다.',
    href: '/courses/adaptive-freediving',
    badge: 'Adaptive',
    price: '별도 상담',
  },
] as const;

export const courseDetails = {
  'intro-dive': {
    title: '체험다이빙',
    level: 'Intro',
    price: '130,000원 (2인이상)',
    priceNote: '1인 150,000원',
    duration: '2시간',
    target: `프리다이빙이 궁금한 분
자격증 과정이 부담스러운 분
제주 여행 중 특별한 경험을 원하는 분
바다를 좋아하는 분`,
    description:
      '프리다이빙을 본격적으로 시작하기 전에, 한 번 가볍게 체험해보는 코스입니다. 체험 후 레벨교육을 이어가면 교육비가 이중으로 들 수 있으니, [[처음부터 제대로 배우고 싶다면 레벨교육을 추천드립니다.]] 물에 익숙하지 않거나 무서워하는 분은 Level 1 코스를 강력히 추천합니다.',
    curriculum: ['장비 착용 및 기본 안전 안내', '호흡과 이완 연습', '얕은 수심 적응', '수중 촬영 및 피드백'],
    includes: ['기본 장비 대여', '수중 촬영', '개인 피드백'],
  },
  aida1: {
    title: 'Level 1',
    level: 'AIDA 1',
    price: '200,000원',
    duration: '1일 과정',
    target: '프리다이빙 기초를 배우려는 입문자',
    description:
      '체계적으로 프리다이빙에 입문하고 싶은 분을 위한 전문 커리큘럼입니다. 수영을 못하거나 물이 무서워도 가능하며, 체험다이빙과 달리 이론부터 실습까지 꼼꼼한 맞춤 수업으로 기초를 탄탄히 다집니다.',
    curriculum: ['프리다이빙 이론', '호흡과 이완', '버디 안전', '제한수역 또는 얕은 수심 실습'],
    includes: [
      'AIDA 국제공인 자격증 발급',
      '온라인 이론교재',
      '렌탈장비(스노클, 마스크, 롱핀, 프리다이빙 슈트 대여)',
    ],
  },
  aida2: {
    title: 'Level 2',
    level: 'AIDA 2',
    price: '550,000원',
    priceNote: 'Level 1+2 패키지 600,000원. Level 2 수강료에 50,000원 추가 시 Level 1 포함.',
    duration: '2~3일 과정',
    target: '개방수역 프리다이빙 자격 취득 희망자',
    description:
      '개방수역에서 12~20m 수심을 경험하는 초급 자격 과정. 이론, 제한수역, 개방수역 실습을 단계별로 진행합니다.',
    curriculum: ['이론 및 안전 절차', 'STA/DYN 기초', '개방수역 하강', '구조 절차와 버디 시스템'],
    includes: ['AIDA 자격 과정', '수중 촬영', '개인 자세 피드백'],
  },
  aida3: {
    title: 'Level 3',
    level: 'AIDA 3',
    price: '650,000원',
    duration: '2~3일 과정',
    target: '수심과 기술을 확장하려는 자격 보유자',
    description:
      '프리폴, 중급 이퀄라이징, 효율적인 하강 자세를 다루는 중급 과정. 안정적인 다이빙 루틴을 구축합니다.',
    curriculum: ['프리폴 자세', '이퀄라이징 점검', '수심 적응', '중급 안전 절차'],
    includes: ['수심 트레이닝', '수중 영상 분석', '개인별 과제 정리'],
  },
  aida4: {
    title: 'Level 4',
    level: 'AIDA 4',
    price: '800,000원',
    duration: '3일 이상',
    target: '상급 다이버 및 마스터 과정 준비자',
    description:
      '버디 리드, 구조 절차, 상급 이론을 다루는 마스터 과정. 안전 판단과 다이빙 운영 능력을 강화합니다.',
    curriculum: ['상급 이론', '구조 시나리오', '버디 리드', '수심 및 컨디션 관리'],
    includes: ['상급 안전 훈련', '기술 피드백', '다음 단계 상담'],
  },
  instructor: {
    title: 'AIDA 강사과정',
    level: 'Instructor',
    price: '2,000,000원',
    priceNote: '크로스오버 1,200,000원',
    duration: '상담 후 확정',
    target: 'AIDA 강사 과정을 준비하는 다이버',
    description:
      '강사 과정을 준비하는 프로 과정. 티칭 구성, 브리핑, 안전 판단, 수업 운영을 실전 기준으로 점검합니다.',
    curriculum: ['브리핑 구성', '티칭 시나리오', '구조 및 안전 판단', '모의 수업 피드백'],
    includes: ['강사 과정 준비 상담', '모의 티칭 피드백', '체크리스트 제공'],
  },
  nofin: {
    title: '노핀 코스',
    level: 'No-Fins',
    price: '450,000원 (2인이상)',
    priceNote: '550,000원 (1인)',
    duration: '3섹션 (이론+실습 2회 2시간씩)',
    target: '노핀 기술을 배우려는 다이버',
    description:
      '핀 없이 진행하는 프리다이빙 특화 과정. 몸의 정렬, 추진 효율, 리듬, 안전한 상승과 하강을 다룹니다.',
    curriculum: ['노핀 기본 자세', '암풀과 킥 리듬', '수중 정렬', '영상 분석'],
    includes: ['노핀 기술 피드백', '수중 촬영', '개인 연습 과제'],
  },
  depth: {
    title: '인도어*수심 트레이닝',
    level: 'Training',
    price: '130,000원 (2회이상)',
    priceNote: '150,000원 (1회) · 별도 문의 (5회 이상 횟수권 할인)',
    duration: '1일 집중',
    target: '수심 정체 또는 자세 교정이 필요한 다이버',
    description:
      '자세, 핀 영법, 이퀄라이징, 수심 적응을 점검하는 맞춤 트레이닝. 현재 문제 지점을 기준으로 세션을 구성합니다.',
    curriculum: ['목표 확인', '하강 자세 분석', '이퀄라이징 점검', '수심별 피드백'],
    includes: ['1:1 또는 소수정예 피드백', '수중 영상 분석', '훈련 방향 정리'],
  },
  indoor: {
    title: '인도어 트레이닝',
    level: 'Indoor',
    price: '130,000원 (2회이상)',
    priceNote: '150,000원 (1회) · 별도 문의 (5회 이상 횟수권 할인)',
    duration: '1일 또는 정기 세션',
    target: '풀장에서 기술과 호흡을 점검하려는 수강생',
    description:
      '실내 풀에서 호흡, 이완, 정적·동적 어프니아, 자세를 점검하는 트레이닝 세션입니다.',
    curriculum: ['호흡 루틴', 'STA/DYN 연습', '자세 점검', '개인별 피드백'],
    includes: ['실내 기술 훈련', '호흡 과제', '연습 계획'],
  },
  fun: {
    title: '펀다이빙',
    level: 'Fun Diving',
    price: '130,000원 (2인이상)',
    priceNote: '150,000원 (1인)',
    duration: '2시간',
    target: '프리다이빙 자격증 보유자',
    description:
      '자격 보유자를 위한 제주 펀다이빙 세션. 바다 상황과 해양조건을 확인 후 안전한 장소를 선정해 진행합니다.',
    curriculum: [],
    includes: ['포인트 브리핑', '수중 촬영'],
    excludes: [
      '보팅비(섬 다이빙시)',
      '프리다이빙 장비(렌탈장비 원하시면 미리 신청해주세요)',
    ],
  },
  'online-coaching': {
    title: '온라인 코칭',
    level: 'Online',
    price: '별도 문의 / 월',
    duration: '상담 후 확정',
    target: '원격으로 호흡과 이퀄라이징을 점검하려는 수강생',
    description:
      '비대면 1:1 코칭. 호흡, 드라이 훈련, 이퀄라이징 문제, 멘탈 루틴을 영상과 체크리스트로 점검합니다.',
    curriculum: ['목표 상담', '드라이 훈련 점검', '이퀄라이징 문제 분석', '훈련 계획 제공'],
    includes: ['온라인 피드백', '개인 훈련 과제', '후속 점검'],
  },
  'long-stay-package': {
    title: '제주 여행 / 제주 살기 패키지',
    level: 'Special',
    price: '별도 문의',
    duration: '상담 후 확정',
    target: `제주에 일정 기간 머물며 프리다이빙을 집중적으로 배우려는 분
트레이닝과 숙소·식사를 한 번에 정리하고 싶은 분
장기 여행 일정에 맞춘 맞춤 코스를 원하는 분`,
    description:
      '제주에 길게 여행 오시는 분들을 위한 패키지 프로그램입니다. 프리다이빙 트레이닝과 숙식을 함께 구성해, 교육 동선에 맞는 일정으로 진행합니다.',
    curriculum: ['목표·체류 기간 상담', '트레이닝 세션 구성', '숙소·식사 연계 안내', '기간별 진도 점검'],
    includes: ['맞춤 트레이닝 일정', '숙식 연계 상담', '수중 촬영·개인 피드백', '기간별 코스 조정'],
  },
  membership: {
    title: '정기 회원권',
    level: 'Membership',
    price: '별도 문의',
    duration: '월·분기 단위',
    target: `제주에 거주하며 꾸준히 트레이닝을 이어가려는 분
정기적인 수업·세션을 희망하는 분
실력 향상을 장기적으로 관리받고 싶은 분`,
    description:
      '제주에 살면서 꾸준히 프리다이빙 트레이닝을 받으시는 정기 회원 프로그램입니다. 출석 빈도와 목표에 맞춰 세션을 운영합니다.',
    curriculum: ['회원권 유형 상담', '정기 세션 배정', '월별 목표 설정', '진도·컨디션 점검'],
    includes: ['정기 트레이닝 세션', '개인 훈련 방향 관리', '우선 예약 안내', '회원 전용 혜택 상담'],
  },
  'kids-freediving': {
    title: '키즈 프리다이빙',
    level: 'Kids Freediving',
    price: '1:1 150,000원부터',
    priceNote: '현금가 · 수영장 입장료 별도',
    duration: '1시간 30분~2시간',
    target: `만 4세 이상 어린이
수영을 못해도 시작할 수 있는 아이
아이 단독으로 진행하는 소규모 수업`,
    description:
      '만 4세 이상 어린이가 생존수영을 배우고, 물놀이와 수중 체험을 하는 수업입니다. 강사가 1:1로 아이를 전담합니다.',
    curriculum: [...kidsFreediving.topics],
    includes: [
      '아이의 컨디션과 집중력에 맞춘 진행',
      '마스크·스노클 대여',
      '강사와 일정 조율, 주말 레슨 가능',
    ],
  },
  'adaptive-freediving': {
    title: adaptiveFreediving.title,
    level: 'Adaptive Aquatic Program',
    price: '프로그램 구성에 따라 별도 상담',
    duration: '상담 후 협의',
    target: '수중활동을 경험하고 싶은 장애인',
    description:
      '장애 유형에 한정하지 않고, 사전 상담을 통해 물 적응, 생존수영, 프리다이빙, 호흡과 이완을 개인에게 맞게 구성하는 교육입니다. 비용은 프로그램 구성에 따라 상담합니다.',
    curriculum: [...adaptiveFreediving.areas.map((area) => area.title)],
    includes: ['사전 상담 후 개인별 구성', '스포츠강좌이용권 결제 가능', '상담 후 일정 협의'],
  },
} as const;

export const caseStudies = [
  {
    title: '물 공포 입문자',
    client: '30대 직장인 · 제주 여행 중 체험',
    before:
      '구명조끼 없이는 발이 닿지 않는 풀장도 불안했고, 스노클에 물이 들어오면 바로 수면으로 올라왔습니다.',
    solution:
      '얕은 수심에서 호흡 리듬, 마스크 클리어, 버디 신호를 반복하고 수중 촬영으로 몸의 긴장을 확인했습니다.',
    after:
      '2일차 서귀포 바다 15m 완료. 수면 휴식 중 불안 호소 감소.',
  },
  {
    title: '20m 정체 다이버',
    client: 'AIDA 2 다이버 · 1년 정체',
    before:
      '20m 전후에서 목과 어깨에 힘이 들어가고, 이퀄라이징 타이밍이 늦어져 하강을 중단했습니다.',
    solution:
      '드라이 이퀄라이징, 하강 속도 조절, 프리폴 자세를 1:1로 분석하고 수중 영상을 보며 바로 교정했습니다.',
    after:
      '2회 세션 후 30m 다이브 완료. 하강 중 불필요한 킥 감소.',
  },
  {
    title: '강사 과정을 준비하던 예비 프로',
    client: '프리다이빙 경력 3년 · 강사 준비',
    before:
      '기술은 충분했지만 브리핑, 구조 시나리오, 수강생 관찰 포인트가 정리되지 않아 강사 과정에 불안이 있었습니다.',
    solution:
      'AIDA Instructor Trainer 기준으로 브리핑 스크립트, 위험 상황 대응, 피드백 언어를 세션별로 훈련했습니다.',
    after:
      '모의 티칭 체크리스트 완료. 실제 교육 상황 대응 안정화.',
  },
] as const;

export const processSteps = [
  {
    title: '상담',
    body: '수영 실력, 물 공포, 일정, 목표 수심 확인.',
  },
  {
    title: '사전 안내',
    body: '준비물, 집합 장소, 날씨, 컨디션 관리법 안내.',
  },
  {
    title: '교육 진행',
    body: '이론, 호흡, 제한수역, 개방수역 단계별 진행.',
  },
  {
    title: '피드백',
    body: '촬영본 기반 자세, 릴렉스, 개인별 맞춤 피드백 제공.',
  },
  {
    title: '사후 안내',
    body: '연습 방향·장비·다음 과정을 안내해 드립니다. 교육 후 미미다이브 단톡방 초대, 제주와 제주 이외 지역에서 수강생끼리 함께 다이빙할 수 있는 커뮤니티에 참여 가능.',
  },
] as const;

export const faqs = [
  {
    question: '수영을 못 하거나 물이 무서워도 다이빙을 배울 수 있나요?',
    answer:
      '네, 가능합니다. 수영 실력과 물에 대한 부담을 먼저 확인한 뒤, 체험다이빙 또는 입문 과정으로 편하게 안내해 드립니다.',
  },
  {
    question: '제주 날씨나 바다 상태가 안 좋으면 교육은 취소되나요?',
    answer:
      '안전을 최우선으로 확인합니다. 바다·기상 상황에 따라 제한수역 교육으로 대체하거나 일정을 조율해 드립니다. 상황이 애매할 때는 상담 때 함께 안내해 드릴게요.',
  },
  {
    question: '트레이너에게 직접 교육을 받으면 비용이 더 비싼가요?',
    answer:
      '아니요, 비용은 동일합니다. 미미다이브 교육은 대표 강사가 직접 진행하며, 별도 추가 비용 없이 안내해 드립니다.',
  },
  {
    question: '준비물은 무엇이 필요한가요?',
    answer:
      '수영복, 수모, 수건을 개인적으로 준비해 주시면 됩니다. 마스크, 스노클, 롱핀, 슈트 등 기본 교육 장비는 과정에 따라 대여 가능하니, 상담 때 함께 안내해 드릴게요.',
  },
  {
    question: '자격증 취득 후에도 계속 케어를 받을 수 있나요?',
    answer:
      '네, 가능합니다. 자격 취득 후 단톡방에 초대해 드리며, 이후 프로그램 참여도 함께 안내해 드립니다.',
  },
  {
    question: '예약 취소나 환불은 어떻게 진행되나요?',
    answer:
      '예약 규정에 따라 안내해 드립니다. 기상 악화 등 안전상의 이유가 있으면 취소보다 일정 변경을 먼저 제안드려요. 궁금한 점은 상담 때 편하게 말씀해 주세요.',
  },
  {
    question: '장비가 없어도 참여하셔도 될까요?',
    answer:
      '네, 가능합니다. 과정과 환경에 따라 마스크, 스노클, 웻슈트 등이 필요할 수 있는데, 대여도 가능하니 상담 때 준비물을 함께 안내해 드립니다.',
  },
  {
    question: '혼자 신청해도 괜찮나요?',
    answer:
      '네, 혼자 신청하셔도 괜찮습니다. 일정에 따라 단독 또는 그룹 수업으로 배정해 드리니, 편하게 문의해 주세요.',
  },
  {
    question: '교육 사진이나 영상도 받을 수 있나요?',
    answer:
      '네, 수업 중 촬영한 영상으로 자세·호흡·이퀄라이징 타이밍을 함께 확인해 드립니다. 과정과 학습 진도, 당일 컨디션에 따라 제공 내용이 달라질 수 있으니 참고해 주세요.',
  },
  {
    question: '노핀을 처음 해도 배울 수 있나요?',
    answer:
      '네, 처음이셔도 괜찮습니다. 노핀 기본 자세, 호흡, 수중 적응부터 차근차근 함께 배워 나갑니다. 수영 실력과 이퀄라이징 상태를 먼저 확인한 뒤, 본인에게 맞는 단계와 속도로 진행해 드립니다.',
  },
] as const;

export const certCourseShared = {
  includesTitle: '포함 사항',
  includes: [
    'AIDA 국제공인 자격증 발급',
    '온라인 이론교재',
    '렌탈장비(스노클, 마스크, 롱핀, 프리다이빙 슈트 대여)',
    '수중 촬영·개인 피드백',
  ],
  faqTitle: '자주 묻는 질문',
} as const;

export const certCourseOrder = [
  'aida1',
  'aida2',
  'level-intro-package',
  'aida3',
  'aida4',
  'instructor',
] as const;

export type CertCourseId = (typeof certCourseOrder)[number];

export const certCourseLandings = {
  aida1: {
    id: 'aida1',
    title: 'Level 1',
    badge: '입문',
    duration: '1일 과정 · 5m 수영장',
    price: '200,000원',
    lead: '체계적으로 프리다이빙에 입문하고 싶은 분을 위한 전문 커리큘럼입니다. 수영을 못하거나 물이 무서워도 가능하며, 체험다이빙과 달리 이론부터 실습까지 꼼꼼한 맞춤 수업으로 기초를 탄탄히 다집니다. 바다 수업 없이 5m 수영장에서 안전하게 진행됩니다.',
    blocks: [
      {
        label: '이론',
        body: '기본 원리 · 호흡 · 이완 · 버디 시스템 · 안전 · 온라인 교재',
      },
      {
        label: '수영장',
        body: '5m 풀 · 호흡 · 이완 · STA 입문 · 수중 적응 · 피드백',
      },
    ],
    includes: [
      'AIDA 국제공인 자격증 발급',
      '온라인 이론교재',
      '렌탈장비(스노클, 마스크, 롱핀, 프리다이빙 슈트 대여)',
    ],
    href: '/courses/level/aida1',
    bookingLabel: 'Level 1 문의',
  },
  aida2: {
    id: 'aida2',
    title: 'Level 2',
    badge: '초급',
    duration: '2~3일 과정 · 12m 바다',
    price: '550,000원',
    lead: '12미터 바다에서 진행하는 초급 자격 과정입니다. 이론과 수영장 기초를 바탕으로 개방수역에서 자격 요건을 완성합니다.',
    blocks: [
      {
        label: '이론',
        body: '개방수역 안전 · 버디 시스템 · 구조 기초 · 이퀄라이징 · 준비 루틴',
      },
      {
        label: '수영장',
        body: 'STA · DYN · 하강 자세 · 이퀄라이징 타이밍 · 기술 안정화',
      },
      {
        label: '바다',
        body: '12~20m · 안전 하강 · 버디 체크 · 수중 촬영 · 자격 완성',
      },
    ],
    includes: ['AIDA 국제공인 자격증 발급', '수중 촬영', '개인 자세 피드백', '온라인 이론교재'],
    discounts: [
      {
        label: 'Level 1 추가 옵션',
        value: '+50,000원',
        note: 'Level 2만 신청하셔도, 수강료 5만원을 추가하시면 Level 1 입문 과정도 함께 수강하실 수 있습니다.',
      },
    ],
    href: '/courses/level/aida2',
    bookingLabel: 'Level 2 문의',
  },
  'level-intro-package': {
    id: 'level-intro-package',
    title: 'Level 1 + 2 패키지',
    badge: '가장 인기',
    duration: '3~4일 · 수영장 + 바다',
    price: '600,000원',
    lead: '입문부터 초보과정까지 순차적으로 이어가는 프로그램입니다. Level 1·2를 연속으로 이수할 때 가장 많이 선택하는 패키지입니다.',
    packagePricing: {
      items: [
        { label: 'Level 1', price: '200,000원' },
        { label: 'Level 2', price: '550,000원' },
      ],
      subtotal: '750,000원',
      packagePrice: '600,000원',
      savingsAmount: '15만원 절약',
      savingsPercent: '20% OFF',
    },
    blocks: [
      {
        label: '이론',
        body: 'Level 1 · Level 2 · 단계별 학습',
      },
      {
        label: '수영장',
        body: '부력 · 호흡 · 이완 · STA 기초',
      },
      {
        label: '바다',
        body: '12~20m · 개방수역 · 입문~초급 자격',
      },
    ],
    includes: [
      'Level 1·2 AIDA 국제공인 자격증',
      '온라인 이론교재',
      '렌탈장비 대여',
      '수중 촬영·개인 피드백',
    ],
    featured: true,
    href: '/courses/level/aida2',
    bookingLabel: '패키지 문의',
  },
  aida3: {
    id: 'aida3',
    title: 'Level 3',
    badge: '중급',
    duration: '2~3일 과정',
    price: '650,000원',
    lead: '수심과 기술을 확장하는 중급 자격 과정입니다. 프리폴, 이퀄라이징, 안정적인 다이빙 루틴을 구축합니다.',
    blocks: [
      {
        label: '이론',
        body: '중급 이퀄라이징 · 수심 적응 · 컨디션 관리 · 안전 판단',
      },
      {
        label: '수영장',
        body: '프리폴 · 호흡 루틴 · DYN · 수중 효율',
      },
      {
        label: '바다',
        body: '심화 수심 · 하강 자세 · 이퀄라이징 · 프리폴 · 영상 분석',
      },
    ],
    includes: ['AIDA 국제공인 자격증 발급', '수중 영상 분석', '개인별 과제 정리'],
    href: '/courses/level/aida3',
    bookingLabel: 'Level 3 문의',
  },
  aida4: {
    id: 'aida4',
    title: 'Level 4',
    badge: '상급',
    duration: '3일 이상',
    price: '800,000원',
    lead: '버디 리드, 구조 절차, 상급 이론 중심의 마스터 과정입니다. 안전 판단과 다이빙 운영 능력을 강화합니다.',
    blocks: [
      {
        label: '이론',
        body: '상급 안전 · 구조 시나리오 · 버디 리드 · 수심 관리',
      },
      {
        label: '수영장',
        body: '구조 드릴 · 호흡 · STA 심화 · 기술 점검',
      },
      {
        label: '바다',
        body: '버디 리드 · 구조 대응 · 상급 루틴',
      },
    ],
    includes: ['AIDA 국제공인 자격증 발급', '상급 안전 훈련', '기술 피드백', '다음 단계 상담'],
    href: '/courses/level/aida4',
    bookingLabel: 'Level 4 문의',
  },
  instructor: {
    id: 'instructor',
    title: 'AIDA 강사과정',
    badge: '프로',
    duration: '상담 후 확정',
    price: '2,000,000원',
    priceNote: '크로스오버 1,200,000원',
    lead: 'AIDA 강사 과정을 준비하는 프로 과정입니다. 티칭, 브리핑, 안전 판단, 수업 운영을 실전 기준으로 점검합니다.',
    blocks: [
      {
        label: '이론',
        body: '강사 기준 · 커리큘럼 · 브리핑 · 위험 판단 · 대응',
      },
      {
        label: '수영장',
        body: '모의 티칭 · 구조 시나리오 · 수강생 관찰',
      },
      {
        label: '바다',
        body: '브리핑 · 수업 운영 · 피드백 언어',
      },
    ],
    includes: ['강사 과정 준비 상담', '모의 티칭 피드백', '체크리스트 제공', '후속 상담'],
    href: '/courses/level/instructor',
    bookingLabel: '강사과정 문의',
  },
} as const satisfies Record<
  CertCourseId,
  {
    id: CertCourseId;
    title: string;
    badge: string;
    duration: string;
    price: string;
    priceNote?: string;
    lead: string;
    blocks: readonly { label: string; body: string; note?: string }[];
    includes: readonly string[];
    discounts?: readonly { label: string; value: string; note?: string }[];
    featured?: boolean;
    href: string;
    bookingLabel: string;
    packagePricing?: {
      items: readonly { label: string; price: string }[];
      subtotal: string;
      packagePrice: string;
      savingsAmount: string;
      savingsPercent: string;
    };
  }
>;

export const certCourseFaqs = [
  {
    question: '수영을 못 하거나 물이 무서워도 다이빙을 배울 수 있나요?',
    answer:
      '네, 가능합니다. 수영 실력과 물에 대한 부담을 먼저 확인한 뒤, 본인에게 맞는 입문 과정으로 편하게 안내해 드립니다.',
  },
  {
    question: '제주 날씨나 바다 상태가 안 좋으면 교육은 취소되나요?',
    answer:
      '안전을 최우선으로 확인합니다. 바다·기상 상황에 따라 제한수역 교육으로 대체하거나 일정을 조율해 드립니다. 상황이 애매할 때는 상담 때 함께 안내해 드릴게요.',
  },
  {
    question: '준비물은 무엇이 필요한가요?',
    answer:
      '수영복, 수모, 수건을 개인적으로 준비해 주시면 됩니다. 마스크, 스노클, 롱핀, 슈트 등 기본 교육 장비는 과정에 따라 대여 가능하니, 상담 때 함께 안내해 드릴게요.',
  },
  {
    question: '교육 사진이나 영상도 받을 수 있나요?',
    answer:
      '네, 수업 중 촬영한 영상으로 자세·호흡·이퀄라이징 타이밍을 함께 확인해 드립니다. 과정과 학습 진도, 당일 컨디션에 따라 제공 내용이 달라질 수 있으니 참고해 주세요.',
  },
] as const;

export type ProgramCourseLanding = {
  id: string;
  title: string;
  badge?: string;
  duration: string;
  price: string;
  priceNote?: string;
  lead: string;
  blocks: readonly {
    label: string;
    body: string;
    note?: string;
    stepLabel?: string;
    keywordsStyle?: 'list' | 'boxes';
    steps?: readonly { title: string; detail?: string; details?: readonly string[] }[];
  }[];
  blocksNote?: string;
  blocksLayout?: 'stack' | 'row' | 'row-end';
  discounts?: readonly { label: string; value: string; note?: string }[];
  featured?: boolean;
  href: string;
  bookingLabel: string;
  extraCta?: { label: string; href: string };
  anchorId?: string;
  packagePricing?: {
    items: readonly { label: string; price: string }[];
    subtotal: string;
    packagePrice: string;
    savingsAmount: string;
    savingsPercent: string;
  };
};

export const advancedCourseOrder = ['nofin', 'training', 'online-coaching'] as const;
export type AdvancedCourseId = (typeof advancedCourseOrder)[number];

export const advancedCourseLandings: Record<AdvancedCourseId, ProgramCourseLanding> = {
  nofin: {
    id: 'nofin',
    title: '노핀 코스',
    badge: '인기',
    featured: true,
    duration: '3섹션 (이론+실습 2회 2시간씩)',
    price: '450,000원 (2인이상)',
    priceNote: '550,000원 (1인)',
    lead: '노핀 잠영 아시아 기록 보유자 김혜미 선수가 직접 교육하는 노하우 과정입니다. 핀 없이 몸의 정렬, 추진 효율, 글라이딩 리듬을 집중적으로 다룹니다. 이론으로 원리와 올바른 연습법을 정리한 뒤, 수영장에서 스트로크·킥·중성부력까지 반복하며 효율적인 노핀 잠영을 익힙니다.',
    blocks: [
      {
        label: '이론',
        body: '노핀 개념/원리 · 효율적인 자세 · 올바른 연습방법 · 이완 · 글라이딩 · 중성부력 세팅',
      },
      {
        label: '수영장',
        body: '스트로크 · 윕킥/웨지킥 · 글라이딩 · 킥스트로크 타이밍',
      },
      {
        label: '바다',
        body: '노핀 실전 · 개인 피드백 · 연습 과제',
        stepLabel: '옵션 (상담후 진행)',
        note: '** 바다 수업은 상담 후 학생분의 실력에 맞춰 협의 후 진행됩니다.',
      },
    ],
    blocksLayout: 'row',
    href: '/courses/training/nofin',
    bookingLabel: '노핀 코스 문의',
  },
  training: {
    id: 'training',
    title: '인도어·수심 트레이닝',
    badge: '추천',
    duration: '경험이 많은 선수·강사 트레이너에게 배우는 실전 노하우 · 1일 집중',
    price: '130,000원 (2회이상)',
    priceNote: '150,000원 (1회) · 별도 문의 (5회 이상 횟수권 할인)',
    lead: '설문지 작성·상담 후, 개인별 맞춤 체크다이빙을 거쳐 진행됩니다. 호흡부터 이퀄라이징, 자세, 이후 훈련·연습 방법까지 전반적인 부분을 점검하거나, 필요한 부분을 집중 코칭합니다.',
    blocks: [
      {
        label: '이론',
        body: '설문지작성, 목표 방향성 설정 · 상담',
      },
      {
        label: '수영장',
        body: '체크다이빙 · 호흡 · 스테틱,다이나믹 · 중성부력 세팅 · 글라이딩',
        stepLabel: '옵션1',
      },
      {
        label: '바다',
        body: '체크다이빙 · 수심 적응 · 하강 자세 · 이퀄라이징 · 훈련방향&영상분석',
        stepLabel: '옵션2',
      },
    ],
    blocksLayout: 'row-end',
    href: '/courses/training/depth',
    bookingLabel: '트레이닝 문의',
  },
  'online-coaching': {
    id: 'online-coaching',
    title: '온라인 코칭',
    duration: '상담 후 확정',
    price: '별도 문의 / 월',
    lead: '비대면 1:1 코칭입니다. 호흡, 드라이 훈련, 이퀄라이징, 멘탈 루틴을 영상과 체크리스트로 점검합니다.',
    blocks: [
      {
        label: '상담',
        body: '목표 확인 · 훈련 상태 · 맞춤 코칭 계획',
      },
      {
        label: '드라이 훈련',
        body: '호흡 · 이완 · 이퀄라이징 · 영상 점검 · 과제',
      },
      {
        label: '후속 점검',
        body: '정기 피드백 · 훈련 방향 · 원격 관리',
      },
    ],
    href: '/courses/online-coaching',
    bookingLabel: '온라인 코칭 문의',
  },
};

export const advancedCourseShared = {
  includesTitle: '포함 사항',
  includes: ['맞춤 세션 구성', '수중 영상 분석', '개인 훈련 과제', '후속 연습 방향 안내'],
  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      question: '장비가 없어도 참여하셔도 될까요?',
      answer:
        '네, 가능합니다. 노핀 코스는 롱핀이 없어도 참여하실 수 있어요. 수영장·바다 환경에 따라 마스크, 스노클, 웻슈트 등이 필요할 수 있는데, 대여도 가능하니 상담 때 과정별 준비물을 꼼꼼히 안내해 드립니다.',
    },
    {
      question: '교육 사진이나 영상도 받을 수 있나요?',
      answer:
        '네, 수업 중 촬영한 영상으로 자세·호흡·이퀄라이징 타이밍을 함께 확인해 드립니다. 과정과 학습 진도, 당일 컨디션에 따라 제공 내용이 달라질 수 있으니 참고해 주세요.',
    },
    {
      question: '노핀을 처음 해도 배울 수 있나요?',
      answer:
        '네, 처음이셔도 괜찮습니다. 노핀 기본 자세, 호흡, 수중 적응부터 차근차근 함께 배워 나갑니다. 수영 실력과 이퀄라이징 상태를 먼저 확인한 뒤, 본인에게 맞는 단계와 속도로 진행해 드립니다.',
    },
  ] as const,
};

export const experienceCourseOrder = ['fun', 'intro-dive', 'long-stay-package', 'membership'] as const;
export type ExperienceCourseId = (typeof experienceCourseOrder)[number];

export const experienceCourseLandings: Record<ExperienceCourseId, ProgramCourseLanding> = {
  'intro-dive': {
    id: 'intro-dive',
    title: '체험다이빙',
    duration: '2시간',
    price: '130,000원 (2인이상)',
    priceNote: '1인 150,000원',
    lead: '프리다이빙을 본격적으로 시작하기 전에, 한 번 가볍게 체험해보는 코스입니다.',
    blocks: [
      {
        label: '이론',
        body: '프리다이빙 호흡법 · 안전교육 · 장비소개 · 압력평형(이퀄라이징)',
      },
      {
        label: '수심 적응',
        body: '얕은 수심 체험 · 호흡과 이완 · 수중 적응 · 수중 촬영',
      },
    ],
    blocksLayout: 'row',
    blocksNote:
      '[[물에 익숙하지 않거나 무서워하는 분은 Level 1 코스를 강력히 추천합니다]]. 체험 후 레벨교육을 이어가면 교육비가 이중으로 들 수 있으니, 처음부터 제대로 배우고 싶다면 레벨교육을 추천드립니다.',
    href: '/courses/intro-dive',
    bookingLabel: '체험다이빙 문의',
    extraCta: { label: '레벨1 교육 바로가기', href: '/courses/level/aida1' },
  },
  fun: {
    id: 'fun',
    title: '펀다이빙',
    duration: '2시간',
    price: '130,000원 (2인이상)',
    priceNote: '150,000원 (1인)',
    lead: '프리다이빙 자격 보유자를 위한 제주 바다 펀다이빙 세션입니다. 교육이 아닌, 안전하게 바다를 즐기는 다이빙에 초점을 둡니다. 당일 바다·기상 상황을 확인한 뒤 안전한 포인트를 선정해 진행합니다.',
    blocks: [
      {
        label: '진행',
        body: '',
        keywordsStyle: 'boxes',
        steps: [
          {
            title: '예약상담',
            details: ['날짜·장소 선정', '바다 경험', '자격증 레벨 체크'],
          },
          {
            title: '브리핑',
            details: ['장비 체크', '바다 지형 소개', '안전 공지사항 안내'],
          },
          {
            title: '바다',
            details: ['펀다이빙'],
          },
        ],
      },
    ],
    blocksNote:
      '[[자격증이 없다면 체험다이빙 또는 레벨교육을 먼저 이용해 주세요.]]',
    href: '/courses/fun',
    bookingLabel: '펀다이빙 문의',
  },
  'long-stay-package': {
    id: 'long-stay-package',
    title: '제주한달살기',
    badge: '트레이닝+숙식',
    duration: '상담 후 확정',
    price: '별도 문의',
    lead: '제주로 여행오시는 분들을 위한 패키지입니다. 프리다이빙 트레이닝과 숙식을 함께 구성해 교육 동선에 맞는 일정으로 진행합니다.',
    blocks: [
      {
        label: '상담',
        body: '기간일정 · 다이빙목표설정 · 맞춤 플랜',
      },
      {
        label: '트레이닝',
        body: '레벨교육 · 심화 트레이닝 · 진도 피드백',
      },
      {
        label: '숙소 연계',
        body: '단기/한달살기 · 연동 숙소 안내 · 인원/예산 상담',
      },
    ],
    href: '/courses/special/long-stay-package',
    bookingLabel: '패키지 문의',
  },
  membership: {
    id: 'membership',
    title: '횟수권 트레이닝',
    badge: '정기 회원',
    duration: '월·분기 단위',
    price: '별도 문의',
    lead: '제주에 거주하시면서 꾸준히 프리다이빙 트레이닝을 받으시는 정기 회원 프로그램입니다.',
    blocks: [
      {
        label: '상담',
        body: '회원권 유형 · 목표 · 플랜 제안',
      },
      {
        label: '정기 세션',
        body: '월별 목표 · 정기 트레이닝 · 컨디션관리 & 피드백 제공',
      },
      {
        label: '회원 혜택',
        body: '우선 예약 · 다이빙 장비 할인구매',
      },
    ],
    href: '/courses/special/membership',
    bookingLabel: '회원권 문의',
  },
};

export const experienceCourseShared = {
  includesTitle: '포함 사항',
  includes: [
    '렌탈 장비 대여와 안전 브리핑이 포함됩니다. 수중 촬영은 수업에 방해되지 않는 선에서 진행하며, 다이빙 후 개인 피드백을 정리해 드립니다.',
  ],
  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      question: '수영을 못 하거나 물이 무서워도 다이빙을 배울 수 있나요?',
      answer:
        '네, 가능합니다. 수영 실력과 물에 대한 부담을 먼저 확인한 뒤, 체험다이빙 또는 입문 과정으로 편하게 안내해 드립니다.',
    },
    {
      question: '제주 날씨나 바다 상태가 안 좋으면 교육은 취소되나요?',
      answer:
        '안전을 최우선으로 확인합니다. 바다·기상 상황에 따라 제한수역 교육으로 대체하거나 일정을 조율해 드립니다. 상황이 애매할 때는 상담 때 함께 안내해 드릴게요.',
    },
    {
      question: '혼자 신청해도 괜찮나요?',
      answer:
        '네, 혼자 신청하셔도 괜찮습니다. 일정에 따라 단독 또는 그룹 수업으로 배정해 드리니, 편하게 문의해 주세요.',
    },
  ] as const,
};

export const specialCourseOrder = [] as const;
export type SpecialCourseId = (typeof specialCourseOrder)[number];

export const specialCourseLandings: Record<SpecialCourseId, ProgramCourseLanding> = {};

export const specialCourseShared = {
  includesTitle: '포함 사항',
  includes: ['맞춤 일정 상담', '트레이닝 세션 배정', '개인 피드백', '기간별 코스 조정'],
  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      question: '예약 취소나 환불은 어떻게 진행되나요?',
      answer:
        '예약 규정에 따라 안내해 드립니다. 기상 악화 등 안전상의 이유가 있으면 취소보다 일정 변경을 먼저 제안드려요. 궁금한 점은 상담 때 편하게 말씀해 주세요.',
    },
    {
      question: '장비가 없어도 참여하셔도 될까요?',
      answer:
        '네, 가능합니다. 과정과 환경에 따라 마스크, 스노클, 웻슈트 등이 필요할 수 있는데, 대여도 가능하니 상담 때 준비물을 함께 안내해 드립니다.',
    },
    {
      question: '혼자 신청해도 괜찮나요?',
      answer:
        '네, 혼자 신청하셔도 괜찮습니다. 일정에 따라 단독 또는 그룹 수업으로 배정해 드리니, 편하게 문의해 주세요.',
    },
  ] as const,
};

export type ProgramAccordionSectionId =
  | 'programs-cert'
  | 'programs-advanced'
  | 'programs-experience'
  | 'programs-special';

export const programSectionAccordions = {
  'programs-cert': {
    order: certCourseOrder,
    landings: certCourseLandings,
    shared: {
      includesTitle: certCourseShared.includesTitle,
      includes: certCourseShared.includes,
      faqTitle: certCourseShared.faqTitle,
      faqs: certCourseFaqs,
    },
  },
  'programs-advanced': {
    order: advancedCourseOrder,
    landings: advancedCourseLandings,
    shared: advancedCourseShared,
  },
  'programs-experience': {
    order: experienceCourseOrder,
    landings: experienceCourseLandings,
    shared: experienceCourseShared,
  },
  'programs-special': {
    order: specialCourseOrder,
    landings: specialCourseLandings,
    shared: specialCourseShared,
  },
} as const;

export const allAccordionCourseIds = [
  ...certCourseOrder,
  ...advancedCourseOrder,
  ...experienceCourseOrder,
  ...specialCourseOrder,
] as const;

export type AccordionCourseId = (typeof allAccordionCourseIds)[number];

export function isAccordionCourseId(value: string): value is AccordionCourseId {
  return (allAccordionCourseIds as readonly string[]).includes(value);
}

export function getAccordionAnchorId(courseId: string): string {
  if (courseId === 'level-intro-package') return 'level-intro-package';
  return `program-card-${courseId}`;
}

export const programOptions = programs.map((p) => p.title);
