import express, { type Request, type Response } from "express";
import cors from "cors";
import { enquete } from "./src/db/enquete";
import { notificarClientes } from "./src/utils/notificarClientes";
import { calculaTotalDeVotos } from "./src/utils/calcularTotalDeVotos";
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

const clientes: Set<Response> = new Set();

app.get("/parciais", (req: Request, res: Response) => {
  res.header("Content-Type", "text/event-stream");
  res.header("Connection", "keep-alive");
  res.setHeader("Cache-Control", "no-cache");
  res.flushHeaders();

  for (const opcao of enquete.valores) {
    res.write(`data: ${JSON.stringify(enquete)}\n\n`);
  }

  clientes.add(res);

  res.on("close", () => {
    clientes.delete(res);
  });
});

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
