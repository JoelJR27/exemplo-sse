import type { Enquete } from "../types/enquete";
import { API_URL } from "../utils/api-url";

export async function buscarEnquete(): Promise<Enquete> {
  const response = await fetch(`${API_URL}/enquete`);

  if (!response.ok) {
    throw new Error("Não foi possível buscar a enquete.");
  }

  return response.json();
}

export async function registrarVoto(voto: string): Promise<void> {
  const response = await fetch(`${API_URL}/votar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ voto }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Não foi possível registrar o voto.");
  }
}
