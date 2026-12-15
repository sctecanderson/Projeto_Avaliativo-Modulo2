import { Ionicons } from "@expo/vector-icons";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BotaoVoltar from "../../components/BotaoVoltar";
import ListaDoMapa from "../../components/ListaDoMapa";
import MapView, { Marker } from "react-native-maps";
import { useItens } from "../../contexts/ItensContext";
import { cores, espaco, raio, sombra } from "../../theme/tema";
import {
  deveMostrarListaNoLugarDoMapa,
  itensParaOMapa,
  REGIAO_DE_BRUSQUE,
} from "../../utils/mapa";

const mostrarLista = deveMostrarListaNoLugarDoMapa(
  Platform.OS,
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient,
  process.env.EXPO_PUBLIC_MAPA_COM_CHAVE === "sim",
);

export default function Mapa() {
  const router = useRouter();
  const margens = useSafeAreaInsets();
  const { itens } = useItens();
  const itensNoMapa = useMemo(() => itensParaOMapa(itens), [itens]);

  if (mostrarLista) {
    return <ListaDoMapa itens={itensNoMapa} />;
  }

  return (
    <View style={estilos.tela}>
      <MapView style={estilos.mapa} initialRegion={REGIAO_DE_BRUSQUE}>
        {itensNoMapa.map((item) => (
          <Marker
            key={item.id}
            coordinate={item.coordenada}
            title={item.titulo}
            description={item.local}
            pinColor={item.tipo === "achado" ? cores.achado : cores.perdido}
            onCalloutPress={() => router.push(`/item/${item.id}`)}
          />
        ))}
      </MapView>

      <View style={[estilos.topo, { top: margens.top + 4 }]} pointerEvents="box-none">
        <BotaoVoltar paraOMural />
        <View style={estilos.tituloDoMapa}>
          <Text style={estilos.textoDoTitulo}>Mapa</Text>
        </View>
      </View>

      <View style={[estilos.legenda, { top: margens.top + 56 }]}>
        <LegendaDoMapa cor={cores.perdido} texto="Perdido" />
        <LegendaDoMapa cor={cores.achado} texto="Achado" />
      </View>

      {itensNoMapa.length === 0 && (
        <View style={estilos.aviso}>
          <Ionicons name="map-outline" size={18} color={cores.texto} />
          <Text style={estilos.textoDoAviso}>
            Nenhum item com local no mapa ainda.
          </Text>
        </View>
      )}
    </View>
  );
}

type LegendaDoMapaProps = {
  cor: string;
  texto: string;
};

function LegendaDoMapa({ cor, texto }: LegendaDoMapaProps) {
  return (
    <View style={estilos.itemDaLegenda}>
      <View style={[estilos.bolinha, { backgroundColor: cor }]} />
      <Text style={estilos.textoDaLegenda}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  mapa: {
    flex: 1,
  },
  topo: {
    position: "absolute",
    left: espaco.medio,
    right: espaco.medio,
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno + 4,
  },
  tituloDoMapa: {
    paddingVertical: 8,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.pilula,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  textoDoTitulo: {
    color: cores.texto,
    fontSize: 16,
    fontWeight: "800",
  },
  legenda: {
    position: "absolute",
    left: espaco.medio,
    gap: 6,
    padding: espaco.pequeno + 4,
    borderRadius: raio.medio,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  itemDaLegenda: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
  },
  bolinha: {
    width: 12,
    height: 12,
    borderRadius: raio.pilula,
  },
  textoDaLegenda: {
    color: cores.texto,
    fontSize: 13,
    fontWeight: "600",
  },
  aviso: {
    position: "absolute",
    bottom: espaco.medio,
    left: espaco.medio,
    right: espaco.medio,
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
    padding: espaco.pequeno + 4,
    borderRadius: raio.medio,
    backgroundColor: cores.superficie,
  },
  textoDoAviso: {
    flex: 1,
    color: cores.texto,
    fontWeight: "600",
  },
});
