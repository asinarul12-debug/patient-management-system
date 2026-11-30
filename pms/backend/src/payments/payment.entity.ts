import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Bill } from '../bills/bill.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn() id: number;
  @ManyToOne(() => Bill, { eager: true, onDelete: 'CASCADE' }) bill: Bill;
  @Column({ unique: true }) razorpayOrderId: string;
  @Column({ type: 'varchar', nullable: true }) razorpayPaymentId: string;
  @Column({ type: 'varchar', nullable: true }) razorpaySignature: string;
  @Column('numeric', { precision: 12, scale: 2, transformer: { to: (v) => v, from: (v) => parseFloat(v) } }) amount: number;
  @Column({ default: 'created' }) status: string; // created | paid | failed
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
