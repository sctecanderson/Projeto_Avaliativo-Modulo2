import type { Item } from "../src/types";
import {
  deveMostrarListaNoLugarDoMapa,
  itensParaOMapa,
} from "../src/utils/mapa";

function criarItem(dados: Partial<Item>): Item {
  return {
    id: "1",
    tipo: "achado",
    titulo: "Chave",
    descricao: "Molho de chaves",
    categoria: "Chaves",
    local: "Centro",
    coordenada: { latitude: -27.1, longitude: -48.9 },
    foto: "",
    status: "aberto",
    criadoEm: "2026-12-01T10:00:00.000Z",
    usuarioId: "1",
    nomeContato: "Ana",
    whatsapp: "47999990001",
    ...dados,
  };
}

describe("itensParaOMapa", () => {
  test("mantém só itens abertos que têm coordenada", () => {
    const itens = [
      criarItem({ id: "com-ponto" }),
      criarItem({ id: "sem-ponto", coordenada: null }),
      criarItem({ id: "resolvido", status: "resolvido" }),
    ];

    expect(itensParaOMapa(itens).map((item) => item.id)).toEqual(["com-ponto"]);
  });

  test("lista vazia continua vazia", () => {
    expect(itensParaOMapa([])).toEqual([]);
  });
});

describe("deveMostrarListaNoLugarDoMapa", () => {
  test("no APK sem chave mostra a lista", () => {
    expect(deveMostrarListaNoLugarDoMapa("android", false, false)).toBe(true);
  });

  test("no Expo Go, com chave ou no iOS mostra o mapa", () => {
    expect(deveMostrarListaNoLugarDoMapa("android", true, false)).toBe(false);
    expect(deveMostrarListaNoLugarDoMapa("android", false, true)).toBe(false);
    expect(deveMostrarListaNoLugarDoMapa("ios", false, false)).toBe(false);
  });
});
