import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";
import { cores, raio, sombra } from "../theme/tema";
import ToqueAnimado from "./ToqueAnimado";

type BotaoVoltarProps = {
  // Nas abas (Mapa, Perfil) o botão leva ao Mural; nas outras telas, à tela anterior.
  paraOMural?: boolean;
};

// Botão redondo de voltar, sempre no canto esquerdo.
export default function BotaoVoltar({ paraOMural = false }: BotaoVoltarProps) {
  const router = useRouter();

  function voltar() {
    if (paraOMural || !router.canGoBack()) {
      router.navigate("/");
      return;
    }

    router.back();
  }

  return (
    <ToqueAnimado
      onPress={voltar}
      vibrar
      escala={0.9}
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      style={estilos.botao}
    >
      <Ionicons name="arrow-back" size={22} color={cores.texto} />
    </ToqueAnimado>
  );
}

const estilos = StyleSheet.create({
  botao: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    borderRadius: raio.pilula,
    backgroundColor: cores.superficie,
    ...sombra.suave,
  },
});
