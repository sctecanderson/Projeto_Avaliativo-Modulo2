import type { FormularioItem } from "../src/schemas/item";
import type { Usuario } from "../src/types";
import { montarNovoItem } from "../src/utils/novoItem";

const formulario: FormularioItem = {
  tipo: "perdido",
  titulo: "  Fone branco ",
  descricao: " Estojo branco com fone dentro. ",
  categoria: "Eletrônicos",
  local: " Terminal urbano ",
};

const ana: Usuario = {
  id: "1",
  nome: "Ana",
  email: "ana@voltapramim.app",
  whatsapp: "47999990001",
};

describe("montarNovoItem", () => {
  test("junta formulário, usuário, foto e coordenada", () => {
    const agora = new Date("2026-12-13T15:00:00.000Z");
    const ponto = { latitude: -27.1, longitude: -48.9 };

    const item = montarNovoItem(formulario, ana, "file:///foto.jpg", ponto, agora);

    expect(item).toEqual({
      tipo: "perdido",
      titulo: "Fone branco",
      descricao: "Estojo branco com fone dentro.",
      categoria: "Eletrônicos",
      local: "Terminal urbano",
      coordenada: ponto,
      foto: "file:///foto.jpg",
      status: "aberto",
      criadoEm: "2026-12-13T15:00:00.000Z",
      usuarioId: "1",
      nomeContato: "Ana",
      whatsapp: "47999990001",
    });
  });

  test("sem foto e sem GPS vai foto vazia e coordenada nula", () => {
    const item = montarNovoItem(formulario, ana, null, null);

    expect(item.foto).toBe("");
    expect(item.coordenada).toBeNull();
    expect(item.status).toBe("aberto");
  });
});
