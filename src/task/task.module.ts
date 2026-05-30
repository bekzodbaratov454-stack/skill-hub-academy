import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Task , TaskSchema } from 'src/modules/models/task.schema';
import { Course , CourseSchema } from 'src/modules/models/course.schema';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { AuthModule } from 'src/modules/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Task.name, schema: TaskSchema },
      { name: Course.name, schema: CourseSchema },
    ]),
    AuthModule,
  ],
  controllers: [TaskController],
  providers: [TaskService],
  exports: [TaskService],
})
export class TaskModule {}