import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import BotaoAcao from "../../components/BotaoAcao";
import CartaoItem from "../../components/CartaoItem";
import CarrosselDestaques from "../../components/CarrosselDestaques";
import Chip from "../../components/Chip";
import { useItens } from "../../contexts/ItensContext";
import { useIrParaPublicar } from "../../hooks/useIrParaPublicar";
import { cores, espaco, raio } from "../../theme/tema";
import type { Item } from "../../types";
import { montarDestaques } from "../../utils/destaques";
import { filtrarItens, FiltroTipo, ordenarItens } from "../../utils/filtros";

const FILTROS: { valor: FiltroTipo; texto: string }[] = [
  { valor: "todos", texto: "Todos" },
  { valor: "perdido", texto: "Perdidos" },
  { valor: "achado", texto: "Achados" },
];

export default function Mural() {
  const router = useRouter();
  const irParaPublicar = useIrParaPublicar();
  const { itens, carregando, erro, offline, recarregar } = useItens();
  const [filtro, setFiltro] = useState<FiltroTipo>("todos");
  const [busca, setBusca] = useState("");

  const itensVisiveis = useMemo(
    () => ordenarItens(filtrarItens(itens, filtro, busca)),
    [itens, filtro, busca],
  );

  const destaques = useMemo(() => montarDestaques(itens), [itens]);

  const abrirDetalhe = useCallback(
    (item: Item) => router.push(`/item/${item.id}`),
    [router],
  );

  const primeiraCarga = carregando && itens.length === 0;

  if (primeiraCarga) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={cores.primaria} />
        <Text style={estilos.textoSuave}>Bruscando o mural...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={estilos.centro}>
        <Ionicons name="cloud-offline-outline" size={48} color={cores.textoSuave} />
        <Text style={estilos.mensagemDeErro}>{erro}</Text>
        <Pressable
          onPress={recarregar}
          accessibilityRole="button"
          style={estilos.botaoTentar}
        >
          <Text style={estilos.textoDoBotao}>Tentar de novo</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={estilos.tela}>
      {offline && (
        <View style={estilos.avisoOffline}>
          <Ionicons name="cloud-offline-outline" size={18} color={cores.texto} />
          <Text style={estilos.textoDoAviso}>
            Você está offline. Mostrando o mural salvo.
          </Text>
        </View>
      )}

      <View style={estilos.topo}>
        <View style={estilos.campoDeBusca}>
          <Ionicons name="search-outline" size={18} color={cores.textoSuave} />
          <TextInput
            value={busca}
            onChangeText={setBusca}
            placeholder="Buscar por título, descrição ou local"
            placeholderTextColor={cores.textoSuave}
            accessibilityLabel="Buscar itens"
            style={estilos.entradaDeBusca}
            returnKeyType="search"
          />
          {busca !== "" && (
            <Pressable
              onPress={() => setBusca("")}
              accessibilityRole="button"
              accessibilityLabel="Limpar busca"
              hitSlop={8}
            >
              <Ionicons name="close-circle" size={18} color={cores.textoSuave} />
            </Pressable>
          )}
        </View>

        <View style={estilos.linhaDeChips}>
          {FILTROS.map((opcao) => (
            <Chip
              key={opcao.valor}
              texto={opcao.texto}
              ativo={filtro === opcao.valor}
              onPress={() => setFiltro(opcao.valor)}
            />
          ))}
        </View>
      </View>

      <FlatList
        data={itensVisiveis}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <CartaoItem item={item} posicao={index} aoPressionar={abrirDetalhe} />
        )}
        contentContainerStyle={estilos.lista}
        ListHeaderComponent={
          busca === "" ? (
            <CarrosselDestaques destaques={destaques} aoPublicar={irParaPublicar} />
          ) : undefined
        }
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={recarregar}
            colors={[cores.primaria]}
          />
        }
        ListEmptyComponent={
          <View style={estilos.vazio}>
            <Ionicons name="file-tray-outline" size={48} color={cores.textoSuave} />
            <Text style={estilos.textoSuave}>
              {itens.length === 0
                ? "Nada por aqui ainda. Que tal publicar o primeiro?"
                : "Nada encontrado. Tente outra palavra ou outro filtro."}
            </Text>
          </View>
        }
      />

      <View style={estilos.botaoFlutuante}>
        <BotaoAcao texto="+ Publicar" variante="destaque" onPress={irParaPublicar} />
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.medio,
    padding: espaco.grande,
    backgroundColor: cores.fundo,
  },
  topo: {
    gap: espaco.medio,
    padding: espaco.medio,
    paddingBottom: espaco.pequeno,
  },
  campoDeBusca: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.pilula,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  entradaDeBusca: {
    flex: 1,
    paddingVertical: 10,
    color: cores.texto,
  },
  linhaDeChips: {
    flexDirection: "row",
    gap: espaco.pequeno,
  },
  lista: {
    flexGrow: 1,
    padding: espaco.medio,
    paddingTop: espaco.pequeno,
    paddingBottom: 120,
  },
  separador: {
    height: espaco.pequeno + 4,
  },
  vazio: {
    alignItems: "center",
    gap: espaco.medio,
    paddingTop: espaco.grande * 2,
  },
  botaoFlutuante: {
    position: "absolute",
    right: espaco.medio,
    bottom: espaco.medio,
    elevation: 4,
  },
  avisoOffline: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
    padding: espaco.pequeno + 4,
    backgroundColor: cores.destaque,
  },
  textoDoAviso: {
    flex: 1,
    color: cores.texto,
    fontWeight: "600",
  },
  textoSuave: {
    color: cores.textoSuave,
    textAlign: "center",
  },
  mensagemDeErro: {
    color: cores.texto,
    fontSize: 16,
    textAlign: "center",
  },
  botaoTentar: {
    paddingVertical: 12,
    paddingHorizontal: espaco.grande,
    borderRadius: raio.pilula,
    backgroundColor: cores.primaria,
  },
  textoDoBotao: {
    color: cores.textoSobrePrimaria,
    fontWeight: "700",
  },
});
