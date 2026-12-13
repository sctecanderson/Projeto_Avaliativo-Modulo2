import { itemSchema } from "../src/schemas/item";

const formularioValido = {
  tipo: "achado",
  titulo: "Chave azul",
  descricao: "Molho com três chaves e chaveiro azul.",
  categoria: "Chaves",
  local: "Praça central",
};

function mensagensDeErro(dados: unknown): string[] {
  const resultado = itemSchema.safeParse(dados);
  return resultado.success ? [] : resultado.error.issues.map((erro) => erro.message);
}

describe("itemSchema", () => {
  test("aceita um formulário completo", () => {
    expect(itemSchema.safeParse(formularioValido).success).toBe(true);
  });

  test("recusa título curto demais", () => {
    expect(mensagensDeErro({ ...formularioValido, titulo: "ab" })).toContain(
      "O título precisa ter pelo menos 3 caracteres",
    );
  });

  test("recusa título com mais de 50 caracteres", () => {
    const titulo = "a".repeat(51);

    expect(mensagensDeErro({ ...formularioValido, titulo })).toContain(
      "O título pode ter no máximo 50 caracteres",
    );
  });

  test("recusa descrição curta e descrição longa demais", () => {
    expect(mensagensDeErro({ ...formularioValido, descricao: "curta" })).toHaveLength(1);
    expect(
      mensagensDeErro({ ...formularioValido, descricao: "x".repeat(301) }),
    ).toHaveLength(1);
  });

  test("recusa tipo e categoria que não foram escolhidos", () => {
    const erros = mensagensDeErro({
      ...formularioValido,
      tipo: undefined,
      categoria: undefined,
    });

    expect(erros).toEqual(
      expect.arrayContaining([
        "Diga se você perdeu ou achou o objeto",
        "Escolha uma categoria",
      ]),
    );
  });

  test("recusa local só com espaços", () => {
    expect(mensagensDeErro({ ...formularioValido, local: "   " })).toHaveLength(1);
  });
});
