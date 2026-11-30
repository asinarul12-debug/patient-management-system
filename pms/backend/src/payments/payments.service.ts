import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import Razorpay from 'razorpay';
import { Payment } from './payment.entity';
import { Bill } from '../bills/bill.entity';
import { CreateOrderDto, VerifyPaymentDto } from './payment.dto';

@Injectable()
export class PaymentsService {
  private rzp: any;
  private keyId: string;
  private keySecret: string;

  constructor(
    @InjectRepository(Payment) private payments: Repository<Payment>,
    @InjectRepository(Bill) private bills: Repository<Bill>,
    config: ConfigService,
  ) {
    this.keyId = config.get('RAZORPAY_KEY_ID');
    this.keySecret = config.get('RAZORPAY_KEY_SECRET');
    this.rzp = new Razorpay({ key_id: this.keyId, key_secret: this.keySecret });
  }

  findAll() { return this.payments.find({ order: { id: 'DESC' } }); }

  // Step 1: create a Razorpay order for a bill. The amount always comes from the bill, never from the browser.
  async createOrder(dto: CreateOrderDto) {
    const bill = await this.bills.findOneBy({ id: dto.billId });
    if (!bill) throw new NotFoundException('Bill not found');
    if (bill.status === 'paid') throw new BadRequestException('This bill is already paid');
    const order = await this.rzp.orders.create({
      amount: Math.round(bill.amount * 100), // paise
      currency: 'INR',
      receipt: `bill_${bill.id}_${Date.now()}`,
    });
    await this.payments.save(this.payments.create({ bill, razorpayOrderId: order.id, amount: bill.amount }));
    return { orderId: order.id, amount: order.amount, currency: order.currency, key: this.keyId };
  }

  // Step 2: verify the signature from Razorpay Checkout, then mark payment and bill as paid
  async verify(dto: VerifyPaymentDto) {
    const payment = await this.payments.findOneBy({ razorpayOrderId: dto.razorpay_order_id });
    if (!payment) throw new NotFoundException('Order not found');
    const expected = crypto.createHmac('sha256', this.keySecret)
      .update(`${dto.razorpay_order_id}|${dto.razorpay_payment_id}`).digest('hex');
    const ok = expected.length === dto.razorpay_signature.length &&
      crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(dto.razorpay_signature));
    payment.razorpayPaymentId = dto.razorpay_payment_id;
    payment.razorpaySignature = dto.razorpay_signature;
    if (!ok) {
      payment.status = 'failed';
      await this.payments.save(payment);
      throw new BadRequestException('Payment verification failed');
    }
    payment.status = 'paid';
    await this.payments.save(payment);
    await this.bills.update(payment.bill.id, { status: 'paid' });
    return payment;
  }
}
