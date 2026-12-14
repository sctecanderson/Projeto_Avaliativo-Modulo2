import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { cores, espaco, raio } from "../theme/tema";
import ToqueAnimado from "./ToqueAnimado";

type NomeIcone = keyof typeof Ionicons.glyphMap;

type CartaoDeEscolhaProps = {
  icone: NomeIcone;
  titulo: string;
  subtitulo?: string;
  cor: string;
  ativo: boolean;
  onPress: () => void;
  // "grande" para as duas escolhas principais, "compacto" para a grade de categorias.
  tamanho?: "grande" | "compacto";
};

// Cartão de escolha com ícone: uma opção do formulário (Perdi/Achei, categoria).
export default function CartaoDeEscolha({
  icone,
  titulo,
  subtitulo,
  cor,
  ativo,
  onPress,
  tamanho = "compacto",
}: CartaoDeEscolhaProps) {
  const grande = tamanho === "grande";

  return (
    <ToqueAnimado
      onPress={onPress}
      vibrar
      escala={0.96}
      estiloExterno={grande ? estilos.metade : undefined}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
      accessibilityLabel={subtitulo ? `${titulo}. ${subtitulo}` : titulo}
      style={[
        estilos.cartao,
        grande ? estilos.grande : estilos.compacto,
        ativo
          ? { borderColor: cor, backgroundColor: `${cor}14` }
          : { borderColor: cores.borda, backgroundColor: cores.fundo },
      ]}
    >
      <View
        style={[
          estilos.icone,
          grande && estilos.iconeGrande,
          { backgroundColor: ativo ? cor : `${cor}1F` },
        ]}
      >
        <Ionicons
          name={icone}
          size={grande ? 28 : 22}
          color={ativo ? cores.textoSobrePrimaria : cor}
        />
      </View>
      <Text style={[estilos.titulo, ativo && { color: cor }]} numberOfLines={1}>
        {titulo}
      </Text>
      {subtitulo && <Text style={estilos.subtitulo}>{subtitulo}</Text>}
      {ativo && (
        <View style={[estilos.marca, { backgroundColor: cor }]}>
          <Ionicons name="checkmark" size={12} color={cores.textoSobrePrimaria} />
        </View>
      )}
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    alignItems: "center",
    gap: 4,
    borderRadius: raio.medio,
    borderWidth: 2,
  },
  metade: {
    flex: 1,
  },
  grande: {
    paddingVertical: espaco.medio,
    paddingHorizontal: espaco.pequeno,
  },
  compacto: {
    width: "100%",
    paddingVertical: espaco.pequeno + 4,
    paddingHorizontal: 4,
  },
  icone: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    borderRadius: raio.pilula,
  },
  iconeGrande: {
    width: 52,
    height: 52,
  },
  titulo: {
    color: cores.texto,
    fontSize: 14,
    fontWeight: "800",
  },
  subtitulo: {
    color: cores.textoSuave,
    fontSize: 12,
    textAlign: "center",
  },
  marca: {
    position: "absolute",
    top: 6,
    right: 6,
    alignItems: "center",
    justifyContent: "center",
    width: 18,
    height: 18,
    borderRadius: raio.pilula,
  },
});
