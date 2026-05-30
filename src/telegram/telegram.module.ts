// src/telegram/telegram.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TelegramService } from './telegram.service';
import { TelegramController } from './telegram.controller';
import { Task, TaskSchema } from 'src/modules/models/task.schema';
import { Course, CourseSchema } from 'src/modules/models/course.schema';
import { Enrollment, EnrollmentSchema } from 'src/modules/models/enrollment.schema';
import { User, UserSchema } from 'src/modules/models/user.schema';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Task.name, schema: TaskSchema },
      { name: Course.name, schema: CourseSchema },
      { name: Enrollment.name, schema: EnrollmentSchema },
      { name: User.name, schema: UserSchema },
    ]),
    AuthModule,
  ],
  controllers: [TelegramController],
  providers: [TelegramService],
})
export class TelegramModule {}