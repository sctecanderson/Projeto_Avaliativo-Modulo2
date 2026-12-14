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

// A foto tirada fica no celular; sobe para o Storage antes de salvar o item.
// Foto que já está na internet (ou nenhuma) fica como está.
async function prepararFoto(item: NovoItem): Promise<string> {
  if (item.foto === "" || ehEnderecoDaWeb(item.foto)) {
    return item.foto;
  }

  return enviarFoto(`${item.usuarioId}/itens/${Date.now()}.jpg`, item.foto);
}

export async function criarItem(novoItem: NovoItem): Promise<Item> {
  const foto = await prepararFoto(novoItem);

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

// Salva a edição do anúncio. Id, dono, data e status não mudam.
export async function atualizarItem(id: string, item: NovoItem): Promise<Item> {
  const foto = await prepararFoto(item);

  const { data, error } = await supabase
    .from("itens")
    .update(itemParaLinha(item, foto))
    .eq("id", id)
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
