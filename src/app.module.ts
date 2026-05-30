import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { CourseModule } from './course/prettier/course.module';
import { EnrollmentModule } from './enrollment/enrollment.module';
import { TaskModule } from './task/task.module';
import { SubmissionModule } from './submission/submission.module';
import { MailModule } from './mail/mail.module';
import { TelegramModule } from './telegram/telegram.module';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.getOrThrow<string>('MONGODB_URL'),
      }),
    }),
    AuthModule,
    UserModule,
    CourseModule,
    EnrollmentModule,
    TaskModule,
    SubmissionModule,
    MailModule,
    AppModule,
    TelegramModule,
  ],
})
export class AppModule {}
