import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Patient } from './patient.entity';
import { CreatePatientDto, UpdatePatientDto } from './patient.dto';

@Injectable()
export class PatientsService {
  constructor(@InjectRepository(Patient) private repo: Repository<Patient>) {}

  findAll(q?: string) {
    const where = q ? [{ name: ILike(`%${q}%`) }, { phone: ILike(`%${q}%`) }] : {};
    return this.repo.find({ where, order: { id: 'DESC' } });
  }
  async findOne(id: number) {
    const p = await this.repo.findOneBy({ id });
    if (!p) throw new NotFoundException('Patient not found');
    return p;
  }
  create(dto: CreatePatientDto) { return this.repo.save(this.repo.create(dto)); }
  async update(id: number, dto: UpdatePatientDto) {
    const p = await this.repo.findOneBy({ id });
    if (!p) throw new NotFoundException('Patient not found');
    return this.repo.save(Object.assign(p, dto));
  }
  async remove(id: number) {
    const r = await this.repo.delete(id);
    if (!r.affected) throw new NotFoundException('Patient not found');
    return { deleted: true };
  }
}
