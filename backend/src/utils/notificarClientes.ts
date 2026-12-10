import { Response } from "express";
import { enquete } from "../db/enquete";

export const clientes: Set<Response> = new Set();

export function notificarClientes() {
  for (const cliente of clientes) {
    cliente.write(`data: ${JSON.stringify(enquete)}\n\n`);
  }
}
