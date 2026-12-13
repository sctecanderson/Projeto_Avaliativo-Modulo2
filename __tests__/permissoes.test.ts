import type { Item, Usuario } from "../src/types";
import { ehDono } from "../src/utils/permissoes";

const ana: Usuario = {
  id: "1",
  nome: "Ana",
  email: "ana@voltapramim.app",
  whatsapp: "47999990001",
};

const itemDaAna = { id: "10", usuarioId: "1" } as Item;

describe("ehDono", () => {
  test("é dono quando o id do usuário é o mesmo do anúncio", () => {
    expect(ehDono(ana, itemDaAna)).toBe(true);
  });

  test("não é dono quando outra pessoa publicou", () => {
    expect(ehDono({ ...ana, id: "2" }, itemDaAna)).toBe(false);
  });

  test("quem não está logado nunca é dono", () => {
    expect(ehDono(null, itemDaAna)).toBe(false);
  });
});
