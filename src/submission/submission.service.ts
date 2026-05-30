import {ForbiddenException,Injectable,NotFoundException} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Submission, SubmissionDocument } from 'src/modules/models/submission.schema';
import { Task, TaskDocument } from 'src/modules/models/task.schema';
import { Course, CourseDocument } from 'src/modules/models/course.schema';
import { CreateSubmissionDto } from './create-submission';

@Injectable()
export class SubmissionService {

  constructor(
    @InjectModel(Submission.name) private submissionModel: Model<SubmissionDocument>,
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
    ) {}

    async create(dto: CreateSubmissionDto, studentId: string, file: string) {
    const task = await this.taskModel.findById(dto.task_id);
        if (!task) throw new NotFoundException('Task topilmadi');

    const submission = await this.submissionModel.create({
      task_id: dto.task_id,
      student_id: studentId,
      file,
    });

    return { success: true, data: submission };
  }




    async mySubmissions(studentId: string) {
        return this.submissionModel
        .find({ student_id: studentId })
        .populate('task_id', 'title deadline')
        .populate('student_id', 'name email');
  }




   async getByCourse(taskId: string, teacherId: string) {
        const task = await this.taskModel.findById(taskId);
            if (!task) throw new NotFoundException('Task topilmadi');

    const course = await this.courseModel.findById(task.course_id);
        if (!course) throw new NotFoundException('Kurs topilmadi');

    if (course.teacher_id.toString() !== teacherId) {
      throw new ForbiddenException('Bu kurs sizniki emas');
    }

    return this.submissionModel
      .find({ task_id: taskId })
      .populate('student_id', 'name email')
      .populate('task_id', 'title deadline');
  }






 async giveScore(id: string, score: number, teacherId: string) {
    const submission = await this.submissionModel.findById(id);
        if (!submission) throw new NotFoundException('Submission topilmadi');

    const task = await this.taskModel.findById(submission.task_id);
        if (!task) throw new NotFoundException('Task topilmadi');

    const course = await this.courseModel.findById(task.course_id);
        if (!course) throw new NotFoundException('Kurs topilmadi');

    if (course.teacher_id.toString() !== teacherId) {
      throw new ForbiddenException('Bu kurs sizniki emas');
    }

    const updated = await this.submissionModel.findByIdAndUpdate(
      id,
      { score },
      { new: true },
    );

    return { success: true, data: updated };
  }



    async findAll() {
        return this.submissionModel
            .find()
            .populate('student_id', 'name email')
            .populate('task_id', 'title deadline');
    }




  }

