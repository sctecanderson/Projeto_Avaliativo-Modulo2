import type { Item, Usuario } from "../types";

// Autorização (aula 20): quem está logado só mexe nos anúncios que publicou.
export function ehDono(usuario: Usuario | null, item: Item): boolean {
  return usuario !== null && usuario.id === item.usuarioId;
}
