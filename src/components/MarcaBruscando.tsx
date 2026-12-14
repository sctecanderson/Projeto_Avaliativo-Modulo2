import { Image, StyleSheet } from "react-native";

const PROPORCAO_DA_LOGO = 1000 / 294;

type MarcaBruscandoProps = {
  altura?: number;
};

// Logo oficial do Bruscando (ícone + nome). Usada no cabeçalho, na
// apresentação e no login.
export default function MarcaBruscando({ altura = 40 }: MarcaBruscandoProps) {
  return (
    <Image
      source={require("../../assets/logo-bruscando.jpg")}
      accessibilityRole="header"
      accessibilityLabel="Bruscando"
      resizeMode="contain"
      style={[estilos.logo, { height: altura, width: altura * PROPORCAO_DA_LOGO }]}
    />
  );
}

const estilos = StyleSheet.create({
  logo: {
    backgroundColor: "#FFFFFF",
  },
});
