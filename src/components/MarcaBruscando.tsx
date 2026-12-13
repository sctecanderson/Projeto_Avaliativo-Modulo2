import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { cores } from "../theme/tema";

// Marca no cabeçalho: um alfinete amarelo e o nome do app.
export default function MarcaBruscando() {
  return (
    <View style={estilos.linha} accessibilityRole="header">
      <Ionicons name="location" size={22} color={cores.destaque} />
      <Text style={estilos.nome}>Bruscando</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  nome: {
    color: cores.textoSobrePrimaria,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
});
