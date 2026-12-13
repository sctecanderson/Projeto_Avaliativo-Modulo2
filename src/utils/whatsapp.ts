import type { Item } from "../types";

const CODIGO_DO_BRASIL = "55";

// Deixa só os números e garante o código do país (55) uma única vez.
export function limparTelefone(telefone: string): string {
  const numeros = telefone.replace(/\D/g, "");

  if (numeros.startsWith(CODIGO_DO_BRASIL) && numeros.length > 11) {
    return numeros;
  }

  return `${CODIGO_DO_BRASIL}${numeros}`;
}

export function montarMensagemWhatsApp(item: Item): string {
  if (item.tipo === "achado") {
    return `Oi, ${item.nomeContato}! Vi no VoltaPraMim que você encontrou "${item.titulo}". Acho que é meu!`;
  }

  return `Oi, ${item.nomeContato}! Vi no VoltaPraMim que você perdeu "${item.titulo}". Acho que eu achei!`;
}

export function montarLinkWhatsApp(item: Item): string {
  const mensagem = encodeURIComponent(montarMensagemWhatsApp(item));
  return `https://wa.me/${limparTelefone(item.whatsapp)}?text=${mensagem}`;
}

export function textoDoBotaoWhatsApp(item: Item): string {
  return item.tipo === "achado" ? "É meu!" : "Eu achei!";
}

export function montarTextoParaCompartilhar(item: Item): string {
  const situacao = item.tipo === "achado" ? "ACHADO" : "PERDIDO";
  return `${situacao} em Brusque: ${item.titulo} (${item.local}). Veja no VoltaPraMim!`;
}
