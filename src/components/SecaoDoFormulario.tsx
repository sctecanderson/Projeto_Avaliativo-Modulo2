import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { cores, espaco, raio, sombra } from "../theme/tema";

type SecaoDoFormularioProps = {
  numero: number;
  titulo: string;
  dica?: string;
  children: ReactNode;
  // Avisa onde a seção está na rolagem (para levar a pessoa até o erro).
  aoMedir?: (posicaoY: number) => void;
};

// Cartão de um passo do formulário: número, título, dica e o conteúdo.
export default function SecaoDoFormulario({
  numero,
  titulo,
  dica,
  children,
  aoMedir,
}: SecaoDoFormularioProps) {
  return (
    <View
      style={estilos.cartao}
      onLayout={(evento) => aoMedir?.(evento.nativeEvent.layout.y)}
    >
      <View style={estilos.cabecalho}>
        <View style={estilos.numero}>
          <Text style={estilos.textoDoNumero}>{numero}</Text>
        </View>
        <View style={estilos.titulos}>
          <Text style={estilos.titulo} accessibilityRole="header">
            {titulo}
          </Text>
          {dica && <Text style={estilos.dica}>{dica}</Text>}
        </View>
      </View>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    gap: espaco.medio,
    padding: espaco.medio + 2,
    borderRadius: raio.grande,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaco.pequeno + 4,
  },
  numero: {
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    borderRadius: raio.pilula,
    backgroundColor: cores.destaque,
  },
  textoDoNumero: {
    color: cores.primariaEscura,
    fontWeight: "800",
  },
  titulos: {
    flex: 1,
  },
  titulo: {
    color: cores.texto,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  dica: {
    color: cores.textoSuave,
    fontSize: 13,
  },
});
