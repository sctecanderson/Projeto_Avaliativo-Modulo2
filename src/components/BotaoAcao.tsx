import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text } from "react-native";
import { cores, espaco, raio, sombra } from "../theme/tema";
import ToqueAnimado from "./ToqueAnimado";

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
    <ToqueAnimado
      onPress={onPress}
      vibrar
      accessibilityRole="button"
      accessibilityLabel={texto}
      style={[
        estilos.botao,
        contorno
          ? { borderColor: cor, backgroundColor: cores.superficie }
          : { borderColor: corDoFundo, backgroundColor: corDoFundo },
        !contorno && sombra.suave,
      ]}
    >
      {icone && <Ionicons name={icone} size={20} color={corDoTexto} />}
      <Text style={[estilos.texto, { color: corDoTexto }]}>{texto}</Text>
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  botao: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.pequeno,
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: espaco.grande,
    borderRadius: raio.pilula,
    borderWidth: 1.5,
  },
  texto: {
    fontSize: 16,
    fontWeight: "700",
  },
});
