'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth';

export default function StudentLoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.auth.login(email, password);
      if (res.user.role !== 'STUDENT') {
        setError('학생 계정이 아닙니다. 가입한 이메일로 로그인해 주세요.');
        return;
      }
      setAuth(res.accessToken, res.user);
      router.push('/student');
    } catch (err) {
      setError(err instanceof Error ? err.message : '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell py-16">
      <form onSubmit={submit} className="content-card mx-auto max-w-md space-y-4 p-6 sm:p-8">
        <p className="text-xs tracking-[0.16em] text-[#5f7c8a]">STUDENT CENTER</p>
        <h1 className="text-2xl font-medium text-[#123044]">학생 로그인</h1>
        <Field label="이메일" type="email" value={email} onChange={setEmail} required />
        <Field label="비밀번호" type="password" value={password} onChange={setPassword} required />
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={loading} className="cta-button w-full">
          {loading ? '로그인 중' : '로그인'}
        </button>
        <p className="text-sm text-[#123044]/70">
          아직 계정이 없으면 <Link href="/student/join" className="underline">회원가입</Link>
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
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-[#123044]/15 bg-white px-3 py-3 outline-none focus:border-[#123044]"
      />
    </label>
  );
}
