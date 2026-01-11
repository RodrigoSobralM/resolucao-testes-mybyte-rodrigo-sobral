import { IsNumber } from 'class-validator';

export class ValorPresenteDto {
  @IsNumber()
  valorFuturo: number;

  @IsNumber()
  taxaJuros: number;

  @IsNumber()
  tempo: number;
}
