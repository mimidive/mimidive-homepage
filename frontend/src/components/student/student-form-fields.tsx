'use client';

import { useState } from 'react';

export const FOOT_SIZES = [
  '220',
  '225',
  '230',
  '235',
  '240',
  '245',
  '250',
  '255',
  '260',
  '265',
  '270',
  '275',
  '280',
  '285',
  '290',
  '295',
  '300',
] as const;

const selectClass =
  'mt-1 w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]';

type PostcodeResult = {
  sido: string;
  sigungu: string;
  roadAddress: string;
  jibunAddress: string;
};

type DaumPostcode = {
  Postcode: new (options: {
    width?: string;
    height?: string;
    oncomplete: (data: PostcodeResult) => void;
  }) => { open: () => void; embed: (element: HTMLElement) => void };
};

function daum() {
  return (window as Window & { daum?: DaumPostcode }).daum;
}

function loadPostcode() {
  if (daum()?.Postcode) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const fail = () => reject(new Error('주소 검색을 불러오지 못했습니다.'));
    const existing = document.querySelector<HTMLScriptElement>('script[data-daum-postcode]');
    if (existing) {
      existing.addEventListener('load', () => (daum()?.Postcode ? resolve() : fail()), { once: true });
      existing.addEventListener('error', fail, { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    script.dataset.daumPostcode = 'true';
    script.onload = () => (daum()?.Postcode ? resolve() : fail());
    script.onerror = fail;
    document.body.appendChild(script);
  });
}

export async function openAddressSearch(onPick: (value: { region: string; address: string }) => void) {
  await loadPostcode();
  const Postcode = daum()?.Postcode;
  if (!Postcode) throw new Error('주소 검색을 불러오지 못했습니다.');

  const layer = document.createElement('div');
  layer.style.cssText =
    'position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(2,7,13,.55);padding:16px;';
  const panel = document.createElement('div');
  panel.style.cssText =
    'position:relative;width:min(100%,32rem);height:min(34rem,80vh);overflow:hidden;border-radius:1rem;background:#fff;';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '닫기';
  close.style.cssText =
    'position:absolute;right:8px;top:8px;z-index:2;height:36px;border:0;border-radius:999px;background:#123044;padding:0 14px;color:#fff;font-size:13px;';
  const mount = document.createElement('div');
  mount.style.cssText = 'width:100%;height:100%;';
  const remove = () => layer.remove();
  close.addEventListener('click', remove);
  layer.addEventListener('mousedown', (event) => {
    if (event.target === layer) remove();
  });
  panel.append(close, mount);
  layer.append(panel);
  document.body.append(layer);

  new Postcode({
    width: '100%',
    height: '100%',
    oncomplete(data) {
      onPick({
        region: [data.sido, data.sigungu].filter(Boolean).join(' '),
        address: data.roadAddress || data.jibunAddress,
      });
      remove();
    },
  }).embed(mount);
}

const CURRENT_YEAR = new Date().getFullYear();
const BIRTH_YEARS = Array.from({ length: CURRENT_YEAR - 1925 }, (_, index) => String(CURRENT_YEAR - index));

function daysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

function dateParts(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return { year: '', month: '', day: '' };
  return { year: match[1], month: String(Number(match[2])), day: String(Number(match[3])) };
}

export function BirthDateField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const initial = dateParts(value);
  const [year, setYear] = useState(initial.year);
  const [month, setMonth] = useState(initial.month);
  const [day, setDay] = useState(initial.day);
  const dayCount = year && month ? daysInMonth(Number(year), Number(month)) : 31;

  const commit = (nextYear: string, nextMonth: string, nextDay: string) => {
    if (!nextYear || !nextMonth || !nextDay) {
      onChange('');
      return;
    }
    const safeDay = Math.min(Number(nextDay), daysInMonth(Number(nextYear), Number(nextMonth)));
    onChange(`${nextYear}-${String(nextMonth).padStart(2, '0')}-${String(safeDay).padStart(2, '0')}`);
  };

  return (
    <fieldset className="min-w-0 border-0 p-0 text-sm text-[#123044]">
      <legend className="text-sm text-[#123044]">생년월일</legend>
      <div className="mt-1 grid grid-cols-3 gap-2">
        <select
          aria-label="출생 연도"
          value={year}
          onChange={(event) => {
            const next = event.target.value;
            const safeDay = next && month && day ? String(Math.min(Number(day), daysInMonth(Number(next), Number(month)))) : day;
            setYear(next);
            setDay(safeDay);
            commit(next, month, safeDay);
          }}
          className="w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]"
        >
          <option value="">년</option>
          {BIRTH_YEARS.map((item) => (
            <option key={item} value={item}>
              {item}년
            </option>
          ))}
        </select>
        <select
          aria-label="출생 월"
          value={month}
          onChange={(event) => {
            const next = event.target.value;
            const safeDay = year && next && day ? String(Math.min(Number(day), daysInMonth(Number(year), Number(next)))) : day;
            setMonth(next);
            setDay(safeDay);
            commit(year, next, safeDay);
          }}
          className="w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]"
        >
          <option value="">월</option>
          {Array.from({ length: 12 }, (_, index) => String(index + 1)).map((item) => (
            <option key={item} value={item}>
              {item}월
            </option>
          ))}
        </select>
        <select
          aria-label="출생 일"
          value={Number(day) > dayCount ? '' : day}
          onChange={(event) => {
            const next = event.target.value;
            setDay(next);
            commit(year, month, next);
          }}
          className="w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]"
        >
          <option value="">일</option>
          {Array.from({ length: dayCount }, (_, index) => String(index + 1)).map((item) => (
            <option key={item} value={item}>
              {item}일
            </option>
          ))}
        </select>
      </div>
    </fieldset>
  );
}

export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function PhoneField({
  label,
  value,
  onChange,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="block text-sm text-[#123044]">
      {label}
      <input
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        required={required}
        placeholder="000-0000-0000"
        pattern="[0-9]{3}-[0-9]{4}-[0-9]{4}"
        maxLength={13}
        value={value}
        onChange={(event) => onChange(formatPhone(event.target.value))}
        className="mt-1 w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]"
      />
    </label>
  );
}

export function FootSizeSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm text-[#123044]">
      발 사이즈
      <select value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}>
        <option value="">선택 안 함</option>
        {FOOT_SIZES.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </label>
  );
}

export function RegionSearchField({ region, onSearch }: { region: string; onSearch: () => void }) {
  return (
    <label className="block text-sm text-[#123044]">
      거주 지역
      <div className="mt-1 flex gap-2">
        <input
          readOnly
          value={region}
          placeholder="주소 검색으로 선택해 주세요"
          className="w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none"
        />
        <button
          type="button"
          onClick={onSearch}
          className="shrink-0 rounded-xl bg-[#123044] px-4 text-sm font-semibold text-white"
        >
          주소 검색
        </button>
      </div>
    </label>
  );
}
