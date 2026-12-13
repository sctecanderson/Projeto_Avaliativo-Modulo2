import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { cores, espaco, raio } from "../theme/tema";

type CampoTextoProps = TextInputProps & {
  rotulo: string;
  erro?: string;
};

export default function CampoTexto({ rotulo, erro, style, ...resto }: CampoTextoProps) {
  return (
    <View style={estilos.grupo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.textoSuave}
        style={[estilos.campo, !!erro && estilos.campoComErro, style]}
        {...resto}
      />
      {!!erro && <Text style={estilos.erro}>{erro}</Text>}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: {
    gap: 6,
  },
  rotulo: {
    color: cores.texto,
    fontWeight: "700",
  },
  campo: {
    paddingVertical: 12,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.pequeno,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    color: cores.texto,
    fontSize: 16,
  },
  campoComErro: {
    borderColor: cores.erro,
  },
  erro: {
    color: cores.erro,
    fontSize: 13,
  },
});
