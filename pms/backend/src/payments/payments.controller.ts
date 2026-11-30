import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { PaymentsService } from './payments.service';
import { CreateOrderDto, VerifyPaymentDto } from './payment.dto';

@UseGuards(JwtGuard)
@Controller('payments')
export class PaymentsController {
  constructor(private svc: PaymentsService) {}
  @Get() findAll() { return this.svc.findAll(); }
  @Post('order') createOrder(@Body() dto: CreateOrderDto) { return this.svc.createOrder(dto); }
  @Post('verify') verify(@Body() dto: VerifyPaymentDto) { return this.svc.verify(dto); }
}
