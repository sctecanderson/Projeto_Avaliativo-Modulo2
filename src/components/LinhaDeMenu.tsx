import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { cores, espaco, raio } from "../theme/tema";
import ToqueAnimado from "./ToqueAnimado";

type NomeIcone = keyof typeof Ionicons.glyphMap;

type LinhaDeMenuProps = {
  icone: NomeIcone;
  texto: string;
  onPress: () => void;
  cor?: string;
};

// Linha de menu: ícone num círculo, texto e seta. Usada no Perfil.
export default function LinhaDeMenu({
  icone,
  texto,
  onPress,
  cor = cores.primaria,
}: LinhaDeMenuProps) {
  return (
    <ToqueAnimado
      onPress={onPress}
      vibrar
      escala={0.98}
      accessibilityRole="button"
      accessibilityLabel={texto}
      style={estilos.linha}
    >
      <View style={[estilos.circulo, { backgroundColor: `${cor}1F` }]}>
        <Ionicons name={icone} size={20} color={cor} />
      </View>
      <Text style={[estilos.texto, cor !== cores.primaria && { color: cor }]}>
        {texto}
      </Text>
      <Ionicons name="chevron-forward" size={18} color={cores.prata} />
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.medio,
    minHeight: 56,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.medio,
    backgroundColor: cores.superficie,
  },
  circulo: {
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    borderRadius: raio.pilula,
  },
  texto: {
    flex: 1,
    color: cores.texto,
    fontSize: 16,
    fontWeight: "600",
  },
});
