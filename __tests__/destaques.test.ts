import type { Item } from "../src/types";
import {
  montarDestaques,
  textoDoMovimento,
  textoDosResolvidos,
} from "../src/utils/destaques";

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

describe("textoDoMovimento", () => {
  test("conta perdidos e achados abertos no singular e no plural", () => {
    expect(textoDoMovimento(1, 1)).toBe("2 itens abertos agora: 1 perdido e 1 achado.");
    expect(textoDoMovimento(0, 1)).toBe("1 item aberto agora: 0 perdidos e 1 achado.");
  });

  test("convida a publicar quando não há nada aberto", () => {
    expect(textoDoMovimento(0, 0)).toContain("Seja a primeira pessoa a publicar");
  });
});

describe("textoDosResolvidos", () => {
  test("fala no zero, no singular e no plural", () => {
    expect(textoDosResolvidos(0)).toContain("Nenhum item voltou");
    expect(textoDosResolvidos(1)).toContain("1 item já voltou");
    expect(textoDosResolvidos(4)).toContain("4 itens já voltaram");
  });
});

describe("montarDestaques", () => {
  test("usa só itens abertos no movimento e conta os resolvidos à parte", () => {
    const itens = [
      criarItem({ id: "1", tipo: "perdido" }),
      criarItem({ id: "2", tipo: "achado" }),
      criarItem({ id: "3", tipo: "achado", status: "resolvido" }),
    ];

    const destaques = montarDestaques(itens);

    expect(destaques.find((d) => d.id === "movimento")?.texto).toContain("1 perdido e 1 achado");
    expect(destaques.find((d) => d.id === "voltou")?.texto).toContain("1 item já voltou");
  });

  test("o último banner convida a publicar", () => {
    const destaques = montarDestaques([]);

    expect(destaques[destaques.length - 1].acao).toBe("publicar");
  });
});
