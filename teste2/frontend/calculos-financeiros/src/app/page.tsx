"use client"

import { calculosFinanceiroService } from "@/service/financeiro.service";
import { JurosResponse, ValorPresenteResponse } from "@/types/financeiro";
import { useState } from "react";
import { homeStyles as styles } from "@/styles/home.styles";
import { ResultadoCard } from "@/components/resultado";

type resultado = JurosResponse | ValorPresenteResponse | null;

export default function Home() {
  const [capital, setCapital] = useState("");
  const [taxa, setTaxa] = useState("");
  const [tempo, setTempo] = useState("");
  const [taxaValorPresente, setTaxaValorPresente] = useState("");
  const [tempoValorPresente, setTempoValorPresente] = useState("");
  const [valorFuturo, setValorFuturo] = useState("");
  const [resultado, setResultado] = useState<resultado>(null);

  const handleCalculoJurosSimples = async () => {
    const res = await calculosFinanceiroService.calcularJurosSimples({
      capitalIncial: Number(capital),
      taxaJuros: Number(taxa),
      tempo: Number(tempo),
    });
    setResultado(res);
  };

  const handleCalculoJurosCompostos = async () => {
    const res = await calculosFinanceiroService.calcularJurosComposto({
      capitalIncial: Number(capital),
      taxaJuros: Number(taxa),
      tempo: Number(tempo),
    });
    setResultado(res);
  };

  const handleCalculoValorPresente = async () => {
    const res = await calculosFinanceiroService.calcularValorPresente({
      valorFuturo: Number(valorFuturo),
      taxaJuros: Number(taxa),
      tempo: Number(tempo),
    });
    setResultado(res);
  };

  

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Cálculos Financeiros</h1>

      <div style={styles.card}>
        <input
          placeholder="Capital inicial"
          value={capital}
          onChange={(e) => setCapital(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Taxa de juros (%)"
          value={taxa}
          onChange={(e) => setTaxa(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Tempo (períodos)"
          value={tempo}
          onChange={(e) => setTempo(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttons}>
          <button onClick={handleCalculoJurosSimples} style={styles.button}>
            Juros Simples
          </button>

          <button onClick={handleCalculoJurosCompostos} style={styles.button}>
            Juros Compostos
          </button>
        </div>
      </div>

      <div style={styles.card}>
        <input
          placeholder="Valor futuro"
          value={valorFuturo}
          onChange={(e) => setValorFuturo(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Taxa de juros (%)"
          value={taxaValorPresente}
          onChange={(e) => setTaxaValorPresente(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Tempo (períodos)"
          value={tempoValorPresente}
          onChange={(e) => setTempoValorPresente(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleCalculoValorPresente} style={styles.buttonFull}>
          Valor Presente
        </button>
      </div>
      {resultado && <ResultadoCard resultado={resultado} />}
    </main>
  );
}
