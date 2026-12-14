import type { Session } from "@supabase/supabase-js";
import type { Usuario } from "../types";
import { enviarFoto } from "./armazenamento";
import { supabase } from "./supabase";

export class ErroDeCredenciais extends Error {
  constructor(mensagem = "E-mail ou senha incorretos.") {
    super(mensagem);
    this.name = "ErroDeCredenciais";
  }
}

export class ErroDeCadastro extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ErroDeCadastro";
  }
}

export type DadosDoCadastro = {
  nome: string;
  whatsapp: string;
  email: string;
  senha: string;
};

type UsuarioDaSessao = NonNullable<Session["user"]>;

// Monta o Usuario do app juntando o login (Auth) com o perfil (tabela perfis).
// Se o perfil não puder ser lido (ex.: sem internet), usa os dados do cadastro
// que o próprio login guarda.
async function montarUsuario(usuario: UsuarioDaSessao): Promise<Usuario> {
  const meta = (usuario.user_metadata ?? {}) as { nome?: string; whatsapp?: string };

  const { data } = await supabase
    .from("perfis")
    .select("nome, whatsapp, foto_url")
    .eq("id", usuario.id)
    .maybeSingle();

  return {
    id: usuario.id,
    nome: data?.nome ?? meta.nome ?? "Vizinho",
    email: usuario.email ?? "",
    whatsapp: data?.whatsapp ?? meta.whatsapp ?? "",
    foto: data?.foto_url ?? undefined,
  };
}

export async function autenticar(email: string, senha: string): Promise<Usuario> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password: senha,
  });

  if (error) {
    if (error.code === "email_not_confirmed") {
      throw new ErroDeCredenciais("Confirme o link enviado ao seu e-mail antes de entrar.");
    }

    if (error.code === "invalid_credentials" || error.status === 400) {
      throw new ErroDeCredenciais();
    }

    throw error;
  }

  return montarUsuario(data.user);
}

export async function cadastrar(dados: DadosDoCadastro): Promise<Usuario> {
  const { data, error } = await supabase.auth.signUp({
    email: dados.email.trim().toLowerCase(),
    password: dados.senha,
    options: { data: { nome: dados.nome.trim(), whatsapp: dados.whatsapp } },
  });

  if (error) {
    throw new ErroDeCadastro(
      error.code === "user_already_exists"
        ? "Já existe uma conta com esse e-mail."
        : error.code === "weak_password"
          ? "Escolha uma senha mais forte."
          : "Não foi possível criar a conta. Tente de novo.",
    );
  }

  // Sem sessão = o projeto exige confirmar o e-mail antes de entrar.
  if (!data.session || !data.user) {
    throw new ErroDeCadastro(
      "Conta criada! Abra o link que enviamos ao seu e-mail e depois entre.",
    );
  }

  return montarUsuario(data.user);
}

export async function sairDaConta(): Promise<void> {
  await supabase.auth.signOut();
}

// Quem já estava logado continua logado: o Supabase guarda a sessão no aparelho.
export async function lerUsuarioLogado(): Promise<Usuario | null> {
  const { data } = await supabase.auth.getSession();

  if (!data.session) {
    return null;
  }

  return montarUsuario(data.session.user);
}

// Troca a foto do perfil (arquivo local) ou remove com null. Devolve o endereço novo.
export async function salvarFotoDoPerfil(
  usuarioId: string,
  uriLocal: string | null,
): Promise<string | undefined> {
  const endereco = uriLocal
    ? await enviarFoto(`${usuarioId}/avatar.jpg`, uriLocal)
    : null;

  const { error } = await supabase
    .from("perfis")
    .update({ foto_url: endereco })
    .eq("id", usuarioId);

  if (error) {
    throw error;
  }

  return endereco ?? undefined;
}
