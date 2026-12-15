import type { Coordenada, Item } from "../types";

export type ItemNoMapa = Item & { coordenada: Coordenada };

// Centro de Brusque/SC: onde o mapa começa.
export const REGIAO_DE_BRUSQUE = {
  latitude: -27.0977,
  longitude: -48.9171,
  latitudeDelta: 0.045,
  longitudeDelta: 0.045,
};

// Só entra no mapa quem está aberto e tem um ponto marcado.
export function itensParaOMapa(itens: Item[]): ItemNoMapa[] {
  return itens.filter(
    (item): item is ItemNoMapa =>
      item.status === "aberto" && item.coordenada !== null,
  );
}

// Um APK Android sem chave do Google Maps fecha ao abrir o mapa.
// O Expo Go já traz a própria chave.
export function deveMostrarListaNoLugarDoMapa(
  plataforma: string,
  noExpoGo: boolean,
  temChave: boolean,
): boolean {
  return plataforma === "android" && !noExpoGo && !temChave;
}
