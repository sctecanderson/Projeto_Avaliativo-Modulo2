import type { ImageSourcePropType } from "react-native";
import type { Item } from "../types";

export type CorDoDestaque = "verde" | "amarelo" | "escuro";

export type Destaque = {
  id: string;
  titulo: string;
  texto: string;
  // Ilustração com pessoas (assets/ilustracoes).
  imagem: ImageSourcePropType;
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
      imagem: require("../../assets/ilustracoes/banner-movimento.png"),
      cor: "verde",
    },
    {
      id: "voltou",
      titulo: "Voltou pra casa",
      texto: textoDosResolvidos(resolvidos),
      imagem: require("../../assets/ilustracoes/banner-voltou.png"),
      cor: "amarelo",
    },
    {
      id: "dica",
      titulo: "Dica de segurança",
      texto:
        "Ao devolver ou buscar um objeto, combine o encontro em um lugar público e movimentado.",
      imagem: require("../../assets/ilustracoes/banner-dica.png"),
      cor: "escuro",
    },
    {
      id: "publicar",
      titulo: "Perdeu ou achou algo?",
      texto: "Publique em um minuto, com foto e localização.",
      imagem: require("../../assets/ilustracoes/banner-publicar.png"),
      cor: "verde",
      acao: "publicar",
    },
  ];
}
