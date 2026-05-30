import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto {

  @IsString()
  @IsNotEmpty({ message: "Task nomi bo'sh bo'lishi mumkin emas" })
  title: string;

  @IsString()
  @IsNotEmpty({ message: "Tavsif bo'sh bo'lishi mumkin emas" })
  description: string;

  @IsDateString({}, { message: "Muddat to'g'ri formatda bo'lishi kerak" })
  deadline: string;

  @IsString()
  @IsNotEmpty({ message: "Kurs ID bo'sh bo'lishi mumkin emas" })
  course_id: string;
}