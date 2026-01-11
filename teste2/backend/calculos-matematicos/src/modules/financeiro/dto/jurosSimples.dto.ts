import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class JurosSimplesDto {
  @Type(() => Number)
  @IsNumber()
  capitalIncial: number;

  @Type(() => Number)
  @IsNumber()
  taxaJuros: number;

  @Type(() => Number)
  @IsNumber()
  tempo: number;
}
