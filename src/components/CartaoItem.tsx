import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, LinearTransition } from "react-native-reanimated";
import { cores, espaco, raio, sombra } from "../theme/tema";
import Selo from "./Selo";
import ToqueAnimado from "./ToqueAnimado";
import type { Item } from "../types";
import { ICONE_DA_CATEGORIA } from "../utils/categorias";
import { textoDoBotaoWhatsApp } from "../utils/whatsapp";

type CartaoItemProps = {
  item: Item;
  posicao: number;
  aoPressionar: (item: Item) => void;
  // Quando informado, mostra o botão de contato direto no cartão
  // (só para anúncios abertos).
  aoContatar?: (item: Item) => void;
};

const ATRASO_POR_CARTAO_MS = 70;
const ATRASO_MAXIMO_MS = 420;

export default function CartaoItem({
  item,
  posicao,
  aoPressionar,
  aoContatar,
}: CartaoItemProps) {
  const resolvido = item.status === "resolvido";
  const corDoTipo = item.tipo === "achado" ? cores.achado : cores.perdido;

  return (
    <Animated.View
      entering={FadeInDown.delay(
        Math.min(posicao * ATRASO_POR_CARTAO_MS, ATRASO_MAXIMO_MS),
      ).springify()}
      layout={LinearTransition}
    >
      <ToqueAnimado
        onPress={() => aoPressionar(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.tipo}: ${item.titulo}, em ${item.local}`}
        accessibilityHint="Abre os detalhes do item"
        style={[estilos.cartao, resolvido && estilos.cartaoResolvido]}
      >
        <View>
          {item.foto ? (
            <Image source={{ uri: item.foto }} style={estilos.foto} />
          ) : (
            <View style={[estilos.foto, estilos.semFoto]}>
              <Ionicons
                name={ICONE_DA_CATEGORIA[item.categoria]}
                size={34}
                color={corDoTipo}
              />
            </View>
          )}
          <View style={[estilos.pontoDoTipo, { backgroundColor: corDoTipo }]} />
        </View>

        <View style={estilos.conteudo}>
          <View style={estilos.linhaDosSelos}>
            <Selo
              texto={item.tipo === "achado" ? "ACHADO" : "PERDIDO"}
              cor={corDoTipo}
            />
            {resolvido && <Selo texto="RESOLVIDO" cor={cores.resolvido} />}
          </View>

          <Text style={estilos.titulo} numberOfLines={2}>
            {item.titulo}
          </Text>
          <View style={estilos.linhaDoLocal}>
            <Ionicons name="location" size={13} color={cores.primaria} />
            <Text style={estilos.local} numberOfLines={1}>
              {item.local}
            </Text>
          </View>

          {aoContatar && !resolvido && (
            <ToqueAnimado
              onPress={() => aoContatar(item)}
              vibrar
              accessibilityRole="button"
              accessibilityLabel={`${textoDoBotaoWhatsApp(item)} Falar com ${item.nomeContato} no WhatsApp`}
              style={estilos.botaoContato}
            >
              <Ionicons name="logo-whatsapp" size={15} color={cores.textoSobrePrimaria} />
              <Text style={estilos.textoContato}>{textoDoBotaoWhatsApp(item)}</Text>
            </ToqueAnimado>
          )}
        </View>

        <Ionicons name="chevron-forward" size={18} color={cores.prata} />
      </ToqueAnimado>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.medio,
    padding: espaco.medio - 4,
    borderRadius: raio.grande,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  cartaoResolvido: {
    opacity: 0.55,
  },
  foto: {
    width: 88,
    height: 88,
    borderRadius: raio.pilula,
  },
  botaoContato: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    marginTop: 2,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: raio.pilula,
    backgroundColor: cores.primaria,
  },
  textoContato: {
    color: cores.textoSobrePrimaria,
    fontSize: 13,
    fontWeight: "800",
  },
  semFoto: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.fundo,
  },
  pontoDoTipo: {
    position: "absolute",
    top: 4,
    left: 4,
    width: 14,
    height: 14,
    borderRadius: raio.pilula,
    borderWidth: 2.5,
    borderColor: cores.superficie,
  },
  conteudo: {
    flex: 1,
    gap: 6,
    justifyContent: "center",
  },
  linhaDosSelos: {
    flexDirection: "row",
    gap: 6,
  },
  titulo: {
    color: cores.texto,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  linhaDoLocal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  local: {
    flex: 1,
    color: cores.textoSuave,
    fontSize: 13,
  },
});
