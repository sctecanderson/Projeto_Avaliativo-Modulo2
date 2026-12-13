import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { cores, espaco, raio, sombra } from "../theme/tema";
import type { Item } from "../types";
import { ICONE_DA_CATEGORIA } from "../utils/categorias";
import { formatarData } from "../utils/datas";
import Selo from "./Selo";
import ToqueAnimado from "./ToqueAnimado";

type CartaoGrandeProps = {
  item: Item;
  aoPressionar: (item: Item) => void;
};

// Cartão de destaque: a foto ocupa tudo e o texto fica sobre um degradê escuro.
// Usado em "Meus anúncios", no Perfil.
export default function CartaoGrande({ item, aoPressionar }: CartaoGrandeProps) {
  const resolvido = item.status === "resolvido";
  const corDoTipo = item.tipo === "achado" ? cores.achado : cores.perdido;

  const conteudo = (
    <>
      <LinearGradient
        colors={["rgba(0,0,0,0)", "rgba(0,20,8,0.88)"]}
        style={estilos.degrade}
      />
      <View style={estilos.selos}>
        <Selo texto={item.tipo === "achado" ? "ACHADO" : "PERDIDO"} cor={corDoTipo} />
        {resolvido && <Selo texto="RESOLVIDO" cor={cores.resolvido} />}
      </View>
      <View style={estilos.textos}>
        <Text style={estilos.titulo} numberOfLines={2}>
          {item.titulo}
        </Text>
        <Text style={estilos.legenda} numberOfLines={1}>
          {item.local} · {formatarData(item.criadoEm)}
        </Text>
      </View>
    </>
  );

  return (
    <ToqueAnimado
      onPress={() => aoPressionar(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.tipo}: ${item.titulo}, em ${item.local}`}
      accessibilityHint="Abre os detalhes do item"
      style={[estilos.cartao, resolvido && estilos.resolvido]}
    >
      {item.foto ? (
        <ImageBackground source={{ uri: item.foto }} style={estilos.fundo}>
          {conteudo}
        </ImageBackground>
      ) : (
        <View style={[estilos.fundo, estilos.semFoto]}>
          <Ionicons
            name={ICONE_DA_CATEGORIA[item.categoria]}
            size={64}
            color="rgba(255,255,255,0.35)"
            style={estilos.iconeGrande}
          />
          {conteudo}
        </View>
      )}
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    height: 170,
    borderRadius: raio.grande,
    backgroundColor: cores.primaria,
    ...sombra.suave,
  },
  fundo: {
    flex: 1,
    justifyContent: "space-between",
    padding: espaco.medio,
    borderRadius: raio.grande,
    overflow: "hidden",
  },
  semFoto: {
    backgroundColor: cores.primariaEscura,
  },
  iconeGrande: {
    position: "absolute",
    right: espaco.medio,
    top: espaco.medio,
  },
  degrade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "70%",
  },
  resolvido: {
    opacity: 0.6,
  },
  selos: {
    flexDirection: "row",
    gap: 6,
  },
  textos: {
    gap: 2,
  },
  titulo: {
    color: cores.textoSobrePrimaria,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  legenda: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
    fontWeight: "600",
  },
});
