import { autenticar, cadastrar, ErroDeCadastro, ErroDeCredenciais } from "../src/services/auth";
import { supabase } from "../src/services/supabase";

jest.mock("../src/services/supabase", () => ({
  supabase: {
    auth: { signInWithPassword: jest.fn(), signUp: jest.fn() },
    from: jest.fn(),
  },
}));

const entrarNoSupabase = supabase.auth.signInWithPassword as jest.Mock;
const criarNoSupabase = supabase.auth.signUp as jest.Mock;

const usuarioDoAuth = {
  id: "u1",
  email: "ana@bruscando.app",
  user_metadata: { nome: "Ana", whatsapp: "47999990001" },
};

function perfilNoBanco(dados: object | null) {
  (supabase.from as jest.Mock).mockReturnValue({
    select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: dados }) }) }),
  });
}

beforeEach(() => {
  entrarNoSupabase.mockReset();
  criarNoSupabase.mockReset();
  perfilNoBanco({ nome: "Ana Souza", whatsapp: "47999990001", foto_url: null });
});

describe("autenticar", () => {
  test("junta o login com o perfil", async () => {
    entrarNoSupabase.mockResolvedValue({ data: { user: usuarioDoAuth }, error: null });

    const usuario = await autenticar(" ANA@bruscando.app ", "123456");

    expect(entrarNoSupabase).toHaveBeenCalledWith({
      email: "ana@bruscando.app",
      password: "123456",
    });
    expect(usuario).toEqual({
      id: "u1",
      nome: "Ana Souza",
      email: "ana@bruscando.app",
      whatsapp: "47999990001",
      foto: undefined,
    });
  });

  test("senha errada vira ErroDeCredenciais", async () => {
    entrarNoSupabase.mockResolvedValue({
      data: { user: null },
      error: { code: "invalid_credentials", status: 400 },
    });

    await expect(autenticar("ana@bruscando.app", "errada")).rejects.toBeInstanceOf(
      ErroDeCredenciais,
    );
  });

  test("usa os dados do cadastro se o perfil não puder ser lido", async () => {
    perfilNoBanco(null);
    entrarNoSupabase.mockResolvedValue({ data: { user: usuarioDoAuth }, error: null });

    expect((await autenticar("ana@bruscando.app", "123456")).nome).toBe("Ana");
  });
});

describe("cadastrar", () => {
  const dados = { nome: "Ana", whatsapp: "47999990001", email: "ana@bruscando.app", senha: "123456" };

  test("e-mail repetido vira ErroDeCadastro", async () => {
    criarNoSupabase.mockResolvedValue({
      data: { user: null, session: null },
      error: { code: "user_already_exists" },
    });

    await expect(cadastrar(dados)).rejects.toThrow("Já existe uma conta com esse e-mail.");
  });

  test("sem sessão avisa para confirmar o e-mail", async () => {
    criarNoSupabase.mockResolvedValue({
      data: { user: usuarioDoAuth, session: null },
      error: null,
    });

    await expect(cadastrar(dados)).rejects.toBeInstanceOf(ErroDeCadastro);
  });
});
