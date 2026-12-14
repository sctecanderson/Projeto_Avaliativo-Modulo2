import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import MarcaBruscando from "../../components/MarcaBruscando";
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

export default function LayoutDasAbas() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: cores.superficie },
        headerTintColor: cores.texto,
        headerTitleAlign: "center",
        headerTitleStyle: { fontWeight: "700" },
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSuave,
        headerShadowVisible: false,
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
        options={{
          title: "Mural",
          headerTitle: () => <MarcaBruscando altura={38} />,
          headerTitleAlign: "left",
          tabBarIcon: icone("search-outline", "search"),
        }}
      />
      <Tabs.Screen
        name="mapa"
        options={{
          title: "Mapa",
          tabBarIcon: icone("map-outline", "map"),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: icone("person-outline", "person"),
        }}
      />
    </Tabs>
  );
}
