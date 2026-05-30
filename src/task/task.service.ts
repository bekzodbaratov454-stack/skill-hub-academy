import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task , TaskDocument } from 'src/modules/models/task.schema';
import { Course , CourseDocument } from 'src/modules/models/course.schema';
import { UpdateTaskDto } from './dto/update-task.dto';
import { CreateTaskDto } from './dto/create.task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
  ) {}


  async findByCourse(courseId: string) {
    const course = await this.courseModel.findById(courseId);
    if (!course) throw new NotFoundException('Kurs topilmadi');

    return this.taskModel
      .find({ course_id: courseId })
      .populate('course_id', 'title');
  }


  async findOne(id: string) {
    const task = await this.taskModel
      .findById(id)
      .populate('course_id', 'title');

    if (!task) throw new NotFoundException('Task topilmadi');

    return task;
  }



  async create(dto: CreateTaskDto, teacherId: string) {
    const course = await this.courseModel.findById(dto.course_id);
    if (!course) throw new NotFoundException('Kurs topilmadi');

    if (course.teacher_id.toString() !== teacherId) {
      throw new ForbiddenException('Bu kurs sizniki emas');
    }

    const task = await this.taskModel.create({
      title: dto.title,
      description: dto.description,
      deadline: new Date(dto.deadline),
      course_id: dto.course_id,
    });

    return { success: true, data: task };
  }



  async update(id: string, dto: UpdateTaskDto, teacherId: string) {
    const task = await this.taskModel.findById(id);
    if (!task) throw new NotFoundException('Task topilmadi');

    const course = await this.courseModel.findById(task.course_id);
    if (!course) throw new NotFoundException('Kurs topilmadi');
    if (course.teacher_id.toString() !== teacherId) {
      throw new ForbiddenException('Bu task sizniki emas');
    }

    const updated = await this.taskModel.findByIdAndUpdate(
      id,
      dto,
      { new: true }
    );

    return { success: true, data: updated };
  }



  async remove(id: string, userId: string, role: string) {
    const task = await this.taskModel.findById(id);
    if (!task) throw new NotFoundException('Task topilmadi');

    if (role !== 'admin') {
      const course = await this.courseModel.findById(task.course_id);
      if (!course) throw new NotFoundException('Kurs topilmadi');
      if (course.teacher_id.toString() !== userId) {
        throw new ForbiddenException('Bu task sizniki emas');
      }
    }

    await this.taskModel.findByIdAndDelete(id);

    return { success: true, message: 'Task o\'chirildi' };
  }
}