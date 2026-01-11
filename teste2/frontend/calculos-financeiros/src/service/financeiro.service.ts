import { JurosResponse, ValorPresenteResponse } from "@/types/financeiro";

const API_BASE_URL = "http://localhost:3001/";

async function post<T>(endpoint: string, data: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Error: ${error.message || response.statusText}`);
  }

  return response.json();
}

export const calculosFinanceiroService = {
  calcularJurosSimples(data: {
    capitalIncial: number;
    taxaJuros: number;
    tempo: number;
  }) {
    return post<JurosResponse>("financeiro/juros-simples", data);
  },

  calcularJurosComposto(data: {
    capitalIncial: number;
    taxaJuros: number;
    tempo: number;
  }) {
    return post<JurosResponse>("financeiro/juros-composto", data);
  },

  calcularValorPresente(data: {
    valorFuturo: number;
    taxaJuros: number;
    tempo: number;
  }) {
    return post<ValorPresenteResponse>("financeiro/valor-presente", data);
  },
};
