'use client';

import { FormEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { api, type ConsentPacket, type ConsentSubmission, type StudentProfile } from '@/lib/api';
import { useAuthStore } from '@/store/auth';
import { StudentMenu } from '@/components/student/StudentMenu';

export default function StudentWaiverPage() {
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [packet, setPacket] = useState<ConsentPacket | null>(null);
  const [saved, setSaved] = useState<ConsentSubmission | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token || user?.role !== 'STUDENT') return;
    Promise.all([api.students.me(token), api.consents.current(token), api.consents.mine(token)])
      .then(([nextProfile, nextPacket, nextSaved]) => {
        setProfile(nextProfile);
        setPacket(nextPacket);
        const submission = nextSaved.submission;
        setSaved(submission && submission.version === nextPacket.version ? submission : null);
      })
      .catch((err) => setError(err instanceof Error ? err.message : '서약서를 불러오지 못했습니다.'));
  }, [token, user]);

  if (!token || user?.role !== 'STUDENT') {
    return (
      <main className="page-shell py-16">
        <div className="content-card mx-auto max-w-lg space-y-4 p-6 sm:p-8">
          <h1 className="text-2xl font-medium text-[#123044]">전자서약서</h1>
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
        <section className="content-card p-6 sm:p-8">
          <p className="text-xs tracking-[0.16em] text-[#5f7c8a]">STUDENT CENTER</p>
          <h1 className="mt-2 text-2xl font-medium text-[#123044]">전자서약서</h1>
          {error && <p className="mt-4 text-sm text-red-700">{error}</p>}
          {saved ? (
            <SubmittedView submission={saved} />
          ) : profile && packet ? (
            <WaiverForm
              token={token}
              profile={profile}
              packet={packet}
              onSubmitted={setSaved}
            />
          ) : null}
        </section>
      </div>
    </main>
  );
}

function SubmittedView({ submission }: { submission: ConsentSubmission }) {
  const when = new Date(submission.createdAt).toLocaleString('ko-KR');
  return (
    <div className="mt-6 space-y-5">
      <p className="text-sm leading-6 text-[#123044]">
        {submission.signerName} 님의 서약서가 {when}에 제출되었습니다. 약관 버전 {submission.version} 원문을 보관합니다.
      </p>
      {submission.items.map((item) => (
        <article key={item.code} className="rounded-2xl border border-[#123044]/10 p-4">
          <h2 className="text-base font-medium text-[#123044]">
            {item.title}
            <span className="ml-2 text-xs text-[#5f7c8a]">{item.agreed ? '동의' : '동의 안 함'}</span>
          </h2>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#123044]/80">{item.body}</p>
        </article>
      ))}
      <SignaturePreview label="본인 서명" src={submission.signatureDataUrl} />
      {submission.isMinor && submission.guardianSignatureDataUrl && (
        <div className="text-sm leading-6 text-[#123044]">
          <p>보호자 {submission.guardianName} ({submission.guardianRelation}) {submission.guardianPhone}</p>
          <SignaturePreview label="보호자 서명" src={submission.guardianSignatureDataUrl} />
        </div>
      )}
    </div>
  );
}

