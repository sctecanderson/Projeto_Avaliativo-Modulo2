import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RedirecionarAposLogin from "../components/RedirecionarAposLogin";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import { ItensProvider } from "../contexts/ItensContext";
import { cores } from "../theme/tema";

function Rotas() {
  const { usuario } = useAuth();

  return (
    <>
      <RedirecionarAposLogin />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.primaria },
          headerTintColor: cores.textoSobrePrimaria,
          headerTitleStyle: { fontWeight: "700" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="item/[id]" options={{ title: "Detalhe" }} />

        <Stack.Protected guard={!usuario}>
          <Stack.Screen
            name="login"
            options={{ presentation: "modal", title: "Entrar" }}
          />
        </Stack.Protected>

        <Stack.Protected guard={!!usuario}>
          <Stack.Screen
            name="novo"
            options={{ presentation: "modal", title: "Publicar" }}
          />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function LayoutRaiz() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <AuthProvider>
        <ItensProvider>
          <Rotas />
        </ItensProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
