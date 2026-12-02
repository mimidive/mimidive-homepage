import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CONSENT_DOCUMENTS, CONSENT_VERSION } from './consent-texts';
import { SubmitConsentDto } from './dto/submit-consent.dto';

@Injectable()
export class ConsentsService {
  constructor(private prisma: PrismaService) {}

  current() {
    return {
      version: CONSENT_VERSION,
      documents: CONSENT_DOCUMENTS.map(({ code, title, required, body }) => ({
        code,
        title,
        required,
        body,
      })),
    };
  }

  async latest(userId: number) {
    const submission = await this.prisma.consentSubmission.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { items: true },
    });
    return { submission: submission ? this.present(submission) : null };
  }

  async submit(userId: number, dto: SubmitConsentDto) {
    if (dto.version !== CONSENT_VERSION) {
      throw new BadRequestException('약관이 갱신되었습니다. 다시 읽어 주세요.');
    }

    const profile = await this.prisma.studentProfile.findUnique({ where: { userId } });
    if (!profile) {
      throw new BadRequestException('학생 정보를 찾을 수 없습니다.');
    }

    const minorByBirth = profile.birthDate ? isUnder19(profile.birthDate) : null;
    const isMinor = minorByBirth === null ? dto.isMinor : minorByBirth;
    if (isMinor) {
      if (!dto.guardianName || !dto.guardianPhone || !dto.guardianRelation || !dto.guardianSignatureDataUrl) {
        throw new BadRequestException('미성년자는 보호자 정보와 보호자 서명이 필요합니다.');
      }
    }

    const required = CONSENT_DOCUMENTS.filter((doc) => doc.required).map((doc) => doc.code);
    const missing = required.filter((code) => !dto.agreedCodes.includes(code));
    if (missing.length) {
      throw new BadRequestException('필수 동의 항목을 모두 확인해 주세요.');
    }

    const known = new Set(CONSENT_DOCUMENTS.map((doc) => doc.code));
    if (dto.agreedCodes.some((code) => !known.has(code))) {
      throw new BadRequestException('알 수 없는 동의 항목입니다.');
    }

    const photoConsent = dto.agreedCodes.includes('photo');
    const submission = await this.prisma.consentSubmission.create({
      data: {
        userId,
        signerName: profile.name,
        signatureDataUrl: dto.signatureDataUrl,
        photoConsent,
        healthNote: dto.healthNote?.trim() || null,
        isMinor,
        guardianName: isMinor ? dto.guardianName : null,
        guardianPhone: isMinor ? dto.guardianPhone : null,
        guardianRelation: isMinor ? dto.guardianRelation : null,
        guardianSignatureDataUrl: isMinor ? dto.guardianSignatureDataUrl : null,
        version: CONSENT_VERSION,
        items: {
          create: CONSENT_DOCUMENTS.map((doc) => ({
            code: doc.code,
            title: doc.title,
            required: doc.required,
            agreed: dto.agreedCodes.includes(doc.code),
            body: doc.body,
          })),
        },
      },
      include: { items: true },
    });

    return this.present(submission);
  }

  private present(submission: {
    id: number;
    signerName: string;
    signatureDataUrl: string;
    photoConsent: boolean;
    healthNote: string | null;
    isMinor: boolean;
    guardianName: string | null;
    guardianPhone: string | null;
    guardianRelation: string | null;
    guardianSignatureDataUrl: string | null;
    version: string;
    createdAt: Date;
    items: { code: string; title: string; required: boolean; agreed: boolean; body: string }[];
  }) {
    return {
      id: submission.id,
      signerName: submission.signerName,
      signatureDataUrl: submission.signatureDataUrl,
      photoConsent: submission.photoConsent,
      healthNote: submission.healthNote,
      isMinor: submission.isMinor,
      guardianName: submission.guardianName,
      guardianPhone: submission.guardianPhone,
      guardianRelation: submission.guardianRelation,
      guardianSignatureDataUrl: submission.guardianSignatureDataUrl,
      version: submission.version,
      createdAt: submission.createdAt.toISOString(),
      items: submission.items.map((item) => ({
        code: item.code,
        title: item.title,
        required: item.required,
        agreed: item.agreed,
        body: item.body,
      })),
    };
  }
}

function isUnder19(birthDate: Date) {
  const today = new Date();
  const adultOn = new Date(today.getFullYear() - 19, today.getMonth(), today.getDate());
  return birthDate > adultOn;
}
