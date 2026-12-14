import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import { cores, raio } from "../theme/tema";
import { iniciais } from "../utils/usuario";
import ToqueAnimado from "./ToqueAnimado";

type AvatarProps = {
  nome: string;
  foto?: string;
  tamanho?: number;
  // Quando informado, mostra o selo de câmera e o avatar vira um botão.
  aoEditar?: () => void;
};

// Foto de perfil redonda. Sem foto, mostra as iniciais.
export default function Avatar({ nome, foto, tamanho = 72, aoEditar }: AvatarProps) {
  const medidas = { width: tamanho, height: tamanho, borderRadius: raio.pilula };

  const conteudo = (
    <View style={[estilos.moldura, medidas]}>
      {foto ? (
        <Image source={{ uri: foto }} style={medidas} accessibilityIgnoresInvertColors />
      ) : (
        <Text style={[estilos.iniciais, { fontSize: tamanho * 0.36 }]}>{iniciais(nome)}</Text>
      )}
      {aoEditar && (
        <View style={estilos.selo}>
          <Ionicons name="camera" size={14} color={cores.textoSobrePrimaria} />
        </View>
      )}
    </View>
  );

  if (!aoEditar) {
    return conteudo;
  }

  return (
    <ToqueAnimado
      onPress={aoEditar}
      vibrar
      escala={0.94}
      accessibilityRole="button"
      accessibilityLabel="Trocar a foto do perfil"
    >
      {conteudo}
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  moldura: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.9)",
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  iniciais: {
    color: cores.textoSobrePrimaria,
    fontWeight: "800",
  },
  selo: {
    position: "absolute",
    right: -4,
    bottom: -4,
    alignItems: "center",
    justifyContent: "center",
    width: 26,
    height: 26,
    borderRadius: raio.pilula,
    borderWidth: 2,
    borderColor: cores.superficie,
    backgroundColor: cores.primaria,
  },
});
