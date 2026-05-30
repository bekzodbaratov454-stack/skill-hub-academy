import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';


import { CourseService } from './prettier/course.service';
import { CreateCourseDto } from './dto/create.course.dto';
import { UpdateCourseDto } from './dto/update.course.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';



@Controller('courses')
export class CourseController {
  constructor(private courseService: CourseService) {}



  @Get()
  findAll() {
    return this.courseService.findAll();
  }


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get('admin')
  findAllAdmin() {
    return this.courseService.findAllAdmin();
  }


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('teacher')
  @Get('my')
  findMyCourses(@CurrentUser() user: any) {
    return this.courseService.findMyCoruses(user.sub);
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.courseService.findOne(id);
  }


  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('teacher')
  @Post()
  create(@Body() dto: CreateCourseDto, @CurrentUser() user: any) {
    return this.courseService.create(dto, user.sub);
  }



  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('teacher')
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCourseDto,
    @CurrentUser() user: any,
  ) {
    return this.courseService.update(id, dto, user.sub);
  }



  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('teacher', 'admin')
  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.courseService.remove(id, user.sub, user.role);
  }
}