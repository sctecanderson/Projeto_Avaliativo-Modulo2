import type { Coordenada, Item } from "../types";

export type ItemNoMapa = Item & { coordenada: Coordenada };

// Centro de Brusque/SC: onde o mapa começa.
export const REGIAO_DE_BRUSQUE = {
  latitude: -27.0977,
  longitude: -48.9171,
};

export const ZOOM_DA_CIDADE = 13;

// Só entra no mapa quem está aberto e tem um ponto marcado.
export function itensParaOMapa(itens: Item[]): ItemNoMapa[] {
  return itens.filter(
    (item): item is ItemNoMapa =>
      item.status === "aberto" && item.coordenada !== null,
  );
}
