import { ConflictException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Mode } from "fs";
import { Model } from "mongoose";
import { Course, CourseDocument } from "src/modules/models/course.schema";
import { Enrollment, EnrollmentDocument } from "src/modules/models/enrollment.schema";

@Injectable()
export class EnrollmentService {
    constructor(
        @InjectModel(Enrollment.name) private enrollmentModel: Model<EnrollmentDocument>,
        @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
    ) {}


    async enroll(studentId: string , courseId : string) {

        const course = await this.courseModel.findById(courseId);
        if(!course) throw new NotFoundException("Kurs topilmadu");

        const existing = await this.enrollmentModel.findOne({
            student_id: studentId,
            course_id: courseId,
        });

        if(existing) throw new ConflictException('Siz bu kursga allaqachon yozilgansiz');

        const enrollment = await this.enrollmentModel.create({
            student_id: studentId,
            course_id: courseId,
        });

        return { success: true, data: enrollment };
    }



      async myEnrollments(studentId: string) {
            return this.enrollmentModel
                .find({ student_id: studentId })
                .populate('course_id', 'title description image') // o'z malumotini kurish
    }



    async unenroll(studentId: string, courseId: string) {
        const enrollment = await this.enrollmentModel.findOne({
            student_id: studentId,
            course_id: courseId,
        });
        if(!enrollment) throw new NotFoundException('Siz bu kursga yozilmagansiz');

        await this.enrollmentModel.findByIdAndDelete(enrollment._id);
            return { success: true, message: 'Kursdan chiqildi' };
    }




    async courseStudents(courseId: string, teacherId: string) {

    const course = await this.courseModel.findById(courseId);
    if (!course) throw new NotFoundException('Kurs topilmadi');

    if (course.teacher_id.toString() !== teacherId) {
      throw new ForbiddenException('Bu kurs sizniki emas');
    }

    return this.enrollmentModel
      .find({ course_id: courseId })
      .populate('student_id', 'name email phone')
    }



    async findAll() {
        return this.enrollmentModel
        .find()
        .populate('student_id' , 'name email')
        .populate('course_id' , 'title')
    }
    


}