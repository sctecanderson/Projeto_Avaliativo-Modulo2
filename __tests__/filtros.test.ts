import type { Item } from "../src/types";
import { filtrarItens, itensDoUsuario, ordenarItens } from "../src/utils/filtros";

function criarItem(dados: Partial<Item>): Item {
  return {
    id: "1",
    tipo: "achado",
    titulo: "Chave com chaveiro",
    descricao: "Molho de chaves",
    categoria: "Chaves",
    local: "Praça Barão de Schneeburg",
    coordenada: null,
    foto: "",
    status: "aberto",
    criadoEm: "2026-12-01T10:00:00.000Z",
    usuarioId: "1",
    nomeContato: "Ana",
    whatsapp: "47999990001",
    ...dados,
  };
}

describe("filtrarItens", () => {
  const itens = [
    criarItem({ id: "1", tipo: "achado", titulo: "Chave azul" }),
    criarItem({ id: "2", tipo: "perdido", titulo: "Cachorro caramelo", local: "Parque" }),
  ];

  test("filtra só os perdidos", () => {
    const resultado = filtrarItens(itens, "perdido", "");
    expect(resultado.map((item) => item.id)).toEqual(["2"]);
  });

  test("busca ignorando acentos e maiúsculas", () => {
    const resultado = filtrarItens(itens, "todos", "PRACA");
    expect(resultado.map((item) => item.id)).toEqual(["1"]);
  });

  test("busca sem resultado devolve lista vazia", () => {
    expect(filtrarItens(itens, "todos", "bicicleta")).toEqual([]);
  });

  test("busca vazia devolve todos do filtro", () => {
    expect(filtrarItens(itens, "todos", "   ")).toHaveLength(2);
  });
});

describe("ordenarItens", () => {
  test("resolvidos vão para o fim e abertos ficam do mais novo ao mais antigo", () => {
    const itens = [
      criarItem({ id: "velho", criadoEm: "2026-11-01T10:00:00.000Z" }),
      criarItem({ id: "resolvido", status: "resolvido", criadoEm: "2026-12-10T10:00:00.000Z" }),
      criarItem({ id: "novo", criadoEm: "2026-12-05T10:00:00.000Z" }),
    ];

    expect(ordenarItens(itens).map((item) => item.id)).toEqual([
      "novo",
      "velho",
      "resolvido",
    ]);
  });
});

describe("itensDoUsuario", () => {
  test("devolve só os itens publicados pelo usuário", () => {
    const itens = [
      criarItem({ id: "1", usuarioId: "1" }),
      criarItem({ id: "2", usuarioId: "2" }),
      criarItem({ id: "3", usuarioId: "1" }),
    ];

    expect(itensDoUsuario(itens, "1").map((item) => item.id)).toEqual(["1", "3"]);
    expect(itensDoUsuario(itens, "9")).toEqual([]);
  });
});
