import { formatCurrency } from "@/utils/formatNumber";
import { resultadoStyles as styles } from "./resultadoCard.styles";

type JurosResponse = {
  montante: number;
  juros: number;
};

type ValorPresenteResponse = {
  valorPresente: number;
};

type ResultadoCardProps = {
  resultado: JurosResponse | ValorPresenteResponse;
};

export const ResultadoCard = ({ resultado }: ResultadoCardProps) => {
  if ("valorPresente" in resultado) {
    return (
      <div style={styles.card}>
        <h3 style={styles.title}>Valor Presente</h3>

        <div style={styles.row}>
          <span>Valor Presente</span>
          <strong>R$ {formatCurrency(resultado.valorPresente)}</strong>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Resultado</h3>

      <div style={styles.row}>
        <span>Montante</span>
        <strong>R$ {formatCurrency(resultado.montante)}</strong>
      </div>

      <div style={styles.row}>
        <span>Juros</span>
        <strong>R$ {formatCurrency(resultado.juros)}</strong>
      </div>
    </div>
  );
};
