import { StyleSheet, Text, View } from "react-native";
import { cores, raio } from "../theme/tema";

type SeloProps = {
  texto: string;
  cor: string;
};

export default function Selo({ texto, cor }: SeloProps) {
  return (
    <View style={[estilos.selo, { backgroundColor: cor }]}>
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  selo: {
    alignSelf: "flex-start",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: raio.pilula,
  },
  texto: {
    color: cores.textoSobrePrimaria,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
});
