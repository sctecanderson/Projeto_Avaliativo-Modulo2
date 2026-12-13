import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import BotaoAcao from "../../components/BotaoAcao";
import Selo from "../../components/Selo";
import { useItens } from "../../contexts/ItensContext";
import { cores, espaco, raio } from "../../theme/tema";
import type { Item } from "../../types";
import { ICONE_DA_CATEGORIA } from "../../utils/categorias";
import { formatarData } from "../../utils/datas";
import {
  montarLinkWhatsApp,
  montarTextoParaCompartilhar,
  textoDoBotaoWhatsApp,
} from "../../utils/whatsapp";

const ZOOM_DO_MAPA = 0.005;

async function abrirWhatsApp(item: Item) {
  try {
    await Linking.openURL(montarLinkWhatsApp(item));
  } catch {
    Alert.alert("WhatsApp", "Não foi possível abrir o WhatsApp.");
  }
}

async function compartilhar(item: Item) {
  try {
    await Share.share({ message: montarTextoParaCompartilhar(item) });
  } catch {
    Alert.alert("Compartilhar", "Não foi possível compartilhar o anúncio.");
  }
}

export default function Detalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { itens, carregando } = useItens();
  const item = itens.find((candidato) => candidato.id === id);

  if (!item && carregando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={cores.primaria} />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={estilos.centro}>
        <Ionicons name="alert-circle-outline" size={48} color={cores.textoSuave} />
        <Text style={estilos.avisoSemItem}>Item não encontrado.</Text>
        <Text style={estilos.textoSuave}>
          Ele pode ter sido apagado por quem publicou.
        </Text>
      </View>
    );
  }

  const resolvido = item.status === "resolvido";
  const corDoTipo = item.tipo === "achado" ? cores.achado : cores.perdido;

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      {item.foto ? (
        <Image source={{ uri: item.foto }} style={estilos.foto} />
      ) : (
        <View style={[estilos.foto, estilos.semFoto]}>
          <Ionicons
            name={ICONE_DA_CATEGORIA[item.categoria]}
            size={72}
            color={cores.textoSuave}
          />
        </View>
      )}

      <View style={estilos.linhaDosSelos}>
        <Selo
          texto={item.tipo === "achado" ? "ACHADO" : "PERDIDO"}
          cor={corDoTipo}
        />
        {resolvido && <Selo texto="RESOLVIDO" cor={cores.resolvido} />}
      </View>

      <Text style={estilos.titulo}>{item.titulo}</Text>
      <Text style={estilos.descricao}>{item.descricao}</Text>

      <View style={estilos.informacoes}>
        <Informacao icone="pricetag-outline" texto={item.categoria} />
        <Informacao icone="location-outline" texto={item.local} />
        <Informacao
          icone="calendar-outline"
          texto={`Publicado em ${formatarData(item.criadoEm)}`}
        />
        <Informacao icone="person-outline" texto={`Por ${item.nomeContato}`} />
      </View>

      {item.coordenada && (
        <MapView
          style={estilos.mapa}
          initialRegion={{
            latitude: item.coordenada.latitude,
            longitude: item.coordenada.longitude,
            latitudeDelta: ZOOM_DO_MAPA,
            longitudeDelta: ZOOM_DO_MAPA,
          }}
          scrollEnabled={false}
          zoomEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
        >
          <Marker
            coordinate={item.coordenada}
            title={item.titulo}
            description={item.local}
            pinColor={corDoTipo}
          />
        </MapView>
      )}

      <View style={estilos.acoes}>
        {!resolvido && (
          <BotaoAcao
            texto={textoDoBotaoWhatsApp(item)}
            icone="logo-whatsapp"
            cor={cores.achado}
            onPress={() => abrirWhatsApp(item)}
          />
        )}
        <BotaoAcao
          texto="Compartilhar"
          icone="share-social-outline"
          variante="contorno"
          onPress={() => compartilhar(item)}
        />
      </View>
    </ScrollView>
  );
}

type InformacaoProps = {
  icone: keyof typeof Ionicons.glyphMap;
  texto: string;
};

function Informacao({ icone, texto }: InformacaoProps) {
  return (
    <View style={estilos.linhaDeInformacao}>
      <Ionicons name={icone} size={18} color={cores.primaria} />
      <Text style={estilos.textoDaInformacao}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: espaco.medio,
    paddingBottom: espaco.grande * 2,
    gap: espaco.medio,
  },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.pequeno,
    padding: espaco.grande,
    backgroundColor: cores.fundo,
  },
  foto: {
    width: "100%",
    height: 240,
    borderRadius: raio.medio,
  },
  semFoto: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.borda,
  },
  linhaDosSelos: {
    flexDirection: "row",
    gap: 6,
  },
  titulo: {
    color: cores.texto,
    fontSize: 24,
    fontWeight: "800",
  },
  descricao: {
    color: cores.texto,
    fontSize: 16,
    lineHeight: 23,
  },
  informacoes: {
    gap: espaco.pequeno,
    padding: espaco.medio,
    borderRadius: raio.medio,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  linhaDeInformacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
  },
  textoDaInformacao: {
    flex: 1,
    color: cores.texto,
    fontSize: 15,
  },
  mapa: {
    width: "100%",
    height: 180,
    borderRadius: raio.medio,
  },
  acoes: {
    gap: espaco.pequeno + 4,
  },
  avisoSemItem: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: "700",
  },
  textoSuave: {
    color: cores.textoSuave,
    textAlign: "center",
  },
});
