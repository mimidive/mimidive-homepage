'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { ReadableText } from '@/components/ui/ReadableText';
import { SafetyWaiverForm } from '@/components/student/SafetyWaiverForm';

const STUDENT_PASSWORD = '1004';

type CommunityLink = {
  label: string;
  href: string;
  note: string;
  icon: 'kakao' | 'carrot' | 'link';
};

type NoticeImage = {
  src: string;
  alt: string;
};

type NoticeSection = {
  title: string;
  items: string[];
};

type StudentNotice = {
  id: number;
  category: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  links: CommunityLink[];
  images: NoticeImage[];
  sections: NoticeSection[];
};

function CommunityIcon({ type }: { type: 'kakao' | 'carrot' | 'link' }) {
  if (type === 'kakao') {
    return (
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEE500] text-[#191919]">
        <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 4C6.9 4 2.8 7.2 2.8 11.2c0 2.5 1.6 4.7 4 6L6 20.3a.6.6 0 0 0 .9.6l3.6-2.1c.5.1 1 .1 1.5.1 5.1 0 9.2-3.2 9.2-7.2S17.1 4 12 4Z" />
        </svg>
      </span>
    );
  }

  if (type === 'link') {
    return (
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#123044] text-white">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M10 14a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" strokeLinecap="round" />
          <path d="M14 10a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 ring-1 ring-orange-200">
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9.6 8.8c1.5-1.5 4.5-.9 6.6 1.2s2.7 5.1 1.2 6.6l-2.8 2.8c-1.5 1.5-4.5.9-6.6-1.2s-2.7-5.1-1.2-6.6l2.8-2.8Z"
          fill="#FF6F0F"
        />
        <path
          d="M14 8.6c.2-2.3 1.6-4 4.4-5-.1 2.6-1.1 4.5-3.3 5.9"
          stroke="#22C55E"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.3 8.1C10.4 6.2 8.8 5.2 6.6 5c.5 2.1 1.6 3.6 3.5 4.5"
          stroke="#16A34A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M10 13.2h4.7M11.6 15.5h4" stroke="#FFE4CC" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

const notices: StudentNotice[] = [
  {
    id: 1,
    category: '커뮤니티',
    title: '미미다이브 커뮤니티 공유',
    date: '2026.09.26',
    excerpt: '다이빙 정보를 공유하고, 연습과 모임에 함께 참여할 수 있는 학생전용 커뮤니티 안내입니다.',
    content:
      '다이빙에 대한 정보를 공유하며, 언제든 연습과 모임에 참여할 수 있습니다. 미미다이브 카톡방은 미미다이브 학생전용 톡방으로, 다이빙 전반의 정보를 공유하는 공간입니다. 오픈채팅방 비밀번호는 1004입니다.',
    links: [
      {
        label: '미미다이브 카톡방 입장',
        href: 'https://open.kakao.com/o/gcWmAUsf',
        note: '비밀번호 1004',
        icon: 'kakao',
      },
      {
        label: '당근 모임 보기',
        href: 'https://daangn.com/kr/share/community/ref/invite-group/9iUYKQplXV',
        note: '제주도 프리다이빙 클럽',
        icon: 'carrot',
      },
    ],
    images: [],
    sections: [],
  },
  {
    id: 2,
    category: '컨디션',
    title: '최상의 컨디션으로 수업 받는 방법',
    date: '2026.09.26',
    excerpt: '식사, 음주, 멀미, 컨디션, 이퀄라이징 등 수업 전 흔하게 생기는 이슈를 미리 확인해 주세요.',
    content:
      '즐겁고 안전한 수업을 위해 수업 전 컨디션 관리가 중요합니다. 아래 안내를 꼭 확인하고 준비해 주세요.',
    links: [],
    images: [],
    sections: [
      {
        title: '식사',
        items: [
          '식사는 수업 2시간 전까지 마쳐주시고 충분히 소화 후 입수해주세요.',
          '가볍고 소화 잘 되는 식사를 추천드립니다.',
          '너무 안 먹고 오시면 체력 저하로 힘을 쓰기 어렵고 집중력이 떨어질 수 있습니다.',
          '우유, 요거트, 라떼 등 유제품은 사람에 따라 가래 생성이나 이퀄라이징 저하, 속 불편함을 유발할 수 있습니다.',
          '다이빙 중 목 이물감, 답답함, 메스꺼움으로 이어질 수 있어 예민하신 분들은 수업 전 과한 유제품 섭취를 피하는 것을 추천드립니다.',
        ],
      },
      {
        title: '음주',
        items: [
          '전날 음주는 금지입니다.',
          '음주는 탈수와 산소 소모를 증가시켜 더 빨리 피로해질 수 있으며, 이퀄라이징과 컨디션 유지에도 영향을 줄 수 있습니다.',
          '숙취 상태에서는 압력 적응이 어려워져 두통, 어지러움 등이 발생할 수 있습니다.',
        ],
      },
      {
        title: '멀미',
        items: [
          '프리다이빙은 물 위에서 떠 있는 시간이 많아 바다 상황에 따라 멀미가 발생할 수 있습니다.',
          '특히 이완호흡 중 멀미를 느끼는 경우가 많습니다.',
          '수업 30분 전 멀미약 복용을 권장드립니다.',
          '멀미로 인해 단축된 수업은 보강이 어려우니 멀미약을 꼭 준비해주세요.',
        ],
      },
      {
        title: '컨디션',
        items: [
          '감기, 몸살, 숙취, 수면 부족, 생리통 등 컨디션 난조는 이퀄라이징 실패 및 압력 적응 문제로 이어질 수 있습니다.',
          '컨디션이 좋지 않은 상태에서 무리하게 입수할 경우 어지러움, 두통, 압착(스퀴즈) 등의 위험이 커질 수 있습니다.',
          '개인 컨디션으로 인해 단축된 수업은 보강이 어렵습니다.',
          '수업 시작 2시간 전에는 꼭 미리 연락 주셔서 강사님과 상의해주세요.',
          '시작된 수업은 정상 수업일 수에 포함됩니다.',
        ],
      },
      {
        title: '부비동(사이너스)',
        items: [
          '코막힘, 비염, 축농증, 감기 증상이 있을 경우 압력 평형이 원활하지 않아 통증이 발생할 수 있습니다.',
          '억지로 다이빙을 진행하면 부비동 압착(Sinus Squeeze)으로 인해 심한 통증, 출혈, 두통이 생길 수 있습니다.',
          '귀가 잘 안 풀리거나 얼굴 압박감이 느껴질 경우 참지 말고 즉시 강사님께 말씀해주세요.',
        ],
      },
      {
        title: '귀(이퀄라이징)',
        items: [
          '이퀄라이징은 연습하지 않으면 절대 늘지 않습니다. 하루에 500번 연습 필수.',
          '귀 통증이 있거나 최근 중이염 증상이 있었던 경우 반드시 미리 말씀해주세요.',
          '귀가 잘 안 풀리는 상태에서 무리하게 하강하면 귀 압착(Ear Squeeze) 또는 고막 손상이 발생할 수 있습니다.',
          '통증이 느껴질 경우 절대 참지 말고 즉시 상승 및 강사님께 신호해주세요.',
          '한순간의 욕심으로 다이빙을 못할 수 있습니다.',
        ],
      },
      {
        title: '화장실',
        items: [
          '바다에서는 화장실 이용이 제한적일 수 있으니 출발 전 미리 다녀와주세요.',
          '배 이동 시간 및 입수 중에는 바로 이용이 어려울 수 있습니다.',
        ],
      },
      {
        title: '수면',
        items: [
          '수면 부족은 컨디션 저하와 이퀄라이징 실패의 원인이 될 수 있습니다.',
          '충분한 수면을 취하지 못하면 호흡 이완과 집중력이 떨어져 다이빙 수행 능력에도 영향을 줄 수 있습니다.',
        ],
      },
    ],
  },
  {
    id: 3,
    category: '장소',
    title: '수업 장소 안내',
    date: '2026.09.26',
    excerpt: '문섬, 섶섬, 범섬 수업별 주요 집결 장소 안내입니다.',
    content:
      '미미다이브 수업은 제주 서귀포권을 중심으로 진행됩니다. 문섬 수업은 서귀포항, 섶섬 수업은 보목항, 범섬 수업은 법환포구를 기준으로 안내드립니다. 바다 수업은 날씨, 파도, 시야, 조류에 따라 안전한 포인트로 조정될 수 있습니다. 정확한 집결 장소와 시간은 예약 확정 후 카카오톡으로 안내드립니다.',
    links: [],
    images: [
      {
        src: '/student-guide-seogwipo-port.png',
        alt: '서귀포항 오시는 길 안내',
      },
    ],
    sections: [],
  },
  {
    id: 5,
    category: '바다',
    title: '바다 수업',
    date: '2026.12.01',
    excerpt: '바다 수업 집결 장소와 수업 전 준비, 안전 안내입니다.',
    content:
      '미미다이브 바다 수업은 제주 서귀포권을 중심으로 진행됩니다. 문섬 수업은 서귀포항, 섶섬 수업은 보목항, 범섬 수업은 법환포구를 기준으로 안내드립니다. 날씨, 파도, 시야, 조류에 따라 안전한 포인트로 조정될 수 있으며, 정확한 집결 장소와 시간은 예약 확정 후 카카오톡으로 안내드립니다.',
    links: [],
    images: [
      {
        src: '/student-guide-ocean.png',
        alt: '바다 수업 안내 준비물 및 주의사항',
      },
    ],
    sections: [
      {
        title: '사전 유의사항',
        items: [
          '식사는 수업 2시간 전까지 마쳐 주세요.',
          '전날 음주는 금지입니다.',
          '멀미가 있으신 분은 멀미약 복용을 권장드립니다. 배를 타지 않아도 바다 위에서 이완호흡을 하는 동안 멀미를 하는 경우가 많습니다.',
          '숙취·멀미 등으로 수업을 조기 종료하는 경우에도 수업 일수는 차감됩니다.',
        ],
      },
      {
        title: '준비물',
        items: [
          '수영복은 안에 미리 착용해 주세요.',
          '수건과 마실 물을 준비해 주세요.',
          '개인 마스크·스노클, 개인 프리다이빙 장비가 있으면 지참해 주세요.',
        ],
      },
      {
        title: '장비 안내',
        items: [
          '발 사이즈와 상의 사이즈를 수업 전 미리 알려 주세요.',
          '프리다이빙 전용 장비를 보유하고 계시면 미리 알려 주시고, 수업 당일 함께 지참해 주세요.',
        ],
      },
      {
        title: '자격증 교육',
        items: ['AIDA 자격증 과정은 수업 전 AIDA EOS 회원가입을 완료해 주세요.'],
      },
      {
        title: '건강 상태',
        items: [
          '다이빙 전 몸 상태가 좋지 않거나, 기존 질환·부상 등 강사가 미리 알아야 할 사항이 있다면 사전에 알려 주세요.',
        ],
      },
      {
        title: '선크림',
        items: ['산호 보호를 위해 리프 세이프 선크림 사용을 부탁드립니다.'],
      },
      {
        title: '수업 안내',
        items: [
          '기상 및 해양 상황에 따라 수업 장소 또는 일정이 변경될 수 있습니다.',
          '강사의 안내에 따라 안전수칙을 지켜 주세요.',
          '귀중품은 분실 위험이 있으니 최소한으로 가져와 주세요.',
        ],
      },
      {
        title: '추가 안내',
        items: [
          '렌즈 착용 시 분실 위험이 있으니 일회용 렌즈 착용을 권장드립니다.',
          '귀걸이, 목걸이 등 액세서리는 분실 방지를 위해 착용하지 않는 것을 권장드립니다.',
        ],
      },
    ],
  },
  {
    id: 6,
    category: '수영장',
    title: '수영장 수업',
    date: '2026.12.01',
    excerpt: '이론과 수영장 실습 전 확인해 주실 입장료, 준비물, 주의사항입니다.',
    content:
      '수영장 수업은 이론과 실습으로 진행됩니다. 수업 전 교재와 준비물을 확인해 주시고, 컨디션이 좋지 않으면 미리 알려 주세요.',
    links: [],
    images: [
      {
        src: '/student-guide-pool.png',
        alt: '프리다이빙 수업 안내 이론 및 수영장 준비사항',
      },
    ],
    sections: [
      {
        title: '수영장 입장료',
        items: ['1인 3만원', '2인 이상 1.5만원'],
      },
      {
        title: '수업 전 준비',
        items: [
          'AIDA 1·2 교재를 읽어 주세요. 최소 1권은 꼭 읽어 주세요.',
          '덕다이빙 영상을 보면 강의 이해에 도움이 됩니다.',
        ],
      },
      {
        title: '준비물',
        items: [
          '수영복, 수건 및 세면도구를 준비해 주세요.',
          '개인 스노클, 마스크, 액션캠이 있으면 미리 알려 주세요.',
          '디브리핑용으로 영상을 찍어 드리며, 수업에 방해되지 않는 선에서 영상을 남겨 드립니다.',
        ],
      },
      {
        title: '주의사항',
        items: [
          '전날 음주와 무리한 운동은 자제해 주세요.',
          '다이빙 전 과식은 피해 주세요.',
          '감기 증상이 있으면 이퀄라이징이 어려울 수 있으니 컨디션 관리를 부탁드립니다.',
          '이론 수업이 있을 경우 수업 시간이 길어질 수 있으니 밥을 드시고 오시거나 간단한 간식을 챙겨 오세요.',
        ],
      },
      {
        title: '미리 보내 주세요',
        items: ['이메일 주소 (AIDA 등록 및 이론 시험)', '신발 사이즈', '상의 사이즈 (장비 렌탈)'],
      },
    ],
  },
  {
    id: 8,
    category: '연습',
    title: '덕다이빙 연습',
    date: '2026.12.01',
    excerpt: '수면에서 물속으로 들어가는 기본 동작을 수업 기준으로 연습하는 방법입니다.',
    content:
      '덕다이빙은 수면에 떠 있다가 물속으로 들어가는 기본 동작입니다. 수영장 수업에서 강사와 함께 연습하고, 혼자 바다에서 깊이 들어가지 않습니다.',
    links: [],
    images: [],
    sections: [
      {
        title: '연습 전에',
        items: [
          '마스크, 스노클, 핀을 착용하고 몸에 힘을 뺀 상태에서 시작합니다.',
          '과호흡하지 않습니다. 평소처럼 편하게 호흡한 뒤 마지막 들숨으로 들어갑니다.',
          '귀 통증이나 코막힘이 있으면 연습하지 않고 강사에게 알려 주세요.',
        ],
      },
      {
        title: '동작',
        items: [
          '수면에 편안하게 떠 있다가 고개와 상체를 아래로 숙입니다.',
          '엉덩이가 수면 위로 올라오면 다리를 들어 수면을 밀어 물속으로 들어갑니다.',
          '내려가기 시작하면서 이퀄라이징을 합니다.',
          '귀가 아프거나 압력 평형이 안 되면 참지 말고 바로 올라옵니다.',
        ],
      },
      {
        title: '연습할 때',
        items: [
          '깊이나 속도를 목표로 하지 않습니다. 편안한 입수와 이완을 먼저 확인합니다.',
          '수업에서 본 영상을 다시 보고, 다음 수업에서 강사 피드백을 받아 교정합니다.',
          '바다에서는 강사 또는 버디가 지켜보는 상태에서만 연습합니다.',
        ],
      },
    ],
  },
  {
    id: 9,
    category: '연습',
    title: '숨참기 연습',
    date: '2026.12.01',
    excerpt: '기록보다 이완을 먼저 두고, 물속에서는 버디가 지켜볼 때만 연습합니다.',
    content:
      '숨참기는 오래 참는 연습이 아닙니다. 호흡을 이완하고 몸의 신호를 알아차리는 연습입니다. 물속 숨참기는 반드시 깨어 있는 버디가 지켜보는 상태에서만 합니다.',
    links: [],
    images: [],
    sections: [
      {
        title: '꼭 지켜 주세요',
        items: [
          '혼자 물속에서 숨참기를 하지 않습니다.',
          '물속 연습은 버디가 수면에서 지켜보고, 버디는 함께 숨을 참지 않습니다.',
          '과호흡하지 않습니다.',
          '어지러움, 시야가 흐려짐, 강한 불편이 있으면 바로 호흡을 되돌립니다.',
          '감기, 숙취, 수면 부족이 있으면 연습하지 않습니다.',
        ],
      },
      {
        title: '연습 방법',
        items: [
          '앉거나 누운 상태에서 평소 호흡으로 몸을 이완합니다.',
          '마지막 들숨 뒤 편안하게 멈추고, 숨이 불편해지면 바로 내쉽니다.',
          '시간을 재서 기록을 늘리는 방식으로 하지 않습니다.',
          '수업에서 안내한 호흡과 이완을 기준으로 하고, 욕심이 나면 중단합니다.',
        ],
      },
    ],
  },
  {
    id: 7,
    category: 'AIDA',
    title: 'AIDA 회원가입 및 자격증 발급',
    date: '2026.12.01',
    excerpt: 'EOS 가입, 교육 초대 수락, 이론시험, 자격증 확인까지 순서입니다.',
    content:
      '강사가 교육과정을 등록하면 EOS Course Notification 메일이 옵니다. 강사에게 알려 준 이메일로 가입하고, 초대를 수락한 뒤 해당 레벨의 절차를 마칩니다. 온라인 절차를 마친 뒤에도 실기 기준과 강사 확인이 끝나야 자격증이 발급됩니다.',
    links: [
      {
        label: 'AIDA EOS 로그인',
        href: 'https://eos.aidainternational.org/Login',
        note: '회원가입과 이론시험',
        icon: 'link',
      },
    ],
    images: [],
    sections: [
      {
        title: '1. 초대 메일 확인',
        items: [
          '수업 전에 사용할 이메일 주소를 강사에게 알려 주세요.',
          '강사가 과정을 등록하면 EOS Course Notification 메일이 옵니다. 없으면 스팸함도 확인해 주세요.',
          '메일의 Register 링크를 누릅니다. 과정의 Course type과 Instructor가 신청한 내용과 맞는지 확인해 주세요.',
        ],
      },
      {
        title: '2. 계정 만들기',
        items: [
          'Email, Password, Confirm Password를 입력합니다. 이메일은 강사에게 알려 준 주소와 같아야 합니다.',
          'I agree with GDPR terms and conditions에 체크한 뒤 CONTINUE를 누릅니다.',
          'CHECK YOUR EMAIL 화면이 나오면 메일함에서 Confirm your AIDA account 메일을 열고 Confirm Email을 누릅니다.',
          '메일이 없으면 잠시 후 새로고침하거나 스팸함을 확인하고, 필요하면 RESEND CONFIRMATION EMAIL로 다시 받습니다.',
        ],
      },
      {
        title: '3. 프로필 작성',
        items: [
          'AIDA ORGANIZATION에서 AIDA Korea를 선택합니다.',
          '이름, 주소, 국적, 성별, 생년월일, 전화번호, 비상연락처를 모두 영문으로 입력합니다.',
          'First Name은 이름, Last Name은 성입니다. 자격증에 쓰이므로 영문 철자를 확인해 주세요.',
          'Country와 Nationality는 Republic of Korea를 선택합니다.',
          '영문 주소는 영문주소 변환기로 확인할 수 있습니다. 입력이 끝나면 CREATE ACCOUNT를 누릅니다.',
        ],
      },
      {
        title: '4. 로그인과 언어',
        items: [
          '가입한 이메일과 비밀번호로 LOG IN 합니다.',
          '화면 상단 언어를 English에서 Korean으로 바꾸면 메뉴를 한국어로 볼 수 있습니다.',
        ],
      },
      {
        title: '5. 교육 초대 수락',
        items: [
          '처음 받은 메일의 To view your course please follow this link 아래 교육과정 링크를 누릅니다.',
          '강사, 과정, 시작일이 맞으면 「나는 본 교육과정 초대를 수락합니다」를 누릅니다.',
          '왼쪽 ≡ 메뉴에서 교육과정을 열면 신청한 과정과 시작일, 상태 Added가 보입니다.',
        ],
      },
      {
        title: '6. 교재와 AIDA1',
        items: [
          '교육과정 안에서 태극기 표시가 있는 자료를 열면 한국어 교재를 볼 수 있습니다.',
          'AIDA1은 여기까지 마친 뒤 강사에게 알려 주세요. 강사가 정보를 확인한 뒤 자격증을 처리합니다.',
        ],
      },
      {
        title: '7. 이론시험 (AIDA2 이상)',
        items: [
          'AIDA2 이상은 온라인 이론시험이 있습니다. 교육과정에서 THEORY EXAM VARIANT A를 누릅니다.',
          '시험 링크가 없으면 강사에게 문의해 주세요.',
          '언어에서 Korean을 선택한 뒤 문제를 풀고 제출합니다. 합격 기준은 75점입니다.',
          '시험을 마치면 강사에게 알려 주세요.',
        ],
      },
      {
        title: '8. 자격증 확인',
        items: [
          '실기와 이론 기준을 충족하고 강사 확인이 끝나면 왼쪽 메뉴의 자격증에서 확인할 수 있습니다.',
          '상태가 Certified이면 해당 자격 인증이 완료된 것입니다.',
        ],
      },
    ],
  },
  {
    id: 4,
    category: '준비',
    title: '교육 전 준비사항 안내',
    date: '2026.09.26',
    excerpt: '수영복, 세면도구, 개인 컨디션 관리 등 교육 전 확인사항입니다.',
    content:
      '교육 전날은 과음과 무리한 운동을 피하고 충분히 쉬어 주세요. 수영복, 세면도구, 개인 타월, 편한 여벌 옷을 준비해 주세요. 장비가 없는 경우 사전에 알려 주시면 대여 가능 여부를 안내드립니다. 귀 통증, 감기, 컨디션 저하가 있으면 반드시 수업 전 말씀해 주세요.',
    links: [],
    images: [],
    sections: [],
  },
];

export default function NoticePage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [selectedNoticeId, setSelectedNoticeId] = useState(notices[0].id);

  const selectedNotice =
    notices.find((notice) => notice.id === selectedNoticeId) ?? notices[0];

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
            <div className="mx-auto max-w-5xl space-y-8">
              <SafetyWaiverForm />

              <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)]">
                <div className="overflow-hidden rounded-[1.5rem] border border-[#5F7C8A]/12 bg-white">
                  {notices.map((notice) => {
                    const isSelected = notice.id === selectedNotice.id;

                    return (
                      <button
                        key={notice.id}
                        type="button"
                        onClick={() => setSelectedNoticeId(notice.id)}
                        className={`block w-full border-b border-[#5F7C8A]/10 px-4 py-4 text-left transition last:border-b-0 ${
                          isSelected ? 'bg-[#5F7C8A]/8' : 'hover:bg-[#5F7C8A]/5'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{notice.category}</span>
                          <span aria-hidden="true">·</span>
                          <time>{notice.date}</time>
                        </div>
                        <p className="mt-2 break-keep text-pretty text-sm font-semibold leading-6 text-gray-900 [word-break:keep-all]">
                          {notice.title}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <article className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
                  <span>{selectedNotice.category}</span>
                  <span aria-hidden="true">·</span>
                  <time>{selectedNotice.date}</time>
                </div>
                <h2 className="mt-3 break-keep text-pretty text-2xl font-semibold tracking-[-0.035em] text-gray-900 [word-break:keep-all] md:text-3xl">
                  {selectedNotice.title}
                </h2>
                <p className="mt-3 break-keep text-pretty text-sm leading-7 text-gray-500 [word-break:keep-all] md:text-base">
                  {selectedNotice.excerpt}
                </p>
                <ReadableText
                  text={selectedNotice.content}
                  className="mt-6"
                  sentenceClassName="break-keep text-pretty text-base leading-8 text-gray-700 [word-break:keep-all]"
                />
                {selectedNotice.sections.length > 0 ? (
                  <div className="mt-6 space-y-4">
                    {selectedNotice.sections.map((section) => (
                      <section
                        key={section.title}
                        className="rounded-2xl bg-[#FAFAF8] p-4 ring-1 ring-[#5F7C8A]/10"
                      >
                        <h3 className="text-base font-semibold text-[#4f6e7c]">
                          {section.title}
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 pl-5">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="break-keep text-pretty text-sm leading-7 text-gray-700 [word-break:keep-all]"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                ) : null}
                {selectedNotice.links.length > 0 ? (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {selectedNotice.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-2xl bg-[#5F7C8A]/8 px-4 py-3 text-sm font-semibold text-[#4f6e7c] ring-1 ring-[#5F7C8A]/12 transition hover:bg-[#5F7C8A]/12"
                      >
                        <CommunityIcon type={link.icon} />
                        <span className="min-w-0">
                          <span className="block">{link.label}</span>
                          <span className="mt-1 block text-xs font-medium text-gray-500">
                            {link.note}
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                ) : null}
                {selectedNotice.images.length > 0 ? (
                  <div className="mx-auto mt-6 max-w-xl space-y-4">
                    {selectedNotice.images.map((image) => (
                      <div
                        key={image.src}
                        className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#5F7C8A]/12"
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={768}
                          height={1024}
                          sizes="(max-width: 768px) 100vw, 36rem"
                          className="h-auto w-full"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
                </article>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
