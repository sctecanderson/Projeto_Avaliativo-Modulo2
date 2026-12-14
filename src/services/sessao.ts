import * as SecureStore from "expo-secure-store";
import type { Usuario } from "../types";

const CHAVE_DA_SESSAO = "bruscando_sessao";

// O SecureStore guarda poucos KB por chave, então a foto (grande) fica de fora.
export function semFoto(usuario: Usuario): Usuario {
  const { foto: _foto, ...resto } = usuario;
  return resto;
}

export async function guardarSessao(usuario: Usuario) {
  await SecureStore.setItemAsync(CHAVE_DA_SESSAO, JSON.stringify(semFoto(usuario)));
}

export async function lerSessao(): Promise<Usuario | null> {
  const texto = await SecureStore.getItemAsync(CHAVE_DA_SESSAO);

  if (!texto) {
    return null;
  }

  try {
    return JSON.parse(texto) as Usuario;
  } catch {
    return null;
  }
}

export async function apagarSessao() {
  await SecureStore.deleteItemAsync(CHAVE_DA_SESSAO);
}
