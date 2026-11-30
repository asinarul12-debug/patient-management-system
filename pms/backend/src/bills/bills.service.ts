import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bill } from './bill.entity';
import { Patient } from '../patients/patient.entity';
import { Payment } from '../payments/payment.entity';
import { CreateBillDto } from './bill.dto';

@Injectable()
export class BillsService {
  constructor(
    @InjectRepository(Bill) private bills: Repository<Bill>,
    @InjectRepository(Patient) private patients: Repository<Patient>,
    @InjectRepository(Payment) private payments: Repository<Payment>,
  ) {}

  findAll() { return this.bills.find({ order: { id: 'DESC' } }); }

  async findOne(id: number) {
    const bill = await this.bills.findOneBy({ id });
    if (!bill) throw new NotFoundException('Bill not found');
    const payments = await this.payments.find({ where: { bill: { id } }, order: { id: 'DESC' } });
    return { ...bill, payments };
  }

  async create(dto: CreateBillDto) {
    const patient = await this.patients.findOneBy({ id: dto.patientId });
    if (!patient) throw new NotFoundException('Patient not found');
    return this.bills.save(this.bills.create({ patient, description: dto.description, amount: dto.amount }));
  }
}
