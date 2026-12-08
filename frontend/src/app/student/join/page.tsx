'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth';
import { BirthDateField, FootSizeSelect, PhoneField, RegionSearchField, openAddressSearch } from '@/components/student/student-form-fields';

const TOP_SIZES = ['', '80', '85', '90', '95', '100', '105', '110', '115'];

export default function StudentJoinPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [form, setForm] = useState({
    name: '',
    birthDate: '',
    gender: '',
    phone: '',
    email: '',
    region: '',
    address: '',
    password: '',
    footSizeMm: '',
    topSize: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.auth.registerStudent({
        name: form.name,
        birthDate: form.birthDate || undefined,
        gender: form.gender || undefined,
        phone: form.phone,
        email: form.email,
        region: form.region || undefined,
        address: form.address || undefined,
        password: form.password,
        footSizeMm: form.footSizeMm ? Number(form.footSizeMm) : undefined,
        topSize: form.topSize || undefined,
      });
      setAuth(res.accessToken, res.user);
      router.push('/student');
    } catch (err) {
      const message = err instanceof Error ? err.message : '가입에 실패했습니다.';
      setError(Array.isArray(message) ? message.join(' ') : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell py-12">
      <form onSubmit={submit} className="content-card mx-auto max-w-xl space-y-4 p-6 sm:p-8">
        <p className="text-xs tracking-[0.16em] text-[#5f7c8a]">STUDENT CENTER</p>
        <h1 className="text-2xl font-medium text-[#123044]">학생 회원가입</h1>
        <p className="text-sm leading-6 text-[#123044]/70">
          가입 후 본인 프로필만 확인할 수 있습니다. 수강 정보, 전자서약서, 로그북은 다음 단계에서 열립니다.
        </p>
        <Field label="이름" value={form.name} onChange={set('name')} required />
        <BirthDateField value={form.birthDate} onChange={set('birthDate')} />
        <label className="block text-sm text-[#123044]">
          성별
          <select
            value={form.gender}
            onChange={(e) => set('gender')(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3"
          >
            <option value="">선택 안 함</option>
            <option value="여성">여성</option>
            <option value="남성">남성</option>
          </select>
        </label>
        <PhoneField label="휴대폰 번호" value={form.phone} onChange={set('phone')} required />
        <Field label="이메일 (로그인 아이디)" type="email" value={form.email} onChange={set('email')} required />
        <Field label="비밀번호 (8자 이상)" type="password" value={form.password} onChange={set('password')} required />
        <RegionSearchField
          region={form.region}
          onSearch={() => {
            openAddressSearch(({ region, address }) => {
              setForm((prev) => ({ ...prev, region, address: address || prev.address }));
            }).catch((err: unknown) => {
              setError(err instanceof Error ? err.message : '주소 검색을 불러오지 못했습니다.');
            });
          }}
        />
        <Field label="주소" value={form.address} onChange={set('address')} />
        <FootSizeSelect value={form.footSizeMm} onChange={set('footSizeMm')} />
        <label className="block text-sm text-[#123044]">
          상의 사이즈
          <select
            value={form.topSize}
            onChange={(e) => set('topSize')(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3"
          >
            {TOP_SIZES.map((size) => (
              <option key={size || 'none'} value={size}>
                {size || '선택 안 함'}
              </option>
            ))}
          </select>
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={loading} className="cta-button w-full">
          {loading ? '가입 중' : '가입하고 로그인'}
        </button>
        <p className="text-sm text-[#123044]/70">
          이미 계정이 있으면 <Link href="/student/login" className="underline">로그인</Link>
        </p>
      </form>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm text-[#123044]">
      {label}
      <input
        type={type}
        value={value}
        required={required}
        min={type === 'number' ? 150 : undefined}
        max={type === 'number' ? 330 : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]"
      />
    </label>
  );
}
