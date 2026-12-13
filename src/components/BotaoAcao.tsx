import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";
import { cores, espaco, raio } from "../theme/tema";

type NomeIcone = keyof typeof Ionicons.glyphMap;

type BotaoAcaoProps = {
  texto: string;
  onPress: () => void;
  icone?: NomeIcone;
  variante?: "principal" | "contorno" | "destaque";
  cor?: string;
};

export default function BotaoAcao({
  texto,
  onPress,
  icone,
  variante = "principal",
  cor = cores.primaria,
}: BotaoAcaoProps) {
  const contorno = variante === "contorno";
  const destaque = variante === "destaque";
  const corDoTexto = contorno
    ? cor
    : destaque
      ? cores.textoSobreDestaque
      : cores.textoSobrePrimaria;
  const corDoFundo = destaque ? cores.destaque : cor;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={texto}
      style={({ pressed }) => [
        estilos.botao,
        contorno
          ? { borderColor: cor, backgroundColor: cores.superficie }
          : { borderColor: corDoFundo, backgroundColor: corDoFundo },
        pressed && estilos.pressionado,
      ]}
    >
      {icone && <Ionicons name={icone} size={20} color={corDoTexto} />}
      <Text style={[estilos.texto, { color: corDoTexto }]}>{texto}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.pequeno,
    paddingVertical: 14,
    paddingHorizontal: espaco.grande,
    borderRadius: raio.pilula,
    borderWidth: 2,
  },
  pressionado: {
    opacity: 0.8,
  },
  texto: {
    fontSize: 16,
    fontWeight: "700",
  },
});
