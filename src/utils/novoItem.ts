import type { FormularioItem } from "../schemas/item";
import type { Coordenada, NovoItem, Usuario } from "../types";

// Junta o que a pessoa digitou com a foto, o ponto do GPS e os dados de quem
// está logado. Função pura: não mexe em tela nem em API.
export function montarNovoItem(
  formulario: FormularioItem,
  usuario: Usuario,
  foto: string | null,
  coordenada: Coordenada | null,
  agora: Date = new Date(),
): NovoItem {
  return {
    tipo: formulario.tipo,
    titulo: formulario.titulo.trim(),
    descricao: formulario.descricao.trim(),
    categoria: formulario.categoria,
    local: formulario.local.trim(),
    coordenada,
    foto: foto ?? "",
    status: "aberto",
    criadoEm: agora.toISOString(),
    usuarioId: usuario.id,
    nomeContato: usuario.nome,
    whatsapp: usuario.whatsapp,
  };
}
