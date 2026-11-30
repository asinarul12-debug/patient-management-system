import { IsInt, IsNotEmpty, IsNumber, Min } from 'class-validator';
export class CreateBillDto {
  @IsInt() patientId: number;
  @IsNotEmpty() description: string;
  @IsNumber() @Min(1) amount: number;
}
