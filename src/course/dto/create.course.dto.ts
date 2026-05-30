import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseDto {

  @IsString()
  @IsNotEmpty({ message: "Kurs nomi bo'sh bo'lishi mumkin emas" })
  title: string;

  @IsString()
  @IsNotEmpty({ message: "Tavsif bo'sh bo'lishi mumkin emas" })
  description: string;

  @IsString()
  @IsOptional()         
  image?: string;

  @IsBoolean()
  @IsOptional()       
  isPublished?: boolean;
}