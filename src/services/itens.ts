import type { Item } from "../types";
import { api } from "./api";

export async function listarItens(): Promise<Item[]> {
  const resposta = await api.get<Item[]>("/itens");
  return resposta.data;
}
