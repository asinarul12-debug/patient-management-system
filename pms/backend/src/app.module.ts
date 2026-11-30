import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { PatientsModule } from './patients/patients.module';
import { BillsModule } from './bills/bills.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (c: ConfigService) => ({
        type: 'postgres',
        host: c.get('DB_HOST'), port: +c.get('DB_PORT'),
        username: c.get('DB_USER'), password: c.get('DB_PASS'), database: c.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true, // dev only: auto-creates tables
      }),
    }),
    AuthModule, PatientsModule, BillsModule, PaymentsModule,
  ],
})
export class AppModule {}
