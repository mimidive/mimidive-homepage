'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/auth';
import { StudentMenu } from '@/components/student/StudentMenu';
import { SafetyWaiverForm } from '@/components/student/SafetyWaiverForm';

export default function StudentSafetyPage() {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);

  if (!token || user?.role !== 'STUDENT') {
    return (
      <main className="page-shell py-16">
        <div className="content-card mx-auto max-w-lg space-y-4 p-6 sm:p-8">
          <h1 className="text-2xl font-medium text-[#123044]">안전 서약서</h1>
          <p className="text-sm leading-6 text-[#123044]/70">로그인한 학생만 서약서를 작성할 수 있습니다.</p>
          <Link href="/student/login" className="cta-button">로그인</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell py-10">
      <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <StudentMenu />
        <section>
          <p className="text-xs tracking-[0.16em] text-[#5f7c8a]">STUDENT CENTER</p>
          <h1 className="mt-2 text-2xl font-medium text-[#123044]">안전 서약서</h1>
          <div className="mt-6">
            <SafetyWaiverForm />
          </div>
        </section>
      </div>
    </main>
  );
}
