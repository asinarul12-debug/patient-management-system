import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { PatientsService } from './patients.service';
import { CreatePatientDto, UpdatePatientDto } from './patient.dto';

@UseGuards(JwtGuard)
@Controller('patients')
export class PatientsController {
  constructor(private svc: PatientsService) {}
  @Get() findAll(@Query('q') q?: string) { return this.svc.findAll(q); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }
  @Post() create(@Body() dto: CreatePatientDto) { return this.svc.create(dto); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePatientDto) { return this.svc.update(id, dto); }
  @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.svc.remove(id); }
}
