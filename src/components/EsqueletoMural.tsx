import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { cores, espaco, raio, sombra } from "../theme/tema";

// Cartões "fantasma" que pulsam enquanto o mural carrega.
// Passa a impressão de app rápido em vez de uma roda girando no meio da tela.
export default function EsqueletoMural({ quantidade = 4 }: { quantidade?: number }) {
  const reduzir = useReducedMotion();
  const brilho = useSharedValue(0.55);

  useEffect(() => {
    if (reduzir) {
      return;
    }
    brilho.value = withRepeat(
      withTiming(1, { duration: 800, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [brilho, reduzir]);

  const estiloAnimado = useAnimatedStyle(() => ({ opacity: brilho.value }));

  return (
    <View
      style={estilos.lista}
      accessibilityLabel="Carregando o mural"
      accessibilityRole="progressbar"
    >
      {Array.from({ length: quantidade }, (_, indice) => (
        <Animated.View key={indice} style={[estilos.cartao, estiloAnimado]}>
          <View style={estilos.foto} />
          <View style={estilos.textos}>
            <View style={[estilos.linha, { width: 64, height: 16 }]} />
            <View style={[estilos.linha, { width: "90%" }]} />
            <View style={[estilos.linha, { width: "55%", height: 10 }]} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: {
    gap: espaco.medio,
    padding: espaco.medio,
  },
  cartao: {
    flexDirection: "row",
    gap: espaco.medio,
    padding: espaco.medio,
    borderRadius: raio.grande,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  foto: {
    width: 88,
    height: 88,
    borderRadius: raio.medio,
    backgroundColor: cores.borda,
  },
  textos: {
    flex: 1,
    gap: 10,
    justifyContent: "center",
  },
  linha: {
    height: 14,
    borderRadius: raio.pilula,
    backgroundColor: cores.borda,
  },
});
