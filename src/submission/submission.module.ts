import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MulterModule } from '@nestjs/platform-express';
import { Submission, SubmissionSchema } from 'src/modules/models/submission.schema';
import { Task, TaskSchema } from 'src/modules/models/task.schema';
import { Course, CourseSchema } from 'src/modules/models/course.schema';
import { SubmissionController } from './submission.controller';
import { SubmissionService } from './submission.service';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Submission.name, schema: SubmissionSchema },
      { name: Task.name, schema: TaskSchema },
      { name: Course.name, schema: CourseSchema },
    ]),
    MulterModule.register({ dest: './uploads' }),
    AuthModule,
  ],
  controllers: [SubmissionController],
  providers: [SubmissionService],
  exports: [SubmissionService],
})
export class SubmissionModule {}