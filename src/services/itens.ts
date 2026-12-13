import type { Item, NovoItem } from "../types";
import { api } from "./api";

export async function listarItens(): Promise<Item[]> {
  const resposta = await api.get<Item[]>("/itens");
  return resposta.data;
}

export async function criarItem(novoItem: NovoItem): Promise<Item> {
  const resposta = await api.post<Item>("/itens", novoItem);
  return resposta.data;
}
