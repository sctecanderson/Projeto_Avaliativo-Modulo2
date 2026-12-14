import { useMemo } from "react";
import { Linking, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { WebView } from "react-native-webview";
import type { Coordenada } from "../types";
import { Marcador, montarHtmlDoMapa } from "../utils/mapaHtml";

// Endereço que identifica o app para os servidores do OpenStreetMap, como a
// política de uso deles pede.
const ENDERECO_DO_APP = "https://github.com/sctecanderson/Projeto_Avaliativo-Modulo2";

type MapaAbertoProps = {
  centro: Coordenada;
  zoom: number;
  marcadores: Marcador[];
  interativo?: boolean;
  aoAbrir?: (id: string) => void;
  style?: StyleProp<ViewStyle>;
};

export default function MapaAberto({
  centro,
  zoom,
  marcadores,
  interativo = true,
  aoAbrir,
  style,
}: MapaAbertoProps) {
  const html = useMemo(
    () => montarHtmlDoMapa({ centro, zoom, marcadores, interativo }),
    [centro, zoom, marcadores, interativo],
  );

  return (
    // Mapa parado não pode "roubar" a rolagem da tela.
    <View style={[estilos.moldura, style]} pointerEvents={interativo ? "auto" : "none"}>
      <WebView
        source={{ html, baseUrl: ENDERECO_DO_APP }}
        originWhitelist={["*"]}
        applicationNameForUserAgent="Bruscando"
        nestedScrollEnabled
        onMessage={(evento) => aoAbrir?.(evento.nativeEvent.data)}
        // Um link tocado (o crédito do mapa) abre no navegador, não por cima do mapa.
        onShouldStartLoadWithRequest={(pedido) => {
          if (pedido.url.startsWith("https://www.openstreetmap.org")) {
            Linking.openURL(pedido.url);
            return false;
          }

          return true;
        }}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  moldura: {
    overflow: "hidden",
  },
});
