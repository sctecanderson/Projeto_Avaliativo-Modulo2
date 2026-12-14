import type { Usuario } from "../types";
import { api } from "./api";

type UsuarioDaApi = Usuario & { senha: string };

export class ErroDeCredenciais extends Error {
  constructor() {
    super("E-mail ou senha incorretos.");
    this.name = "ErroDeCredenciais";
  }
}

// Login "de mentirinha" (aula 20): procura o usuário pelo e-mail no json-server
// e compara a senha. Nunca devolve a senha para o resto do app.
export async function autenticar(
  email: string,
  senha: string,
): Promise<Usuario> {
  const resposta = await api.get<UsuarioDaApi[]>("/usuarios", {
    params: { email: email.trim().toLowerCase() },
  });

  const encontrado = resposta.data[0];

  if (!encontrado || encontrado.senha !== senha) {
    throw new ErroDeCredenciais();
  }

  const { senha: _senha, ...usuario } = encontrado;
  return usuario;
}

// Guarda (ou remove, com null) a foto do perfil no servidor.
export async function salvarFotoDoPerfil(
  usuarioId: string,
  foto: string | null,
): Promise<void> {
  await api.patch(`/usuarios/${usuarioId}`, { foto });
}

// Busca só a foto de quem já está logado (ela não fica na sessão, que é pequena).
export async function buscarFotoDoPerfil(usuarioId: string): Promise<string | undefined> {
  const resposta = await api.get<{ foto?: string | null }>(`/usuarios/${usuarioId}`);
  return resposta.data.foto ?? undefined;
}
