import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Patient } from '../patients/patient.entity';

@Entity('bills')
export class Bill {
  @PrimaryGeneratedColumn() id: number;
  @ManyToOne(() => Patient, { eager: true, onDelete: 'CASCADE' }) patient: Patient;
  @Column() description: string;
  @Column('numeric', { precision: 12, scale: 2, transformer: { to: (v) => v, from: (v) => parseFloat(v) } }) amount: number;
  @Column({ default: 'pending' }) status: string; // pending | paid
  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
