import type { Ionicons } from "@expo/vector-icons";
import type { Item } from "../types";

type NomeIcone = keyof typeof Ionicons.glyphMap;

export type CorDoDestaque = "verde" | "amarelo" | "escuro";

export type Destaque = {
  id: string;
  titulo: string;
  texto: string;
  icone: NomeIcone;
  cor: CorDoDestaque;
  acao?: "publicar";
};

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

// Banners do topo do Mural, montados com os dados reais da lista.
export function montarDestaques(itens: Item[]): Destaque[] {
  const abertos = itens.filter((item) => item.status === "aberto");
  const perdidos = abertos.filter((item) => item.tipo === "perdido").length;
  const achados = abertos.filter((item) => item.tipo === "achado").length;
  const resolvidos = itens.length - abertos.length;

  return [
    {
      id: "movimento",
      titulo: "Movimento do bairro",
      texto: textoDoMovimento(perdidos, achados),
      icone: "pulse",
      cor: "verde",
    },
    {
      id: "voltou",
      titulo: "Voltou pra casa",
      texto: textoDosResolvidos(resolvidos),
      icone: "heart",
      cor: "amarelo",
    },
    {
      id: "dica",
      titulo: "Dica de segurança",
      texto:
        "Ao devolver ou buscar um objeto, combine o encontro em um lugar público e movimentado.",
      icone: "shield-checkmark",
      cor: "escuro",
    },
    {
      id: "publicar",
      titulo: "Perdeu ou achou algo?",
      texto: "Publique em um minuto, com foto e localização.",
      icone: "add-circle",
      cor: "verde",
      acao: "publicar",
    },
  ];
}
