import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import CartaoItem from "../../components/CartaoItem";
import CarrosselDestaques from "../../components/CarrosselDestaques";
import CabecalhoDaTela from "../../components/CabecalhoDaTela";
import Chip from "../../components/Chip";
import MarcaBruscando from "../../components/MarcaBruscando";
import { useItens } from "../../contexts/ItensContext";
import EsqueletoMural from "../../components/EsqueletoMural";
import ToqueAnimado from "../../components/ToqueAnimado";
import { useAuth } from "../../contexts/AuthContext";
import { useIrParaPublicar } from "../../hooks/useIrParaPublicar";
import { cores, espaco, raio, sombra } from "../../theme/tema";
import type { Item } from "../../types";
import { resumoDoBairro } from "../../utils/destaques";
import { filtrarItens, FiltroTipo, ordenarItens } from "../../utils/filtros";

const FILTROS: { valor: FiltroTipo; texto: string }[] = [
  { valor: "todos", texto: "Todos" },
  { valor: "perdido", texto: "Perdidos" },
  { valor: "achado", texto: "Achados" },
];

export default function Mural() {
  const router = useRouter();
  const irParaPublicar = useIrParaPublicar();
  const { usuario } = useAuth();
  const { itens, carregando, erro, offline, recarregar } = useItens();
  const [filtro, setFiltro] = useState<FiltroTipo>("todos");
  const [busca, setBusca] = useState("");

  const itensVisiveis = useMemo(
    () => ordenarItens(filtrarItens(itens, filtro, busca)),
    [itens, filtro, busca],
  );

  const resumo = useMemo(() => resumoDoBairro(itens), [itens]);

  const abrirDetalhe = useCallback(
    (item: Item) => router.push(`/item/${item.id}`),
    [router],
  );

  const primeiraCarga = carregando && itens.length === 0;

  if (primeiraCarga) {
    return (
      <View style={estilos.tela}>
        <View style={estilos.cabecalhoFixo}>
          <CabecalhoDaTela>
            <MarcaBruscando altura={40} />
          </CabecalhoDaTela>
        </View>
        <EsqueletoMural />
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
      <FlatList
        data={itensVisiveis}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <CartaoItem
            item={item}
            posicao={index}
            aoPressionar={abrirDetalhe}
          />
        )}
        contentContainerStyle={estilos.lista}
        ListHeaderComponent={
          <View style={estilos.topo}>
            <CabecalhoDaTela>
              <MarcaBruscando altura={40} />
            </CabecalhoDaTela>
          {offline && (
            <View style={estilos.avisoOffline}>
              <Ionicons name="cloud-offline-outline" size={18} color={cores.texto} />
              <Text style={estilos.textoDoAviso}>
                Você está offline. Mostrando o mural salvo.
              </Text>
            </View>
          )}
            <Text style={estilos.saudacao}>
              {usuario ? `Olá, ${usuario.nome.split(" ")[0]}` : "Olá, vizinho"}
              <Text style={estilos.saudacaoSuave}> · perdeu ou achou algo em Brusque?</Text>
            </Text>
            {busca === "" && (
              <CarrosselDestaques resumo={resumo} aoPublicar={irParaPublicar} />
            )}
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
            <Image
              source={require("../../../assets/ilustracoes/slide-1.png")}
              style={estilos.ilustracaoVazia}
              resizeMode="contain"
              accessibilityIgnoresInvertColors
            />
            <Text style={estilos.textoSuave}>
              {itens.length === 0
                ? "Nada por aqui ainda. Que tal publicar o primeiro?"
                : "Nada encontrado. Tente outra palavra ou outro filtro."}
            </Text>
          </View>
        }
      />

      <View style={estilos.botaoFlutuante}>
        <ToqueAnimado
          onPress={irParaPublicar}
          vibrar
          accessibilityRole="button"
          accessibilityLabel="Publicar um item"
          style={estilos.fab}
        >
          <Ionicons name="add" size={26} color={cores.textoSobrePrimaria} />
          <Text style={estilos.textoDoFab}>Publicar</Text>
        </ToqueAnimado>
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
  cabecalhoFixo: {
    paddingHorizontal: espaco.medio,
  },
  topo: {
    gap: espaco.medio,
    paddingBottom: espaco.medio,
  },
  campoDeBusca: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.pilula,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  entradaDeBusca: {
    flex: 1,
    paddingVertical: 13,
    color: cores.texto,
  },
  linhaDeChips: {
    flexDirection: "row",
    gap: espaco.pequeno,
  },
  lista: {
    flexGrow: 1,
    padding: espaco.medio,
    paddingTop: 0,
    paddingBottom: 120,
  },
  separador: {
    height: espaco.pequeno + 4,
  },
  ilustracaoVazia: {
    width: 200,
    height: 200,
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
  },
  fab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    minHeight: 54,
    paddingLeft: espaco.medio,
    paddingRight: espaco.medio + 4,
    borderRadius: raio.pilula,
    backgroundColor: cores.primaria,
    ...sombra.forte,
  },
  textoDoFab: {
    color: cores.textoSobrePrimaria,
    fontSize: 16,
    fontWeight: "800",
  },
  saudacao: {
    color: cores.texto,
    fontSize: 13,
    fontWeight: "700",
  },
  saudacaoSuave: {
    color: cores.textoSuave,
    fontWeight: "500",
  },
  avisoOffline: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno,
    padding: espaco.pequeno + 4,
    backgroundColor: cores.aviso,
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
