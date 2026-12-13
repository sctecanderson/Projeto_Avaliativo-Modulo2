import type { Item, TipoItem } from "../types";

export type FiltroTipo = "todos" | TipoItem;

// Tira acentos e maiúsculas para a busca achar "Praça" digitando "praca".
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function filtrarItens(
  itens: Item[],
  filtro: FiltroTipo,
  busca: string,
): Item[] {
  const termo = normalizarTexto(busca);

  return itens
    .filter((item) => filtro === "todos" || item.tipo === filtro)
    .filter((item) => {
      if (termo === "") {
        return true;
      }

      const texto = normalizarTexto(
        `${item.titulo} ${item.descricao} ${item.local}`,
      );
      return texto.includes(termo);
    });
}

// Abertos primeiro (mais novos no topo). Resolvidos vão para o fim da lista.
export function ordenarItens(itens: Item[]): Item[] {
  return [...itens].sort((a, b) => {
    const aResolvido = a.status === "resolvido";
    const bResolvido = b.status === "resolvido";

    if (aResolvido !== bResolvido) {
      return aResolvido ? 1 : -1;
    }

    return new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime();
  });
}

export function itensDoUsuario(itens: Item[], usuarioId: string): Item[] {
  return itens.filter((item) => item.usuarioId === usuarioId);
}
