import {Body,Controller,Get,Param,Patch,Post,UploadedFile,UseGuards,UseInterceptors,} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { SubmissionService } from './submission.service';
import { CreateSubmissionDto } from './create-submission';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('submissions')
export class SubmissionController {
  constructor(private submissionService: SubmissionService) {}


  @UseGuards(RolesGuard)
  @Roles('user')
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, unique + extname(file.originalname));
        },
      }),
    }),
  )
  create(
    @Body() dto: CreateSubmissionDto,
    @CurrentUser() user: any,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.submissionService.create(dto, user.sub, file.path);
  }


  @UseGuards(RolesGuard)
  @Roles('user')
  @Get('my')
  mySubmissions(@CurrentUser() user: any) {
    return this.submissionService.mySubmissions(user.sub);
  }


  @UseGuards(RolesGuard)
  @Roles('teacher')
  @Get('task/:taskId')
  getByCourse(
    @Param('taskId') taskId: string,
    @CurrentUser() user: any,
  ) {
    return this.submissionService.getByCourse(taskId, user.sub);
  }


  @UseGuards(RolesGuard)
  @Roles('teacher')
  @Patch(':id/score')
  giveScore(
    @Param('id') id: string,
    @Body('score') score: number,
    @CurrentUser() user: any,
  ) {
    return this.submissionService.giveScore(id, score, user.sub);
  }


  @UseGuards(RolesGuard)
  @Roles('admin')
  @Get()
  findAll() {
    return this.submissionService.findAll();
  }
}