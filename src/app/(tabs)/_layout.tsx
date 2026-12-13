import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ColorValue } from "react-native";
import MarcaBruscando from "../../components/MarcaBruscando";
import { cores } from "../../theme/tema";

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
        headerStyle: { backgroundColor: cores.primaria },
        headerTintColor: cores.textoSobrePrimaria,
        headerTitleStyle: { fontWeight: "700" },
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSuave,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Mural",
          headerTitle: () => <MarcaBruscando />,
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
