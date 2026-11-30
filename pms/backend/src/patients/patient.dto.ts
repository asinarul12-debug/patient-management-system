import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Max, Min } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreatePatientDto {
  @IsNotEmpty() name: string;
  @IsInt() @Min(0) @Max(120) age: number;
  @IsIn(['Male', 'Female', 'Other']) gender: string;
  @Matches(/^[0-9+\-\s]{7,15}$/, { message: 'Invalid phone number' }) phone: string;
  @IsOptional() @IsString() bloodGroup?: string;
  @IsOptional() @IsString() diagnosis?: string;
  @IsOptional() @IsIn(['Outpatient', 'Admitted', 'Critical', 'Discharged']) status?: string;
}
export class UpdatePatientDto extends PartialType(CreatePatientDto) {}
