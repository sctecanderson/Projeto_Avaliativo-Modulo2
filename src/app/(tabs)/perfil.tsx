import { StyleSheet, Text, View } from "react-native";
import { cores, espaco } from "../../theme/tema";

export default function Perfil() {
  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Perfil</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: espaco.medio,
    backgroundColor: cores.fundo,
  },
  titulo: { fontSize: 22, fontWeight: "700", color: cores.texto },
});
