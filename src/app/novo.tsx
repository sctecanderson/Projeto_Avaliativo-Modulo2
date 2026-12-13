import { StyleSheet, Text, View } from "react-native";
import { cores, espaco } from "../theme/tema";

// Tela provisória: o formulário de publicação chega na feature/publicar.
export default function Novo() {
  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Publicar</Text>
      <Text style={estilos.texto}>O formulário chega no próximo passo.</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: espaco.pequeno,
    padding: espaco.medio,
    backgroundColor: cores.fundo,
  },
  titulo: { fontSize: 22, fontWeight: "700", color: cores.texto },
  texto: { color: cores.textoSuave },
});
