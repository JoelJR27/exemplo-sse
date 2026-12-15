import express, { type Request, type Response } from "express";
import cors from "cors";
import { enquete } from "./src/db/enquete";
import { clientes } from "./src/utils/clientes";
import { notificarClientes } from "./src/utils/notificarClientes";
import { calculaTotalDeVotos } from "./src/utils/calcularTotalDeVotos";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Consulta inicial da enquete.
app.get("/enquete", (req: Request, res: Response) => {
  return res.json(enquete);
});

// Conexão SSE.
app.get("/parciais", (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("Cache-Control", "no-cache");

  res.flushHeaders();

  clientes.add(res);

  // Envia o estado atual da enquete.
  res.write(`data: ${JSON.stringify(enquete)}\n\n`);

  res.on("close", () => {
    clientes.delete(res);
  });
});

// Registro de voto.
app.post("/votar", (req: Request, res: Response) => {
  const { voto } = req.body;

  if (typeof voto !== "string" || !voto.trim()) {
    return res.status(400).json({ message: "Voto inválido!" });
  }

  const opcaoEscolhida = enquete.valores.find(
    (opcao) => opcao.nome === voto.trim(),
  );

  if (!opcaoEscolhida) {
    return res.status(404).json({
      message: "Opção escolhida não encontrada.",
    });
  }

  opcaoEscolhida.votos++;

  enquete.totalDeVotos = calculaTotalDeVotos(enquete.valores);

  notificarClientes();

  return res.status(201).json({
    message: `Voto na opção ${voto} registrado.`,
  });
});

app.listen(PORT, () => {
  console.log(`App rodando na porta: ${PORT}`);
});
