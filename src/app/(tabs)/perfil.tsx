import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from "react-native";
import BotaoAcao from "../../components/BotaoAcao";
import CartaoGrande from "../../components/CartaoGrande";
import Avatar from "../../components/Avatar";
import CabecalhoDaTela from "../../components/CabecalhoDaTela";
import LinhaDeMenu from "../../components/LinhaDeMenu";
import { useAuth } from "../../contexts/AuthContext";
import { useBoasVindas } from "../../contexts/BoasVindasContext";
import { useItens } from "../../contexts/ItensContext";
import { useIrParaPublicar } from "../../hooks/useIrParaPublicar";
import { escolherDaGaleria, tirarComACamera } from "../../services/fotos";
import { cores, espaco, raio, sombra } from "../../theme/tema";
import { contarResolvidos, mensagemDeAjuda } from "../../utils/estatisticas";
import { itensDoUsuario, ordenarItens } from "../../utils/filtros";

export default function Perfil() {
  const router = useRouter();
  const { usuario, carregandoSessao, sair, definirDestinoAposLogin, atualizarFoto } =
    useAuth();
  const { itens } = useItens();
  const { rever } = useBoasVindas();
  const irParaPublicar = useIrParaPublicar();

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
        <CabecalhoDaTela titulo="Perfil" comVoltar flutuante />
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

  const abertos = meusAnuncios.length - resolvidos;

  async function aplicarFoto(obter: () => Promise<string | null>) {
    try {
      const foto = await obter();

      if (foto) {
        await atualizarFoto(foto);
      }
    } catch {
      Alert.alert(
        "Foto do perfil",
        "Não foi possível trocar a foto. Confira a permissão e a conexão e tente de novo.",
      );
    }
  }

  function trocarFoto() {
    Alert.alert("Foto do perfil", "De onde vem a nova foto?", [
      { text: "Tirar agora", onPress: () => aplicarFoto(tirarComACamera) },
      { text: "Escolher da galeria", onPress: () => aplicarFoto(escolherDaGaleria) },
      ...(usuario?.foto
        ? [
            {
              text: "Remover foto",
              style: "destructive" as const,
              onPress: () => aplicarFoto(async () => {
                await atualizarFoto(null);
                return null;
              }),
            },
          ]
        : []),
      { text: "Cancelar", style: "cancel" as const },
    ]);
  }

  return (
    <View style={estilos.tela}>
      <FlatList
        contentContainerStyle={estilos.lista}
        data={meusAnuncios}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartaoGrande
            item={item}
            aoPressionar={(escolhido) => router.push(`/item/${escolhido.id}`)}
          />
        )}
        ItemSeparatorComponent={() => <View style={estilos.separador} />}
        ListHeaderComponent={
          <View style={estilos.cabecalho}>
            <CabecalhoDaTela titulo="Perfil" comVoltar />
            <LinearGradient
              colors={[cores.primaria, cores.primariaEscura]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={estilos.cartaoDoUsuario}
            >
              <Avatar
                nome={usuario.nome}
                foto={usuario.foto}
                tamanho={72}
                aoEditar={trocarFoto}
              />
              <View style={estilos.dadosDoUsuario}>
                <Text style={estilos.nome}>{usuario.nome}</Text>
                <Text style={estilos.email}>{usuario.email}</Text>
              </View>
            </LinearGradient>

            <View style={estilos.numeros}>
              <Numero valor={meusAnuncios.length} texto="Publicados" />
              <Numero valor={abertos} texto="Abertos" />
              <Numero valor={resolvidos} texto="Resolvidos" destaque />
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
            Nada publicado ainda. Achou ou perdeu algo? Toque em "Publicar outro" aqui embaixo.
          </Text>
        }
        ListFooterComponent={
          <View style={estilos.rodape}>
            <Text style={estilos.subtitulo}>Atalhos</Text>
            <LinhaDeMenu
              icone="map-outline"
              texto="Ver itens no mapa"
              onPress={() => router.push("/mapa")}
            />
            <LinhaDeMenu
              icone="play-circle-outline"
              texto="Rever apresentação"
              onPress={rever}
            />
            <LinhaDeMenu
              icone="log-out-outline"
              texto="Sair"
              cor={cores.erro}
              onPress={sair}
            />
          </View>
        }
      />

      <View style={estilos.botaoFlutuante}>
        <BotaoAcao
          texto="Publicar outro"
          icone="add-circle-outline"
          onPress={irParaPublicar}
        />
      </View>
    </View>
  );
}

function Numero({
  valor,
  texto,
  destaque = false,
}: {
  valor: number;
  texto: string;
  destaque?: boolean;
}) {
  return (
    <View style={estilos.numero}>
      <Text style={[estilos.valor, destaque && { color: cores.achado }]}>{valor}</Text>
      <Text style={estilos.rotulo}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  lista: {
    padding: espaco.medio,
    paddingBottom: 110,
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
    padding: espaco.medio + 4,
    borderRadius: raio.grande,
    ...sombra.suave,
  },
  dadosDoUsuario: {
    flex: 1,
  },
  nome: {
    color: cores.textoSobrePrimaria,
    fontSize: 20,
    fontWeight: "800",
  },
  numeros: {
    flexDirection: "row",
    gap: espaco.pequeno + 4,
  },
  numero: {
    flex: 1,
    alignItems: "center",
    paddingVertical: espaco.medio - 2,
    borderRadius: raio.medio,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  valor: {
    color: cores.texto,
    fontSize: 24,
    fontWeight: "800",
  },
  rotulo: {
    color: cores.textoSuave,
    fontSize: 12,
    fontWeight: "700",
  },
  botaoFlutuante: {
    position: "absolute",
    left: espaco.medio,
    right: espaco.medio,
    bottom: espaco.medio,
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
    color: "rgba(255,255,255,0.8)",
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
