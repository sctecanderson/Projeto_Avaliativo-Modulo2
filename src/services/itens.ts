import type { Item, NovoItem } from "../types";
import { itemParaLinha, linhaParaItem, LinhaDeItem } from "../utils/mapeamento";
import { enviarFoto, ehEnderecoDaWeb } from "./armazenamento";
import { supabase } from "./supabase";

export async function listarItens(): Promise<Item[]> {
  const { data, error } = await supabase
    .from("itens")
    .select("*")
    .order("criado_em", { ascending: false });

  if (error) {
    throw error;
  }

  return ((data ?? []) as LinhaDeItem[]).map(linhaParaItem);
}

export async function criarItem(novoItem: NovoItem): Promise<Item> {
  let foto = novoItem.foto;

  // A foto tirada fica no celular; sobe para o Storage antes de salvar o item.
  if (foto !== "" && !ehEnderecoDaWeb(foto)) {
    foto = await enviarFoto(`${novoItem.usuarioId}/itens/${Date.now()}.jpg`, foto);
  }

  const { data, error } = await supabase
    .from("itens")
    .insert(itemParaLinha(novoItem, foto))
    .select()
    .single();

  if (error) {
    throw error;
  }

  return linhaParaItem(data as LinhaDeItem);
}

// Atualiza só o campo que muda. Quem não é o dono é barrado pelo banco (RLS).
export async function marcarComoResolvido(id: string): Promise<void> {
  const { error } = await supabase.from("itens").update({ status: "resolvido" }).eq("id", id);

  if (error) {
    throw error;
  }
}

export async function apagarItem(id: string): Promise<void> {
  const { error } = await supabase.from("itens").delete().eq("id", id);

  if (error) {
    throw error;
  }
}
