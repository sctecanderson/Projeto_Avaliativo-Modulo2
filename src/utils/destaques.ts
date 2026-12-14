import type { Item } from "../types";

function pluralizar(quantidade: number, singular: string, plural: string) {
  return `${quantidade} ${quantidade === 1 ? singular : plural}`;
}

export function textoDoMovimento(perdidos: number, achados: number): string {
  if (perdidos + achados === 0) {
    return "Ainda não há itens abertos. Seja a primeira pessoa a publicar!";
  }

  const abertos = pluralizar(perdidos + achados, "item aberto", "itens abertos");
  const detalhe = `${pluralizar(perdidos, "perdido", "perdidos")} e ${pluralizar(achados, "achado", "achados")}`;

  return `${abertos} agora: ${detalhe}.`;
}

export function textoDosResolvidos(resolvidos: number): string {
  if (resolvidos === 0) {
    return "Nenhum item voltou pra casa ainda. Que tal ser a primeira pessoa a ajudar?";
  }

  if (resolvidos === 1) {
    return "1 item já voltou pra casa graças ao bairro.";
  }

  return `${resolvidos} itens já voltaram pra casa graças ao bairro.`;
}

// Linha de resumo que fica embaixo do carrossel do Mural, com dados reais.
export function resumoDoBairro(itens: Item[]): string {
  const abertos = itens.filter((item) => item.status === "aberto");
  const perdidos = abertos.filter((item) => item.tipo === "perdido").length;
  const achados = abertos.length - perdidos;
  const resolvidos = itens.length - abertos.length;

  return `${textoDoMovimento(perdidos, achados)} ${textoDosResolvidos(resolvidos)}`;
}
