import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
@Entity('patients')
export class Patient {
  @PrimaryGeneratedColumn() id: number;
  @Column() name: string;
  @Column('int') age: number;
  @Column() gender: string;
  @Column() phone: string;
  @Column({ default: 'O+' }) bloodGroup: string;
  @Column({ type: 'text', nullable: true }) diagnosis: string;
  @Column({ default: 'Outpatient' }) status: string;
  @CreateDateColumn() createdAt: Date;
}
