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

// O PATCH manda só o campo que muda, sem reenviar o item inteiro.
export async function marcarComoResolvido(id: string): Promise<void> {
  await api.patch(`/itens/${id}`, { status: "resolvido" });
}

export async function apagarItem(id: string): Promise<void> {
  await api.delete(`/itens/${id}`);
}
