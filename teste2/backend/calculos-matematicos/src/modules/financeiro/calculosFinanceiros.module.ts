import { Module } from '@nestjs/common';
import { CalculosFinanceirosController } from './calculosFinanceiros.controller';
import { CalculosFinanceirosService } from './calculosFinanceiros.service';

@Module({
  imports: [],
  controllers: [CalculosFinanceirosController],
  providers: [CalculosFinanceirosService],
  exports: [CalculosFinanceirosService],
})
export class CalculosFinanceirosModule {}
