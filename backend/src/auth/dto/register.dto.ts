import { Role } from '@prisma/client';
import {IsEmail, IsNumber, IsString, IsEnum,IsOptional} from 'class-validator'

export class RegisterDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  password!: string;

  @IsEnum(Role)
  role!: Role;

   @IsOptional()
  @IsString()
  rollNo?: string;

  @IsOptional()
  @IsString()
  branch?: string;

  @IsOptional()
  @IsNumber()
  cgpa?: number;
}