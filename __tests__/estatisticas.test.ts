import type { Item } from "../src/types";
import { contarResolvidos, mensagemDeAjuda } from "../src/utils/estatisticas";

function criarItem(dados: Partial<Item>): Item {
  return {
    id: "1",
    tipo: "achado",
    titulo: "Chave",
    descricao: "Molho de chaves",
    categoria: "Chaves",
    local: "Centro",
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

describe("contarResolvidos", () => {
  test("conta só os resolvidos do usuário", () => {
    const itens = [
      criarItem({ id: "1", status: "resolvido" }),
      criarItem({ id: "2", status: "resolvido", usuarioId: "2" }),
      criarItem({ id: "3", status: "aberto" }),
      criarItem({ id: "4", status: "resolvido" }),
    ];

    expect(contarResolvidos(itens, "1")).toBe(2);
  });

  test("sem itens resolvidos devolve zero", () => {
    expect(contarResolvidos([criarItem({})], "1")).toBe(0);
  });
});

describe("mensagemDeAjuda", () => {
  test("fala no singular, no plural e quando ainda não há ajuda", () => {
    expect(mensagemDeAjuda(1)).toContain("1 pessoa a reencontrar");
    expect(mensagemDeAjuda(3)).toContain("3 pessoas a reencontrar");
    expect(mensagemDeAjuda(0)).toContain("Quando um anúncio seu for resolvido");
  });
});
