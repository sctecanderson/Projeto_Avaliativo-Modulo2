import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  Animated,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollViewInstance,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BotaoAcao from "../components/BotaoAcao";
import { useBoasVindas } from "../contexts/BoasVindasContext";
import { cores, espaco, raio } from "../theme/tema";
import { SLIDES_DE_BOAS_VINDAS } from "../utils/slidesBoasVindas";

const MOLDURA = 3;
const PROPORCAO_DA_FOTO = 941 / 1672;

export default function BoasVindas() {
  const { concluir } = useBoasVindas();
  const { width } = useWindowDimensions();
  const margens = useSafeAreaInsets();
  // A foto é 16:9. Largura e altura exatas, em pixels, para nada ser cortado.
  const larguraDaFoto = width - espaco.grande * 2 - MOLDURA * 2;
  const alturaDaFoto = Math.round(larguraDaFoto * PROPORCAO_DA_FOTO);

  const rolagem = useRef<ScrollViewInstance>(null);
  const posicaoX = useRef(new Animated.Value(0)).current;
  const [indice, setIndice] = useState(0);
  const ehOUltimo = indice === SLIDES_DE_BOAS_VINDAS.length - 1;

  function aoTerminarDeRolar(evento: NativeSyntheticEvent<NativeScrollEvent>) {
    setIndice(Math.round(evento.nativeEvent.contentOffset.x / width));
  }

  function avancar() {
    if (ehOUltimo) {
      concluir();
      return;
    }

    rolagem.current?.scrollTo({ x: (indice + 1) * width, animated: true });
  }

  return (
    <View style={[estilos.tela, { paddingTop: margens.top, paddingBottom: margens.bottom }]}>
      <StatusBar style="light" />
      <View style={estilos.topo}>
        <View style={estilos.marca}>
          <Ionicons name="location" size={22} color={cores.destaque} />
          <Text style={estilos.nomeDaMarca}>Bruscando</Text>
        </View>
        {!ehOUltimo && (
          <Pressable
            onPress={concluir}
            accessibilityRole="button"
            accessibilityLabel="Pular apresentação"
            hitSlop={12}
          >
            <Text style={estilos.pular}>Pular</Text>
          </Pressable>
        )}
      </View>

      <Animated.ScrollView
        ref={rolagem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: posicaoX } } }],
          { useNativeDriver: true },
        )}
        onMomentumScrollEnd={aoTerminarDeRolar}
      >
        {SLIDES_DE_BOAS_VINDAS.map((slide, posicao) => {
          const faixa = [(posicao - 1) * width, posicao * width, (posicao + 1) * width];
          const escala = posicaoX.interpolate({
            inputRange: faixa,
            outputRange: [0.5, 1, 0.5],
            extrapolate: "clamp",
          });
          const opacidade = posicaoX.interpolate({
            inputRange: faixa,
            outputRange: [0, 1, 0],
            extrapolate: "clamp",
          });
          const deslocamento = posicaoX.interpolate({
            inputRange: faixa,
            outputRange: [width * 0.3, 0, -width * 0.3],
            extrapolate: "clamp",
          });

          return (
            <View key={slide.id} style={[estilos.slide, { width }]}>
              <Animated.View
                style={[
                  estilos.circulo,
                  { opacity: opacidade, transform: [{ scale: escala }] },
                ]}
              >
                <Image
                  source={slide.imagem}
                  style={{ width: larguraDaFoto, height: alturaDaFoto }}
                  resizeMode="contain"
                  accessibilityRole="image"
                  accessibilityLabel={slide.titulo}
                  accessibilityIgnoresInvertColors
                />
              </Animated.View>
              <Animated.View
                style={[
                  estilos.textos,
                  { opacity: opacidade, transform: [{ translateX: deslocamento }] },
                ]}
              >
                <Text style={estilos.texto}>{slide.texto}</Text>
              </Animated.View>
            </View>
          );
        })}
      </Animated.ScrollView>

      <View style={estilos.rodape}>
        <View style={estilos.pontos}>
          {SLIDES_DE_BOAS_VINDAS.map((slide, posicao) => {
            const opacidade = posicaoX.interpolate({
              inputRange: [(posicao - 1) * width, posicao * width, (posicao + 1) * width],
              outputRange: [0.4, 1, 0.4],
              extrapolate: "clamp",
            });
            const alongar = posicaoX.interpolate({
              inputRange: [(posicao - 1) * width, posicao * width, (posicao + 1) * width],
              outputRange: [1, 3, 1],
              extrapolate: "clamp",
            });

            return (
              <Animated.View
                key={slide.id}
                style={[estilos.ponto, { opacity: opacidade, transform: [{ scaleX: alongar }] }]}
              />
            );
          })}
        </View>

        <BotaoAcao
          texto={ehOUltimo ? "Começar" : "Próximo"}
          icone={ehOUltimo ? "checkmark" : "arrow-forward"}
          variante="destaque"
          onPress={avancar}
        />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.primariaEscura,
  },
  topo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: espaco.grande,
    paddingVertical: espaco.medio,
  },
  marca: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  nomeDaMarca: {
    color: cores.textoSobrePrimaria,
    fontSize: 20,
    fontWeight: "800",
  },
  pular: {
    color: cores.textoSobrePrimaria,
    fontSize: 16,
    fontWeight: "600",
  },
  slide: {
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.grande * 1.5,
    paddingHorizontal: espaco.grande,
  },
  // Moldura amarela por fora da foto: a foto aparece inteira, sem cortes.
  circulo: {
    alignItems: "center",
    justifyContent: "center",
    padding: MOLDURA,
    borderRadius: raio.grande + MOLDURA,
    overflow: "hidden",
    backgroundColor: cores.destaque,
  },

  textos: {
    alignItems: "center",
    gap: espaco.medio,
  },
  titulo: {
    color: cores.textoSobrePrimaria,
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
  },
  texto: {
    color: cores.textoSobrePrimaria,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  rodape: {
    gap: espaco.grande,
    padding: espaco.grande,
  },
  pontos: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  ponto: {
    width: 8,
    height: 8,
    borderRadius: raio.pilula,
    backgroundColor: cores.destaque,
  },
});
