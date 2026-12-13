import type { Ionicons } from "@expo/vector-icons";

type NomeIcone = keyof typeof Ionicons.glyphMap;

export type SlideDeBoasVindas = {
  id: string;
  icone: NomeIcone;
  titulo: string;
  texto: string;
};

export const SLIDES_DE_BOAS_VINDAS: SlideDeBoasVindas[] = [
  {
    id: "bem-vindo",
    icone: "search",
    titulo: "Perdeu algo em Brusque?",
    texto:
      "O Bruscando reúne os achados e perdidos do seu bairro em um só lugar, no lugar das mensagens perdidas no grupo.",
  },
  {
    id: "mapa",
    icone: "map",
    titulo: "Veja tudo no mapa",
    texto:
      "Cada anúncio tem foto, local e um ponto no mapa. Descubra o que foi achado pertinho de você.",
  },
  {
    id: "whatsapp",
    icone: "logo-whatsapp",
    titulo: "Fale direto com a pessoa",
    texto:
      "Reconheceu o seu objeto? Um toque abre o WhatsApp de quem publicou, com a mensagem já escrita.",
  },
  {
    id: "ajudar",
    icone: "heart",
    titulo: "Ajude o bairro",
    texto:
      "Achou ou perdeu alguma coisa? Publique em um minuto, com foto e localização, e faça o item voltar pra casa.",
  },
];
