import {Controller, Delete, Get, Param, Post, UseGuards} from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard) 
@Controller('enrollments')
export class EnrollmentController {
  constructor(private enrollmentService: EnrollmentService) {}


  @UseGuards(RolesGuard)
  @Roles('user')
  @Post(':courseId')
  enroll(@Param('courseId') courseId: string, @CurrentUser() user: any) {
    return this.enrollmentService.enroll(user.sub, courseId);
  }


  @UseGuards(RolesGuard)
  @Roles('user')
  @Get('my')
  myEnrollments(@CurrentUser() user: any) {
    return this.enrollmentService.myEnrollments(user.sub);
  }


  @UseGuards(RolesGuard)
  @Roles('user')
  @Delete(':courseId')
  unenroll(@Param('courseId') courseId: string, @CurrentUser() user: any) {
    return this.enrollmentService.unenroll(user.sub, courseId);
  }



  @UseGuards(RolesGuard)
  @Roles('teacher')
  @Get('course/:courseId')
  courseStudents(
    @Param('courseId') courseId: string,
    @CurrentUser() user: any,
  ) {
    return this.enrollmentService.courseStudents(courseId, user.sub);
  }



  @UseGuards(RolesGuard)
  @Roles('admin')
  @Get()
  findAll() {
    return this.enrollmentService.findAll();
  }
}