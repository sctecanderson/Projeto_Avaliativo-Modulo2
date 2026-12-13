import { StyleSheet, Text } from "react-native";
import ToqueAnimado from "./ToqueAnimado";
import { cores, espaco, raio } from "../theme/tema";

type ChipProps = {
  texto: string;
  ativo: boolean;
  onPress: () => void;
};

export default function Chip({ texto, ativo, onPress }: ChipProps) {
  return (
    <ToqueAnimado
      onPress={onPress}
      vibrar
      escala={0.94}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
      style={[estilos.chip, ativo && estilos.chipAtivo]}
    >
      <Text style={[estilos.texto, ativo && estilos.textoAtivo]}>{texto}</Text>
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  chip: {
    minHeight: 44,
    justifyContent: "center",
    paddingVertical: espaco.pequeno,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.pilula,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  chipAtivo: {
    backgroundColor: cores.primaria,
    borderColor: cores.primaria,
  },
  texto: {
    color: cores.texto,
    fontWeight: "600",
  },
  textoAtivo: {
    color: cores.textoSobrePrimaria,
  },
});
