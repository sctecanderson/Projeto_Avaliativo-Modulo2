import type { Categoria, Item, NovoItem, StatusItem, TipoItem } from "../types";

// Como o item chega do banco (colunas em snake_case).
export type LinhaDeItem = {
  id: string;
  tipo: TipoItem;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  local: string;
  latitude: number | null;
  longitude: number | null;
  foto_url: string | null;
  status: StatusItem;
  criado_em: string;
  usuario_id: string;
  nome_contato: string;
  whatsapp: string;
};

// Como o item vai para o banco: id, status, data e dono são preenchidos
// pelo próprio banco (valores padrão), por segurança.
export type LinhaNova = Omit<LinhaDeItem, "id" | "status" | "criado_em" | "usuario_id">;

export function linhaParaItem(linha: LinhaDeItem): Item {
  const temPonto = linha.latitude !== null && linha.longitude !== null;

  return {
    id: linha.id,
    tipo: linha.tipo,
    titulo: linha.titulo,
    descricao: linha.descricao,
    categoria: linha.categoria,
    local: linha.local,
    coordenada: temPonto
      ? { latitude: linha.latitude as number, longitude: linha.longitude as number }
      : null,
    foto: linha.foto_url ?? "",
    status: linha.status,
    criadoEm: linha.criado_em,
    usuarioId: linha.usuario_id,
    nomeContato: linha.nome_contato,
    whatsapp: linha.whatsapp,
  };
}

export function itemParaLinha(item: NovoItem, fotoUrl: string): LinhaNova {
  return {
    tipo: item.tipo,
    titulo: item.titulo,
    descricao: item.descricao,
    categoria: item.categoria,
    local: item.local,
    latitude: item.coordenada?.latitude ?? null,
    longitude: item.coordenada?.longitude ?? null,
    foto_url: fotoUrl === "" ? null : fotoUrl,
    nome_contato: item.nomeContato,
    whatsapp: item.whatsapp,
  };
}
