import { Image, StyleSheet } from "react-native";

const PROPORCAO_DA_LOGO = 900 / 269;

type MarcaBruscandoProps = {
  altura?: number;
};

// Logo oficial do Bruscando (fundo transparente). Aparece só no cabeçalho do Mural.
export default function MarcaBruscando({ altura = 36 }: MarcaBruscandoProps) {
  return (
    <Image
      source={require("../../assets/logo-bruscando.png")}
      accessibilityRole="header"
      accessibilityLabel="Bruscando"
      resizeMode="contain"
      style={[estilos.logo, { height: altura, width: altura * PROPORCAO_DA_LOGO }]}
    />
  );
}

const estilos = StyleSheet.create({
  logo: {
    alignSelf: "flex-start",
  },
});
