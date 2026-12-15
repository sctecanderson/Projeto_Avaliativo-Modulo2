import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { cores, espaco } from "../theme/tema";

type CelebracaoProps = {
  visivel: boolean;
  aoTerminar: () => void;
};

const TEMPO_NA_TELA_MS = 1400;

// Tela cheia rápida que aparece quando um item volta para o dono.
export default function Celebracao({ visivel, aoTerminar }: CelebracaoProps) {
  const opacidade = useRef(new Animated.Value(0)).current;
  const escala = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    if (!visivel) {
      return;
    }

    opacidade.setValue(0);
    escala.setValue(0.6);

    const animacao = Animated.sequence([
      Animated.parallel([
        Animated.timing(opacidade, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(escala, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(TEMPO_NA_TELA_MS),
      Animated.timing(opacidade, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]);

    animacao.start(({ finished }) => {
      if (finished) {
        aoTerminar();
      }
    });

    return () => animacao.stop();
  }, [visivel, opacidade, escala, aoTerminar]);

  if (!visivel) {
    return null;
  }

  return (
    <Animated.View style={[estilos.fundo, { opacity: opacidade }]}>
      <Animated.View style={[estilos.circulo, { transform: [{ scale: escala }] }]}>
        <Ionicons name="checkmark" size={72} color={cores.textoSobreDestaque} />
      </Animated.View>
      <Text style={estilos.titulo}>Voltou pra casa!</Text>
      <Text style={estilos.subtitulo}>Que bom que deu certo.</Text>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.medio,
    backgroundColor: "rgba(0, 72, 24, 0.94)",
  },
  circulo: {
    alignItems: "center",
    justifyContent: "center",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: cores.destaque,
  },
  titulo: {
    color: cores.textoSobrePrimaria,
    fontSize: 28,
    fontWeight: "800",
  },
  subtitulo: {
    color: cores.textoSobrePrimaria,
    fontSize: 16,
  },
});
