import { useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores, espaco } from "../theme/tema";
import type { ItemNoMapa } from "../utils/mapa";
import BotaoVoltar from "./BotaoVoltar";
import CartaoItem from "./CartaoItem";

type ListaDoMapaProps = {
  itens: ItemNoMapa[];
};

// Substitui o mapa no APK sem chave do Google Maps.
export default function ListaDoMapa({ itens }: ListaDoMapaProps) {
  const router = useRouter();
  const margens = useSafeAreaInsets();

  return (
    <View style={[estilos.tela, { paddingTop: margens.top + 4 }]}>
      <View style={estilos.topo}>
        <BotaoVoltar paraOMural />
        <Text style={estilos.titulo}>Itens com local</Text>
      </View>

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        contentContainerStyle={estilos.lista}
        ListHeaderComponent={
          <Text style={estilos.explicacao}>
            O mapa não está disponível nesta instalação. Toque em um item para
            ver os detalhes.
          </Text>
        }
        ListEmptyComponent={
          <Text style={estilos.explicacao}>Nenhum item com local ainda.</Text>
        }
        renderItem={({ item, index }) => (
          <CartaoItem
            item={item}
            posicao={index}
            aoPressionar={() => router.push(`/item/${item.id}`)}
          />
        )}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  topo: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno + 4,
    paddingHorizontal: espaco.medio,
  },
  titulo: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: "800",
  },
  lista: {
    gap: espaco.pequeno + 4,
    padding: espaco.medio,
  },
  explicacao: {
    color: cores.textoSuave,
  },
});
