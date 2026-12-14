import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores, espaco } from "../theme/tema";
import BotaoVoltar from "./BotaoVoltar";

type CabecalhoDaTelaProps = {
  titulo?: string;
  // Mostra o botão de voltar no canto esquerdo (leva ao Mural).
  comVoltar?: boolean;
  // Conteúdo no lugar do título, como a logo do Mural.
  children?: ReactNode;
  flutuante?: boolean;
};

// Cabeçalho que faz parte da tela: sem tarja, sem fundo. Quando a tela rola,
// ele sobe junto com o conteúdo e some.
export default function CabecalhoDaTela({
  titulo,
  comVoltar = false,
  children,
  flutuante = false,
}: CabecalhoDaTelaProps) {
  const margens = useSafeAreaInsets();

  return (
    <View
      style={[
        estilos.linha,
        { paddingTop: margens.top + 4 },
        flutuante && estilos.flutuante,
      ]}
      pointerEvents="box-none"
    >
      {comVoltar && <BotaoVoltar paraOMural />}
      {children ?? (
        <Text style={estilos.titulo} accessibilityRole="header">
          {titulo}
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno + 4,
    paddingBottom: espaco.pequeno,
  },
  flutuante: {
    position: "absolute",
    top: 0,
    left: espaco.medio,
    right: espaco.medio,
  },
  titulo: {
    color: cores.texto,
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
});
