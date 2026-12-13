import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useItens } from "../../contexts/ItensContext";
import { cores, espaco, raio } from "../../theme/tema";
import { itensParaOMapa, REGIAO_DE_BRUSQUE } from "../../utils/mapa";

export default function Mapa() {
  const router = useRouter();
  const { itens } = useItens();
  const itensNoMapa = useMemo(() => itensParaOMapa(itens), [itens]);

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

      <View style={estilos.legenda}>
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
  legenda: {
    position: "absolute",
    top: espaco.medio,
    left: espaco.medio,
    gap: 6,
    padding: espaco.pequeno + 4,
    borderRadius: raio.medio,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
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
    backgroundColor: cores.destaque,
  },
  textoDoAviso: {
    flex: 1,
    color: cores.texto,
    fontWeight: "600",
  },
});
