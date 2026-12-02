import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { NoticesModule } from './notices/notices.module';
import { CoursesModule } from './courses/courses.module';
import { ApplicationsModule } from './applications/applications.module';
import { SchedulesModule } from './schedules/schedules.module';
import { WaiversModule } from './waivers/waivers.module';
import { StudentsModule } from './students/students.module';
import { ConsentsModule } from './consents/consents.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: 60_000,
        limit: 60,
      },
    ]),
    PrismaModule,
    AuthModule,
    NoticesModule,
    CoursesModule,
    ApplicationsModule,
    SchedulesModule,
    WaiversModule,
    StudentsModule,
    ConsentsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
