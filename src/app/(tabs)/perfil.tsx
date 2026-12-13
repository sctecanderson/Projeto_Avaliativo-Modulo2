import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import BotaoAcao from "../../components/BotaoAcao";
import CartaoItem from "../../components/CartaoItem";
import { useAuth } from "../../contexts/AuthContext";
import { useBoasVindas } from "../../contexts/BoasVindasContext";
import { useItens } from "../../contexts/ItensContext";
import { cores, espaco, raio } from "../../theme/tema";
import { contarResolvidos, mensagemDeAjuda } from "../../utils/estatisticas";
import { itensDoUsuario, ordenarItens } from "../../utils/filtros";

export default function Perfil() {
  const router = useRouter();
  const { usuario, carregandoSessao, sair, definirDestinoAposLogin } = useAuth();
  const { itens } = useItens();
  const { rever } = useBoasVindas();

  const meusAnuncios = useMemo(
    () => (usuario ? ordenarItens(itensDoUsuario(itens, usuario.id)) : []),
    [itens, usuario],
  );

  const resolvidos = usuario ? contarResolvidos(itens, usuario.id) : 0;

  if (carregandoSessao) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={cores.primaria} />
      </View>
    );
  }

  if (!usuario) {
    return (
      <View style={estilos.centro}>
        <Ionicons name="person-circle-outline" size={80} color={cores.primaria} />
        <Text style={estilos.titulo}>Entre no Bruscando</Text>
        <Text style={estilos.textoSuave}>
          Perdeu? Bruscando, volta pra você. Entre para publicar itens e acompanhar os seus anúncios.
        </Text>
        <BotaoAcao
          texto="Entrar"
          icone="log-in-outline"
          onPress={() => {
            definirDestinoAposLogin(null);
            router.push("/login");
          }}
        />
        <BotaoAcao
          texto="Rever apresentação"
          icone="play-circle-outline"
          variante="contorno"
          onPress={rever}
        />
      </View>
    );
  }

  return (
    <FlatList
      style={estilos.tela}
      contentContainerStyle={estilos.lista}
      data={meusAnuncios}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <CartaoItem
          item={item}
          posicao={index}
          aoPressionar={(escolhido) => router.push(`/item/${escolhido.id}`)}
        />
      )}
      ItemSeparatorComponent={() => <View style={estilos.separador} />}
      ListHeaderComponent={
        <View style={estilos.cabecalho}>
          <View style={estilos.cartaoDoUsuario}>
            <Ionicons name="person-circle" size={56} color={cores.primaria} />
            <View style={estilos.dadosDoUsuario}>
              <Text style={estilos.nome}>{usuario.nome}</Text>
              <Text style={estilos.email}>{usuario.email}</Text>
            </View>
          </View>
          <View style={estilos.cartaoDeAjuda}>
            <Ionicons name="heart" size={24} color={cores.perdido} />
            <Text style={estilos.textoDeAjuda}>{mensagemDeAjuda(resolvidos)}</Text>
          </View>
          <Text style={estilos.subtitulo}>Meus anúncios</Text>
        </View>
      }
      ListEmptyComponent={
        <Text style={[estilos.textoSuave, estilos.semAnuncios]}>
          Nada publicado ainda. Achou ou perdeu algo? Toque em "+ Publicar" no Mural.
        </Text>
      }
      ListFooterComponent={
        <View style={estilos.rodape}>
          <BotaoAcao
            texto="Rever apresentação"
            icone="play-circle-outline"
            variante="contorno"
            onPress={rever}
          />
          <BotaoAcao
            texto="Sair"
            icone="log-out-outline"
            variante="contorno"
            cor={cores.erro}
            onPress={sair}
          />
        </View>
      }
    />
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    padding: espaco.medio,
  },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.medio,
    padding: espaco.grande,
    backgroundColor: cores.fundo,
  },
  cabecalho: {
    gap: espaco.medio,
    marginBottom: espaco.medio,
  },
  cartaoDoUsuario: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.medio,
    padding: espaco.medio,
    borderRadius: raio.medio,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  dadosDoUsuario: {
    flex: 1,
  },
  nome: {
    color: cores.texto,
    fontSize: 20,
    fontWeight: "800",
  },
  titulo: {
    color: cores.texto,
    fontSize: 22,
    fontWeight: "800",
  },
  subtitulo: {
    color: cores.texto,
    fontSize: 18,
    fontWeight: "700",
  },
  textoSuave: {
    color: cores.textoSuave,
    textAlign: "center",
  },
  email: {
    color: cores.textoSuave,
  },
  cartaoDeAjuda: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno + 4,
    padding: espaco.medio,
    borderRadius: raio.medio,
    backgroundColor: cores.destaque,
  },
  textoDeAjuda: {
    flex: 1,
    color: cores.textoSobreDestaque,
    fontWeight: "700",
  },
  semAnuncios: {
    paddingVertical: espaco.grande,
  },
  separador: {
    height: espaco.pequeno + 4,
  },
  rodape: {
    gap: espaco.pequeno + 4,
    marginTop: espaco.grande,
  },
});
