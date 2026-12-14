import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { cores, espaco, raio } from "../theme/tema";

type NomeIcone = keyof typeof Ionicons.glyphMap;

type CampoTextoProps = TextInputProps & {
  rotulo: string;
  erro?: string;
  icone?: NomeIcone;
  // Mostra "12/50" no canto, para quem digita saber o limite.
  limite?: number;
};

export default function CampoTexto({
  rotulo,
  erro,
  icone,
  limite,
  style,
  onFocus,
  onBlur,
  ...resto
}: CampoTextoProps) {
  const [focado, setFocado] = useState(false);
  const tamanho = typeof resto.value === "string" ? resto.value.length : 0;
  const multilinha = !!resto.multiline;

  return (
    <View style={estilos.grupo}>
      <View style={estilos.linhaDoRotulo}>
        <Text style={estilos.rotulo}>{rotulo}</Text>
        {limite !== undefined && (
          <Text style={[estilos.contador, tamanho > limite && { color: cores.erro }]}>
            {tamanho}/{limite}
          </Text>
        )}
      </View>
      <View
        style={[
          estilos.caixa,
          multilinha && estilos.caixaMultilinha,
          focado && estilos.caixaFocada,
          !!erro && estilos.caixaComErro,
        ]}
      >
        {icone && (
          <Ionicons
            name={icone}
            size={20}
            color={focado ? cores.primaria : cores.textoSuave}
            style={multilinha ? estilos.iconeNoTopo : undefined}
          />
        )}
        <TextInput
          accessibilityLabel={rotulo}
          placeholderTextColor={cores.textoSuave}
          style={[estilos.campo, style]}
          onFocus={(evento) => {
            setFocado(true);
            onFocus?.(evento);
          }}
          onBlur={(evento) => {
            setFocado(false);
            onBlur?.(evento);
          }}
          {...resto}
        />
      </View>
      {!!erro && (
        <View style={estilos.linhaDoErro}>
          <Ionicons name="alert-circle" size={14} color={cores.erro} />
          <Text style={estilos.erro}>{erro}</Text>
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: {
    gap: 6,
  },
  linhaDoRotulo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rotulo: {
    color: cores.texto,
    fontWeight: "700",
  },
  contador: {
    color: cores.textoSuave,
    fontSize: 12,
    fontWeight: "600",
  },
  caixa: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno + 2,
    paddingHorizontal: espaco.medio,
    borderRadius: raio.medio,
    borderWidth: 1.5,
    borderColor: cores.borda,
    backgroundColor: cores.fundo,
  },
  caixaMultilinha: {
    alignItems: "flex-start",
  },
  caixaFocada: {
    borderColor: cores.primaria,
    backgroundColor: cores.superficie,
  },
  caixaComErro: {
    borderColor: cores.erro,
  },
  iconeNoTopo: {
    marginTop: 14,
  },
  campo: {
    flex: 1,
    paddingVertical: 13,
    color: cores.texto,
    fontSize: 16,
  },
  linhaDoErro: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  erro: {
    flex: 1,
    color: cores.erro,
    fontSize: 13,
  },
});
