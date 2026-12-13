import type { ImageSourcePropType } from "react-native";

export type SlideDeBoasVindas = {
  id: string;
  // Ilustração com pessoas (assets/ilustracoes).
  imagem: ImageSourcePropType;
  titulo: string;
  texto: string;
};

export const SLIDES_DE_BOAS_VINDAS: SlideDeBoasVindas[] = [
  {
    id: "bem-vindo",
    imagem: require("../../assets/ilustracoes/slide-1.png"),
    titulo: "Perdeu algo em Brusque?",
    texto:
      "O Bruscando reúne os achados e perdidos do seu bairro em um só lugar, no lugar das mensagens perdidas no grupo.",
  },
  {
    id: "mapa",
    imagem: require("../../assets/ilustracoes/slide-2.png"),
    titulo: "Veja tudo no mapa",
    texto:
      "Cada anúncio tem foto, local e um ponto no mapa. Descubra o que foi achado pertinho de você.",
  },
  {
    id: "whatsapp",
    imagem: require("../../assets/ilustracoes/slide-3.png"),
    titulo: "Fale direto com a pessoa",
    texto:
      "Reconheceu o seu objeto? Um toque abre o WhatsApp de quem publicou, com a mensagem já escrita.",
  },
  {
    id: "ajudar",
    imagem: require("../../assets/ilustracoes/slide-4.png"),
    titulo: "Ajude o bairro",
    texto:
      "Achou ou perdeu alguma coisa? Publique em um minuto, com foto e localização, e faça o item voltar pra casa.",
  },
];
