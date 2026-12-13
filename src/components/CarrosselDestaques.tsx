import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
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
import type { CorDoDestaque, Destaque } from "../utils/destaques";
import BotaoAcao from "./BotaoAcao";

type CarrosselDestaquesProps = {
  destaques: Destaque[];
  aoPublicar: () => void;
};

const INTERVALO_MS = 5000;
const ESPACO_ENTRE_BANNERS = espaco.pequeno + 4;

const ESTILO_DO_BANNER: Record<
  CorDoDestaque,
  {
    fundo: string;
    degrade: readonly [string, string];
    texto: string;
    iconeFundo: string;
    iconeCor: string;
  }
> = {
  verde: {
    fundo: cores.primaria,
    degrade: [cores.primaria, cores.primariaEscura],
    texto: cores.textoSobrePrimaria,
    iconeFundo: cores.destaque,
    iconeCor: cores.textoSobreDestaque,
  },
  amarelo: {
    fundo: cores.destaque,
    degrade: [cores.destaque, "#F0C800"],
    texto: cores.textoSobreDestaque,
    iconeFundo: cores.primaria,
    iconeCor: cores.destaque,
  },
  escuro: {
    fundo: cores.primariaEscura,
    degrade: ["#00502A", "#00210B"],
    texto: cores.textoSobrePrimaria,
    iconeFundo: cores.prata,
    iconeCor: cores.primariaEscura,
  },
};

// Banners que passam sozinhos a cada poucos segundos e também podem ser
// arrastados com o dedo. Ele já fica dentro de um contêiner com margem de
// espaco.medio dos dois lados (a lista do Mural), então não repete a margem.
export default function CarrosselDestaques({
  destaques,
  aoPublicar,
}: CarrosselDestaquesProps) {
  const { width } = useWindowDimensions();
  const larguraDoBanner = width - espaco.medio * 2;
  const passo = larguraDoBanner + ESPACO_ENTRE_BANNERS;

  const rolagem = useRef<ScrollViewInstance>(null);
  const indiceAtual = useRef(0);
  const arrastando = useRef(false);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (destaques.length < 2) {
      return;
    }

    const relogio = setInterval(() => {
      if (arrastando.current) {
        return;
      }

      const proximo = (indiceAtual.current + 1) % destaques.length;
      indiceAtual.current = proximo;
      setIndice(proximo);
      rolagem.current?.scrollTo({ x: proximo * passo, animated: true });
    }, INTERVALO_MS);

    return () => clearInterval(relogio);
  }, [destaques.length, passo]);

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
        {destaques.map((destaque) => {
          const visual = ESTILO_DO_BANNER[destaque.cor];

          return (
            <LinearGradient
              key={destaque.id}
              colors={visual.degrade}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[estilos.banner, { width: larguraDoBanner }]}
            >
              <Ionicons
                name={destaque.icone}
                size={120}
                color={visual.texto}
                style={estilos.marcaDagua}
              />
              <View style={[estilos.icone, { backgroundColor: visual.iconeFundo }]}>
                <Ionicons name={destaque.icone} size={26} color={visual.iconeCor} />
              </View>
              <View style={estilos.conteudo}>
                <Text style={[estilos.titulo, { color: visual.texto }]}>
                  {destaque.titulo}
                </Text>
                <Text style={[estilos.texto, { color: visual.texto }]}>
                  {destaque.texto}
                </Text>
                {destaque.acao === "publicar" && (
                  <View style={estilos.botao}>
                    <BotaoAcao
                      texto="+ Publicar agora"
                      variante="destaque"
                      onPress={aoPublicar}
                    />
                  </View>
                )}
              </View>
            </LinearGradient>
          );
        })}
      </ScrollView>

      <View style={estilos.pontos}>
        {destaques.map((destaque, posicao) => (
          <View
            key={destaque.id}
            style={[estilos.ponto, posicao === indice && estilos.pontoAtivo]}
          />
        ))}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  area: {
    gap: espaco.pequeno,
    paddingTop: espaco.medio,
  },
  faixa: {
    gap: ESPACO_ENTRE_BANNERS,
    paddingBottom: 6,
  },
  banner: {
    flexDirection: "row",
    gap: espaco.medio,
    padding: espaco.medio,
    borderRadius: raio.grande,
    minHeight: 124,
    overflow: "hidden",
    ...sombra.suave,
  },
  marcaDagua: {
    position: "absolute",
    right: -18,
    bottom: -26,
    opacity: 0.1,
  },
  icone: {
    alignItems: "center",
    justifyContent: "center",
    width: 48,
    height: 48,
    borderRadius: raio.pilula,
  },
  conteudo: {
    flex: 1,
    gap: 4,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 17,
    fontWeight: "800",
  },
  texto: {
    fontSize: 14,
    lineHeight: 20,
  },
  botao: {
    alignSelf: "flex-start",
    marginTop: espaco.pequeno,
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
});
