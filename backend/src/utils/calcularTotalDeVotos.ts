import { OpcaoDeVoto } from "../db/enquete";

export function calculaTotalDeVotos(listaDeOpcoes: OpcaoDeVoto[]): number {
  return listaDeOpcoes.reduce((anterior, atual) => {
    return anterior + atual.votos;
  }, 0);
}
