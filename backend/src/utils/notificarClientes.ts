import { enquete } from "../db/enquete";
import { clientes } from "./clientes";

export function notificarClientes() {
  for (const cliente of clientes) {
    cliente.write(`data: ${JSON.stringify(enquete)}\n\n`);
  }
}
