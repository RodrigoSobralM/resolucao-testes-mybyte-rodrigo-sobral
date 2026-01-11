import { Body, Controller, Post } from '@nestjs/common';
import { JurosSimplesDto } from 'src/modules/financeiro/dto/jurosSimples.dto';
import { CalculosFinanceirosService } from 'src/modules/financeiro/calculosFinanceiros.service';

@Controller('financeiro')
export class CalculosFinanceirosController {
  constructor(private readonly service: CalculosFinanceirosService) {}

  @Post('juros-simples')
  jurosSimples(@Body() body: JurosSimplesDto) {
    return this.service.calcularJurosSimples(
      body.capitalIncial,
      body.taxaJuros,
      body.tempo,
    );
  }

  @Post('juros-composto')
  jurosComposto(@Body() body: JurosSimplesDto) {
    return this.service.calcularJurosComposto(
      body.capitalIncial,
      body.taxaJuros,
      body.tempo,
    );
  }

  @Post('valor-presente')
  valorPresente(
    @Body() body: { valorFuturo: number; taxaJuros: number; tempo: number },
  ) {
    return this.service.calcularValorPresente(
      body.valorFuturo,
      body.taxaJuros,
      body.tempo,
    );
  }
}
