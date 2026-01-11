import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculosFinanceirosService {
  calcularJurosSimples(
    capitalIncial: number,
    taxaJuros: number,
    tempo: number,
  ) {
    const juros = (capitalIncial * taxaJuros * tempo) / 100;
    const montante = capitalIncial + juros;

    return { montante, juros };
  }

  calcularJurosComposto(
    capitalIncial: number,
    taxaJuros: number,
    tempo: number,
  ) {
    const montante = capitalIncial * Math.pow(1 + taxaJuros / 100, tempo);
    const juros = montante - capitalIncial;

    return {
      montante: Number(montante.toFixed(2)),
      juros: Number(juros.toFixed(2)),
    };
  }

  calcularValorPresente(valorFuturo: number, taxaJuros: number, tempo: number) {
    const valorPresente = valorFuturo / Math.pow(1 + taxaJuros / 100, tempo);
    return { valorPresente: Number(valorPresente.toFixed(2)) };
  }
}
