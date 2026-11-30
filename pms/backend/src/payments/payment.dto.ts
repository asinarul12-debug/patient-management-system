import { IsInt, IsString } from 'class-validator';
export class CreateOrderDto { @IsInt() billId: number; }
export class VerifyPaymentDto {
  @IsString() razorpay_order_id: string;
  @IsString() razorpay_payment_id: string;
  @IsString() razorpay_signature: string;
}
