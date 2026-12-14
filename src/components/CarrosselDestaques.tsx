import { useEffect, useRef, useState } from "react";
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  ScrollViewInstance,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { cores, espaco, raio, sombra } from "../theme/tema";
import { SLIDES_DE_BOAS_VINDAS } from "../utils/slidesBoasVindas";
import ToqueAnimado from "./ToqueAnimado";

type CarrosselDestaquesProps = {
  // Linha pequena com os números do bairro, mostrada embaixo das fotos.
  resumo: string;
  aoPublicar: () => void;
};

const INTERVALO_MS = 5000;
const ESPACO_ENTRE_BANNERS = espaco.pequeno + 4;
const PROPORCAO_DA_FOTO = 941 / 1672;
// O último banner ("Ajude o bairro") convida a publicar.
const ID_DO_CONVITE = "ajudar";

// Fotos de Brusque que passam sozinhas a cada poucos segundos e também podem
// ser arrastadas. Ele já fica dentro de um contêiner com margem de
// espaco.medio dos dois lados (a lista do Mural), então não repete a margem.
export default function CarrosselDestaques({
  resumo,
  aoPublicar,
}: CarrosselDestaquesProps) {
  const { width } = useWindowDimensions();
  const larguraDoBanner = width - espaco.medio * 2;
  // A foto é 16:9. Largura e altura exatas, em pixels, para nada ser cortado.
  const alturaDoBanner = Math.round(larguraDoBanner * PROPORCAO_DA_FOTO);
  const passo = larguraDoBanner + ESPACO_ENTRE_BANNERS;
  const total = SLIDES_DE_BOAS_VINDAS.length;

  const rolagem = useRef<ScrollViewInstance>(null);
  const indiceAtual = useRef(0);
  const arrastando = useRef(false);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const relogio = setInterval(() => {
      if (arrastando.current) {
        return;
      }

      const proximo = (indiceAtual.current + 1) % total;
      indiceAtual.current = proximo;
      setIndice(proximo);
      rolagem.current?.scrollTo({ x: proximo * passo, animated: true });
    }, INTERVALO_MS);

    return () => clearInterval(relogio);
  }, [total, passo]);

  function aoTerminarDeRolar(evento: NativeSyntheticEvent<NativeScrollEvent>) {
    arrastando.current = false;
    const novoIndice = Math.round(evento.nativeEvent.contentOffset.x / passo);
    indiceAtual.current = novoIndice;
    setIndice(novoIndice);
  }

  return (
    <View style={estilos.area}>
      <ScrollView
        ref={rolagem}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={passo}
        decelerationRate="fast"
        contentContainerStyle={estilos.faixa}
        onScrollBeginDrag={() => {
          arrastando.current = true;
        }}
        onMomentumScrollEnd={aoTerminarDeRolar}
      >
        {SLIDES_DE_BOAS_VINDAS.map((slide) => {
          const ehConvite = slide.id === ID_DO_CONVITE;

          return (
            <ToqueAnimado
              key={slide.id}
              escala={ehConvite ? 0.98 : 1}
              disabled={!ehConvite}
              onPress={aoPublicar}
              accessibilityRole={ehConvite ? "button" : "image"}
              accessibilityLabel={slide.titulo}
              accessibilityHint={ehConvite ? "Abre a tela para publicar um item" : undefined}
              style={[estilos.banner, { width: larguraDoBanner, height: alturaDoBanner }]}
            >
              <Image
                source={slide.imagem}
                style={[estilos.foto, { width: larguraDoBanner, height: alturaDoBanner }]}
                resizeMode="contain"
                accessibilityIgnoresInvertColors
              />
            </ToqueAnimado>
          );
        })}
      </ScrollView>

      <View style={estilos.pontos}>
        {SLIDES_DE_BOAS_VINDAS.map((slide, posicao) => (
          <View
            key={slide.id}
            style={[estilos.ponto, posicao === indice && estilos.pontoAtivo]}
          />
        ))}
      </View>

      <Text style={estilos.resumo}>{resumo}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  area: {
    gap: espaco.pequeno,
  },
  faixa: {
    gap: ESPACO_ENTRE_BANNERS,
    paddingBottom: 6,
  },
  banner: {
    borderRadius: raio.grande,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  foto: {
    borderRadius: raio.grande,
  },
  pontos: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  ponto: {
    width: 8,
    height: 8,
    borderRadius: raio.pilula,
    backgroundColor: cores.borda,
  },
  pontoAtivo: {
    width: 22,
    backgroundColor: cores.primaria,
  },
  resumo: {
    color: cores.textoSuave,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
});
