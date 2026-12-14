import { apagarItem, criarItem, marcarComoResolvido } from "../src/services/itens";
import { supabase } from "../src/services/supabase";
import type { NovoItem } from "../src/types";

jest.mock("../src/services/supabase", () => ({
  supabase: { from: jest.fn(), storage: { from: jest.fn() } },
}));

const de = supabase.from as jest.Mock;

describe("serviço de itens", () => {
  beforeEach(() => de.mockReset());

  test("marcarComoResolvido atualiza só o status do item certo", async () => {
    const eq = jest.fn().mockResolvedValue({ error: null });
    const update = jest.fn().mockReturnValue({ eq });
    de.mockReturnValue({ update });

    await marcarComoResolvido("7");

    expect(de).toHaveBeenCalledWith("itens");
    expect(update).toHaveBeenCalledWith({ status: "resolvido" });
    expect(eq).toHaveBeenCalledWith("id", "7");
  });

  test("apagarItem apaga o item certo", async () => {
    const eq = jest.fn().mockResolvedValue({ error: null });
    const apagar = jest.fn().mockReturnValue({ eq });
    de.mockReturnValue({ delete: apagar });

    await apagarItem("7");

    expect(eq).toHaveBeenCalledWith("id", "7");
  });

  test("repassa o erro quando o banco recusa", async () => {
    const eq = jest.fn().mockResolvedValue({ error: new Error("sem permissão") });
    de.mockReturnValue({ delete: () => ({ eq }) });

    await expect(apagarItem("7")).rejects.toThrow("sem permissão");
  });

  test("criarItem salva sem foto e devolve o item no formato do app", async () => {
    const linha = {
      id: "n1",
      tipo: "achado",
      titulo: "Carteira",
      descricao: "Carteira preta achada na praça",
      categoria: "Documentos",
      local: "Praça",
      latitude: null,
      longitude: null,
      foto_url: null,
      status: "aberto",
      criado_em: "2026-12-01T10:00:00Z",
      usuario_id: "u1",
      nome_contato: "Ana",
      whatsapp: "47999990001",
    };
    const inserir = jest.fn().mockReturnValue({
      select: () => ({ single: async () => ({ data: linha, error: null }) }),
    });
    de.mockReturnValue({ insert: inserir });

    const criado = await criarItem({
      tipo: "achado",
      titulo: "Carteira",
      descricao: "Carteira preta achada na praça",
      categoria: "Documentos",
      local: "Praça",
      coordenada: null,
      foto: "",
      status: "aberto",
      criadoEm: "2026-12-01T10:00:00Z",
      usuarioId: "u1",
      nomeContato: "Ana",
      whatsapp: "47999990001",
    } as NovoItem);

    expect(inserir.mock.calls[0][0]).not.toHaveProperty("usuario_id");
    expect(criado.id).toBe("n1");
    expect(criado.usuarioId).toBe("u1");
  });
});
