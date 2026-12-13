import type { Item } from "../types";

export function contarResolvidos(itens: Item[], usuarioId: string): number {
  return itens.filter(
    (item) => item.usuarioId === usuarioId && item.status === "resolvido",
  ).length;
}

export function mensagemDeAjuda(resolvidos: number): string {
  if (resolvidos === 0) {
    return "Quando um anúncio seu for resolvido, ele conta aqui.";
  }

  if (resolvidos === 1) {
    return "Você já ajudou 1 pessoa a reencontrar o que perdeu.";
  }

  return `Você já ajudou ${resolvidos} pessoas a reencontrar o que perderam.`;
}