function WaiverForm({
  token,
  profile,
  packet,
  onSubmitted,
}: {
  token: string;
  profile: StudentProfile;
  packet: ConsentPacket;
  onSubmitted: (submission: ConsentSubmission) => void;
}) {
  const minorByBirth = isUnder19(profile.birthDate);
  const [reads, setReads] = useState<Record<string, boolean>>({});
  const [agreed, setAgreed] = useState<Record<string, boolean>>({});
  const [minorChoice, setMinorChoice] = useState(minorByBirth === true);
  const [guardian, setGuardian] = useState({ name: '', phone: '', relation: '' });
  const [healthNote, setHealthNote] = useState('');
  const [signature, setSignature] = useState('');
  const [guardianSignature, setGuardianSignature] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isMinor = minorByBirth === null ? minorChoice : minorByBirth;
  const requiredReady = packet.documents
    .filter((doc) => doc.required)
    .every((doc) => reads[doc.code] && agreed[doc.code]);
  const canSubmit = requiredReady && Boolean(signature) && (!isMinor || Boolean(guardian.name && guardian.phone && guardian.relation && guardianSignature));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError('');
    try {
      const result = await api.consents.submit(token, {
        version: packet.version,
        agreedCodes: packet.documents.filter((doc) => agreed[doc.code]).map((doc) => doc.code),
        isMinor,
        signatureDataUrl: signature,
        healthNote: healthNote.trim() || undefined,
        guardianName: isMinor ? guardian.name : undefined,
        guardianPhone: isMinor ? guardian.phone : undefined,
        guardianRelation: isMinor ? guardian.relation : undefined,
        guardianSignatureDataUrl: isMinor ? guardianSignature : undefined,
      });
      onSubmitted(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : '제출에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <p className="text-sm leading-7 text-[#123044]/75">
        각 항목을 끝까지 읽으면 동의를 선택할 수 있습니다. 사진·영상 동의만 선택이고, 나머지 다섯 항목과 서명이 있어야 제출됩니다.
      </p>
      {packet.documents.map((doc) => (
        <ConsentBlock
          key={doc.code}
          title={doc.title}
          body={doc.body}
          required={doc.required}
          read={Boolean(reads[doc.code])}
          checked={Boolean(agreed[doc.code])}
          onRead={() => setReads((prev) => ({ ...prev, [doc.code]: true }))}
          onCheck={(checked) => setAgreed((prev) => ({ ...prev, [doc.code]: checked }))}
        />
      ))}
      {agreed.health && (
        <label className="block text-sm text-[#123044]">
          강사에게 미리 알릴 건강 상태
          <textarea
            value={healthNote}
            maxLength={500}
            onChange={(event) => setHealthNote(event.target.value)}
            className="mt-2 min-h-24 w-full rounded-xl border border-[#123044]/15 px-3 py-3 outline-none focus:border-[#123044]"
            placeholder="없으면 비워 두셔도 됩니다."
          />
        </label>
      )}
      {minorByBirth === null && (
        <label className="flex items-start gap-3 text-sm leading-6 text-[#123044]">
          <input type="checkbox" checked={minorChoice} onChange={(event) => setMinorChoice(event.target.checked)} className="mt-1" />
          만 19세 미만입니다. 보호자 동의와 서명이 필요합니다.
        </label>
      )}
      {isMinor && (
        <div className="space-y-3 rounded-2xl bg-[#f3f6f7] p-4">
          <p className="text-sm font-medium text-[#123044]">보호자 동의</p>
          <input value={guardian.name} onChange={(event) => setGuardian({ ...guardian, name: event.target.value })} placeholder="보호자 이름" className="w-full rounded-xl border border-[#123044]/15 px-3 py-3" />
          <input value={guardian.relation} onChange={(event) => setGuardian({ ...guardian, relation: event.target.value })} placeholder="관계" className="w-full rounded-xl border border-[#123044]/15 px-3 py-3" />
          <input value={guardian.phone} onChange={(event) => setGuardian({ ...guardian, phone: event.target.value })} placeholder="보호자 연락처" className="w-full rounded-xl border border-[#123044]/15 px-3 py-3" />
          <SignaturePad label="보호자 서명" onChange={setGuardianSignature} />
        </div>
      )}
      <SignaturePad label="본인 서명" onChange={setSignature} />
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={!canSubmit || loading} className="cta-button disabled:cursor-not-allowed disabled:opacity-40">
        {loading ? '제출 중' : '서약서 제출'}
      </button>
    </form>
  );
}

function ConsentBlock({
  title,
  body,
  required,
  read,
  checked,
  onRead,
  onCheck,
}: {
  title: string;
  body: string;
  required: boolean;
  read: boolean;
  checked: boolean;
  onRead: () => void;
  onCheck: (checked: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || read) return;
    if (el.scrollHeight <= el.clientHeight + 8) onRead();
  }, [body, read, onRead]);

  const onScroll = () => {
    const el = ref.current;
    if (!el || read) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 8) onRead();
  };

  return (
    <article className="rounded-2xl border border-[#123044]/10 p-4">
      <h2 className="text-base font-medium text-[#123044]">
        {title}
        <span className="ml-2 text-xs text-[#5f7c8a]">{required ? '필수' : '선택'}</span>
      </h2>
      <div
        ref={ref}
        onScroll={onScroll}
        className="mt-3 max-h-52 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#f7f8f8] p-4 text-sm leading-7 text-[#123044]/85"
      >
        {body}
      </div>
      <label className={`mt-3 flex items-start gap-3 text-sm leading-6 ${read ? 'text-[#123044]' : 'text-[#123044]/40'}`}>
        <input
          type="checkbox"
          checked={checked}
          disabled={!read}
          onChange={(event) => onCheck(event.target.checked)}
          className="mt-1"
        />
        {read ? '내용을 확인했고 동의합니다.' : '아래로 끝까지 읽으면 동의할 수 있습니다.'}
      </label>
    </article>
  );
}

function SignaturePad({ label, onChange }: { label: string; onChange: (value: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    canvas.width = rect.width * scale;
    canvas.height = rect.height * scale;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(scale, scale);
    context.lineWidth = 2.4;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = '#123044';
  }, []);

  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const start = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const next = point(event);
    const context = canvas?.getContext('2d');
    if (!canvas || !next || !context) return;
    drawing.current = true;
    canvas.setPointerCapture(event.pointerId);
    context.beginPath();
    context.moveTo(next.x, next.y);
  };

  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const next = point(event);
    const context = canvasRef.current?.getContext('2d');
    if (!next || !context) return;
    context.lineTo(next.x, next.y);
    context.stroke();
    const url = canvasRef.current?.toDataURL('image/png') || '';
    onChange(url);
  };

  const stop = () => {
    drawing.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    onChange('');
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#123044]">{label}</p>
        <button type="button" onClick={clear} className="text-sm text-[#5f7c8a] underline">서명 지우기</button>
      </div>
      <canvas
        ref={canvasRef}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerCancel={stop}
        className="mt-2 h-36 w-full touch-none rounded-xl bg-white ring-1 ring-[#123044]/15"
        aria-label={label}
      />
    </div>
  );
}

function SignaturePreview({ label, src }: { label: string; src: string }) {
  return (
    <div>
      <p className="text-sm text-[#5f7c8a]">{label}</p>
      <img src={src} alt={label} className="mt-2 h-24 rounded-xl bg-white ring-1 ring-[#123044]/10" />
    </div>
  );
}

function isUnder19(birthDate: string | null) {
  if (!birthDate) return null;
  const birth = new Date(`${birthDate}T00:00:00`);
  const today = new Date();
  const adultOn = new Date(today.getFullYear() - 19, today.getMonth(), today.getDate());
  return birth > adultOn;
}
