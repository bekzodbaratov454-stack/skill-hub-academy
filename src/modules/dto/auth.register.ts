import { IsEmail, IsNumber, IsOptional, IsPhoneNumber, IsString, MinLength } from "class-validator";

export class RegisterAuthDto {

    @IsString()
    @MinLength(3)
    name: string

    @IsEmail()
    email: string   

    @IsString()
    @MinLength(6)
    password: string

    @IsOptional()
    @IsString()
    @IsPhoneNumber('UZ')
    phone?: string

}