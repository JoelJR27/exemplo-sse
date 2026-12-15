export type OpcaoDeVoto = {
  nome: string;
  votos: number;
};

export type Enquete = {
  valores: OpcaoDeVoto[];
  totalDeVotos: number;
};
