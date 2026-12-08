import {
  IsDateString,
  IsEmail,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export const TOP_SIZES = ['80', '85', '90', '95', '100', '105', '110', '115'] as const;

export class RegisterStudentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(80)
  name: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  gender?: string;

  @IsString()
  @MinLength(8)
  @MaxLength(40)
  phone: string;

  @IsEmail()
  @MaxLength(120)
  email: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  region?: string;

  @IsOptional()
  @IsString()
  @MaxLength(300)
  address?: string;

  @IsString()
  @MinLength(8)
  @MaxLength(80)
  password: string;

  @IsOptional()
  @IsInt()
  @Min(150)
  @Max(330)
  footSizeMm?: number;

  @IsOptional()
  @IsIn(TOP_SIZES)
  topSize?: string;
}
