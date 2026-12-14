import { itemParaLinha, linhaParaItem, LinhaDeItem } from "../src/utils/mapeamento";
import type { NovoItem } from "../src/types";

const linha: LinhaDeItem = {
  id: "abc",
  tipo: "perdido",
  titulo: "Chave azul",
  descricao: "Chaveiro azul com três chaves",
  categoria: "Chaves",
  local: "Centro",
  latitude: -27.1,
  longitude: -48.9,
  foto_url: null,
  status: "aberto",
  criado_em: "2026-12-01T10:00:00Z",
  usuario_id: "u1",
  nome_contato: "Ana",
  whatsapp: "47999990001",
};

describe("linhaParaItem", () => {
  test("converte colunas do banco para o formato do app", () => {
    const item = linhaParaItem(linha);

    expect(item.usuarioId).toBe("u1");
    expect(item.criadoEm).toBe("2026-12-01T10:00:00Z");
    expect(item.coordenada).toEqual({ latitude: -27.1, longitude: -48.9 });
    expect(item.foto).toBe("");
  });

  test("sem latitude ou longitude a coordenada é nula", () => {
    expect(linhaParaItem({ ...linha, latitude: null }).coordenada).toBeNull();
  });
});

describe("itemParaLinha", () => {
  const novo: NovoItem = {
    ...linhaParaItem(linha),
    coordenada: null,
  } as NovoItem;

  test("não envia id, status, data nem dono (o banco preenche)", () => {
    const enviada = itemParaLinha(novo, "https://x/y.jpg");

    expect(enviada).not.toHaveProperty("id");
    expect(enviada).not.toHaveProperty("status");
    expect(enviada).not.toHaveProperty("usuario_id");
    expect(enviada.foto_url).toBe("https://x/y.jpg");
    expect(enviada.latitude).toBeNull();
  });

  test("foto vazia vira nula", () => {
    expect(itemParaLinha(novo, "").foto_url).toBeNull();
  });
});
