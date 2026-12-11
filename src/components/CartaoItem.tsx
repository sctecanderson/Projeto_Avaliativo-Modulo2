import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { cores, espaco, raio } from "../theme/tema";
import type { Item } from "../types";
import { ICONE_DA_CATEGORIA } from "../utils/categorias";

type CartaoItemProps = {
  item: Item;
  posicao: number;
  aoPressionar: (item: Item) => void;
};

const ATRASO_POR_CARTAO_MS = 60;
const ATRASO_MAXIMO_MS = 400;

export default function CartaoItem({
  item,
  posicao,
  aoPressionar,
}: CartaoItemProps) {
  const entrada = useRef(new Animated.Value(0)).current;
  const resolvido = item.status === "resolvido";
  const corDoTipo = item.tipo === "achado" ? cores.achado : cores.perdido;

  useEffect(() => {
    Animated.timing(entrada, {
      toValue: 1,
      duration: 350,
      delay: Math.min(posicao * ATRASO_POR_CARTAO_MS, ATRASO_MAXIMO_MS),
      useNativeDriver: true,
    }).start();
  }, [entrada, posicao]);

  const deslocamento = entrada.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 0],
  });

  return (
    <Animated.View
      style={{ opacity: entrada, transform: [{ translateY: deslocamento }] }}
    >
      <Pressable
        onPress={() => aoPressionar(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.tipo}: ${item.titulo}, em ${item.local}`}
        style={[estilos.cartao, resolvido && estilos.cartaoResolvido]}
      >
        {item.foto ? (
          <Image source={{ uri: item.foto }} style={estilos.foto} />
        ) : (
          <View style={[estilos.foto, estilos.semFoto]}>
            <Ionicons
              name={ICONE_DA_CATEGORIA[item.categoria]}
              size={32}
              color={cores.textoSuave}
            />
          </View>
        )}

        <View style={estilos.conteudo}>
          <View style={estilos.linhaDosSelos}>
            <View style={[estilos.selo, { backgroundColor: corDoTipo }]}>
              <Text style={estilos.textoDoSelo}>
                {item.tipo === "achado" ? "ACHADO" : "PERDIDO"}
              </Text>
            </View>
            {resolvido && (
              <View style={[estilos.selo, { backgroundColor: cores.resolvido }]}>
                <Text style={estilos.textoDoSelo}>RESOLVIDO</Text>
              </View>
            )}
          </View>

          <Text style={estilos.titulo} numberOfLines={2}>
            {item.titulo}
          </Text>
          <View style={estilos.linhaDoLocal}>
            <Ionicons name="location-outline" size={14} color={cores.textoSuave} />
            <Text style={estilos.local} numberOfLines={1}>
              {item.local}
            </Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    gap: espaco.medio,
    padding: espaco.medio,
    borderRadius: raio.medio,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  cartaoResolvido: {
    opacity: 0.55,
  },
  foto: {
    width: 84,
    height: 84,
    borderRadius: raio.pequeno,
  },
  semFoto: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: cores.fundo,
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
  selo: {
    alignSelf: "flex-start",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: raio.pilula,
  },
  textoDoSelo: {
    color: cores.textoSobrePrimaria,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  titulo: {
    color: cores.texto,
    fontSize: 16,
    fontWeight: "700",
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
