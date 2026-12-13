import { api } from "../src/services/api";
import { autenticar, ErroDeCredenciais } from "../src/services/auth";

jest.mock("../src/services/api", () => ({ api: { get: jest.fn() } }));

const buscarNaApi = api.get as jest.Mock;

const ana = {
  id: "1",
  nome: "Ana",
  email: "ana@voltapramim.app",
  senha: "123456",
  whatsapp: "47999990001",
};

describe("autenticar", () => {
  beforeEach(() => buscarNaApi.mockReset());

  test("devolve o usuário sem a senha quando e-mail e senha estão certos", async () => {
    buscarNaApi.mockResolvedValue({ data: [ana] });

    const usuario = await autenticar("  ANA@voltapramim.app ", "123456");

    expect(usuario).toEqual({
      id: "1",
      nome: "Ana",
      email: "ana@voltapramim.app",
      whatsapp: "47999990001",
    });
    expect(usuario).not.toHaveProperty("senha");
    expect(buscarNaApi).toHaveBeenCalledWith("/usuarios", {
      params: { email: "ana@voltapramim.app" },
    });
  });

  test("recusa a senha errada", async () => {
    buscarNaApi.mockResolvedValue({ data: [ana] });

    await expect(autenticar(ana.email, "errada")).rejects.toBeInstanceOf(
      ErroDeCredenciais,
    );
  });

  test("recusa e-mail que não existe", async () => {
    buscarNaApi.mockResolvedValue({ data: [] });

    await expect(autenticar("ninguem@x.com", "123456")).rejects.toBeInstanceOf(
      ErroDeCredenciais,
    );
  });
});
