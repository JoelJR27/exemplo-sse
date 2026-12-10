export type OpcaoDeVoto = {
  nome: string;
  votos: number;
};

export const enquete: { valores: OpcaoDeVoto[]; totalDeVotos: number } = {
  valores: [
    { nome: "Flamengo", votos: 0 },
    { nome: "Palmeiras", votos: 0 },
    { nome: "Cruzeiro", votos: 0 },
  ],
  totalDeVotos: 0,
};
