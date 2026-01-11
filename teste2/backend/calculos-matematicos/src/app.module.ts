import { Module } from '@nestjs/common';
import { CalculosFinanceirosModule } from './modules/financeiro/calculosFinanceiros.module';

@Module({
  imports: [CalculosFinanceirosModule],
  providers: [],
})
export class AppModule {}
