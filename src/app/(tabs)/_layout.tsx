import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import { cores, sombra } from "../../theme/tema";

type NomeIcone = keyof typeof Ionicons.glyphMap;

function icone(normal: NomeIcone, ativo: NomeIcone) {
  return function IconeDaAba({
    color,
    size,
    focused,
  }: {
    color: ColorValue;
    size: number;
    focused: boolean;
  }) {
    return <Ionicons name={focused ? ativo : normal} size={size} color={color as string} />;
  };
}

// O cabeçalho de cada aba é desenhado dentro da própria tela (CabecalhoDaTela),
// para subir junto com a rolagem em vez de ficar preso numa tarja fixa.
export default function LayoutDasAbas() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSuave,
        tabBarLabelStyle: { fontWeight: "700", fontSize: 12 },
        tabBarStyle: {
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
          borderTopWidth: 0,
          backgroundColor: cores.superficie,
          ...sombra.forte,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Mural", tabBarIcon: icone("search-outline", "search") }}
      />
      <Tabs.Screen
        name="mapa"
        options={{ title: "Mapa", tabBarIcon: icone("map-outline", "map") }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ title: "Perfil", tabBarIcon: icone("person-outline", "person") }}
      />
    </Tabs>
  );
}
