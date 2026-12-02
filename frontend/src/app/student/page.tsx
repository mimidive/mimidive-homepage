'use client';

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { api, type StudentProfile } from '@/lib/api';
import { useAuthStore } from '@/store/auth';
import { StudentMenu } from '@/components/student/StudentMenu';

const TOP_SIZES = ['', 'XS', 'S', 'M', 'L', 'XL', '기타'];

export default function StudentCenterPage() {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!token || user?.role !== 'STUDENT') return;
    api.students
      .me(token)
      .then(setProfile)
      .catch((err) => setError(err instanceof Error ? err.message : '프로필을 불러오지 못했습니다.'));
  }, [token, user]);

  if (!token || user?.role !== 'STUDENT') {
    return (
      <main className="page-shell py-16">
        <div className="content-card mx-auto max-w-lg space-y-4 p-6 sm:p-8">
          <p className="text-xs tracking-[0.16em] text-[#5f7c8a]">STUDENT CENTER</p>
          <h1 className="text-2xl font-medium text-[#123044]">학생 전용 페이지</h1>
          <p className="text-sm leading-6 text-[#123044]/70">
            로그인하면 본인 정보만 확인할 수 있습니다. 기존 수강생 공지 페이지는 그대로 유지됩니다.
          </p>
          <div className="flex gap-3">
            <Link href="/student/login" className="cta-button">로그인</Link>
            <Link href="/student/join" className="cta-button">회원가입</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell py-10">
      <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <StudentMenu />
        <section className="content-card p-6 sm:p-8">
          <h1 className="text-2xl font-medium text-[#123044]">MY PROFILE</h1>
          {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
          {saved && <p className="mt-4 text-sm text-[#123044]">{saved}</p>}
          {profile && (
            editing ? (
              <ProfileForm
                profile={profile}
                token={token}
                onSaved={(next) => {
                  setProfile(next);
                  setEditing(false);
                  setSaved('저장했습니다.');
                }}
                onCancel={() => setEditing(false)}
              />
            ) : (
              <ProfileView profile={profile} onEdit={() => { setSaved(''); setEditing(true); }} />
            )
          )}
        </section>
      </div>
    </main>
  );
}

function ProfileView({ profile, onEdit }: { profile: StudentProfile; onEdit: () => void }) {
  const rows: [string, string][] = [
    ['이름', profile.name],
    ['생년월일', profile.birthDate || '—'],
    ['성별', profile.gender || '—'],
    ['휴대폰', profile.phone],
    ['이메일', profile.email],
    ['거주 지역', profile.region || '—'],
    ['주소', profile.address || '—'],
    ['발 사이즈', profile.footSizeMm ? `${profile.footSizeMm} mm` : '—'],
    ['상의 사이즈', profile.topSize || '—'],
  ];
  return (
    <div className="mt-6">
      <dl className="grid gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-[#5f7c8a]">{label}</dt>
            <dd className="mt-1 text-[#123044]">{value}</dd>
          </div>
        ))}
      </dl>
      <button type="button" onClick={onEdit} className="cta-button mt-6">
        회원 정보 수정
      </button>
    </div>
  );
}

function ProfileForm({
  profile,
  token,
  onSaved,
  onCancel,
}: {
  profile: StudentProfile;
  token: string;
  onSaved: (profile: StudentProfile) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    name: profile.name,
    birthDate: profile.birthDate || '',
    gender: profile.gender || '',
    phone: profile.phone,
    region: profile.region || '',
    address: profile.address || '',
    footSizeMm: profile.footSizeMm ? String(profile.footSizeMm) : '',
    topSize: profile.topSize || '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const next = await api.students.update(token, {
        name: form.name,
        birthDate: form.birthDate || undefined,
        gender: form.gender,
        phone: form.phone,
        region: form.region,
        address: form.address,
        footSizeMm: form.footSizeMm ? Number(form.footSizeMm) : undefined,
        topSize: form.topSize || undefined,
      });
      onSaved(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : '저장에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
      <Text label="이름" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
      <Text label="생년월일" type="date" value={form.birthDate} onChange={(v) => setForm({ ...form, birthDate: v })} />
      <Text label="휴대폰" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
      <label className="text-sm text-[#123044]">
        성별
        <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="mt-1 w-full rounded-xl border border-[#123044]/15 px-3 py-3">
          <option value="">선택 안 함</option>
          <option value="여성">여성</option>
          <option value="남성">남성</option>
        </select>
      </label>
      <Text label="거주 지역" value={form.region} onChange={(v) => setForm({ ...form, region: v })} />
      <Text label="주소" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
      <Text label="발 사이즈 (mm)" type="number" value={form.footSizeMm} onChange={(v) => setForm({ ...form, footSizeMm: v })} />
      <label className="text-sm text-[#123044]">
        상의 사이즈
        <select value={form.topSize} onChange={(e) => setForm({ ...form, topSize: e.target.value })} className="mt-1 w-full rounded-xl border border-[#123044]/15 px-3 py-3">
          {TOP_SIZES.map((size) => (
            <option key={size || 'none'} value={size}>{size || '선택 안 함'}</option>
          ))}
        </select>
      </label>
      {error && <p className="text-sm text-red-700 sm:col-span-2">{error}</p>}
      <div className="flex gap-3 sm:col-span-2">
        <button type="submit" disabled={loading} className="cta-button">{loading ? '저장 중' : '저장'}</button>
        <button type="button" onClick={onCancel} className="text-sm text-[#5f7c8a] underline">취소</button>
      </div>
    </form>
  );
}

function Text({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="text-sm text-[#123044]">
      {label}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-[#123044]/15 px-3 py-3 outline-none focus:border-[#123044]"
      />
    </label>
  );
}
