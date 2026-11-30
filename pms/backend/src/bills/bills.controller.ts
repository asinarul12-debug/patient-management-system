import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { BillsService } from './bills.service';
import { CreateBillDto } from './bill.dto';

@UseGuards(JwtGuard)
@Controller('bills')
export class BillsController {
  constructor(private svc: BillsService) {}
  @Get() findAll() { return this.svc.findAll(); }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.svc.findOne(id); }
  @Post() create(@Body() dto: CreateBillDto) { return this.svc.create(dto); }
}
