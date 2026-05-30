import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSubmissionDto {
  @IsString()
  @IsNotEmpty({ message: "Task ID bo'sh bo'lishi mumkin emas" })
  task_id: string;
}