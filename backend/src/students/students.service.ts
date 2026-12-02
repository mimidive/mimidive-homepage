import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async me(userId: number) {
    const profile = await this.prisma.studentProfile.findUnique({
      where: { userId },
      include: { user: { select: { email: true, role: true } } },
    });
    if (!profile) {
      throw new NotFoundException('학생 정보를 찾을 수 없습니다.');
    }
    return this.present(profile);
  }

  async update(userId: number, dto: UpdateStudentDto) {
    const existing = await this.prisma.studentProfile.findUnique({ where: { userId } });
    if (!existing) {
      throw new NotFoundException('학생 정보를 찾을 수 없습니다.');
    }

    const profile = await this.prisma.studentProfile.update({
      where: { userId },
      data: {
        name: dto.name,
        birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
        gender: dto.gender,
        phone: dto.phone,
        region: dto.region,
        address: dto.address,
        footSizeMm: dto.footSizeMm,
        topSize: dto.topSize,
      },
      include: { user: { select: { email: true, role: true } } },
    });
    return this.present(profile);
  }

  private present(profile: {
    id: number;
    name: string;
    birthDate: Date | null;
    gender: string | null;
    phone: string;
    region: string | null;
    address: string | null;
    footSizeMm: number | null;
    topSize: string | null;
    user: { email: string };
  }) {
    return {
      id: profile.id,
      name: profile.name,
      birthDate: profile.birthDate ? profile.birthDate.toISOString().slice(0, 10) : null,
      gender: profile.gender,
      phone: profile.phone,
      email: profile.user.email,
      region: profile.region,
      address: profile.address,
      footSizeMm: profile.footSizeMm,
      topSize: profile.topSize,
    };
  }
}
