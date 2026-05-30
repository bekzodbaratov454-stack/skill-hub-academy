import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Course, CourseDocument } from "src/modules/models/course.schema";
import { CreateCourseDto } from "../dto/create.course.dto";
import { UpdateCourseDto } from "../dto/update.course.dto";

@Injectable()
export class CourseService {
    constructor(
        @InjectModel(Course.name) private courseModel: Model<CourseDocument>
    ) {}


    async findAll() {
        return this.courseModel
            .find({ isPublished: true })
            .populate('teacher_id' , 'name email')
    }


    async findAllAdmin() {
        return this.courseModel.find().populate('teacher_id' , 'name email');
    }


    async findOne(id: string) {
        const course = await this.courseModel.findById(id).populate('teacher_id' , 'name email');

        if(!course) throw new NotFoundException("Kurs topilmadi");
        
        return course;
    }


    async create(dto:CreateCourseDto, teacherId: string) {
        const course = await this.courseModel.create({
            ...dto,
            teacher_id: teacherId,
        });

        return {success:true , data: course}
    }


      async update(id: string, dto: UpdateCourseDto, teacherId: string) {
    const course = await this.courseModel.findById(id);

    if (!course) throw new NotFoundException('Kurs topilmadi');

    // Boshqalarnikiga mumkin emas(banned)
    if (course.teacher_id.toString() !== teacherId) {
      throw new ForbiddenException('Bu kurs sizniki emas');
    }

    const updated = await this.courseModel.findByIdAndUpdate(
      id,
      dto,
      { new: true }
    );

    return { success: true, data: updated };
  }



  async remove(id:string , userId: string, role:string) {
    const course = await this.courseModel.findById(id);

    if(!course) {
        throw new NotFoundException("Kurs topilmadi")
    }

    if(role !== 'admin' && course.teacher_id.toString() !== userId) {
        throw new ForbiddenException("Bu kurs sizniki emas")
    }

    await this.courseModel.findByIdAndDelete(id);

    return {
        success: true,
        message: "Kurs o'chirildi",
    };

  }



   async findMyCoruses(teacherId: string) {
        return this.courseModel.find({ teacher_id: teacherId });
  }


  
}