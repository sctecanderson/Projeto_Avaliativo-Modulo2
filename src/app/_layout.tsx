import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RedirecionarAposLogin from "../components/RedirecionarAposLogin";
import RedirecionarBoasVindas from "../components/RedirecionarBoasVindas";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import { BoasVindasProvider, useBoasVindas } from "../contexts/BoasVindasContext";
import { ItensProvider } from "../contexts/ItensContext";
import BotaoVoltar from "../components/BotaoVoltar";
import { cores } from "../theme/tema";

function Rotas() {
  const { usuario } = useAuth();
  const { jaViu } = useBoasVindas();

  return (
    <>
      <RedirecionarAposLogin />
      <RedirecionarBoasVindas />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.fundo },
          headerShadowVisible: false,
          headerTintColor: cores.texto,
          headerTitleAlign: "center",
          headerTitleStyle: { fontWeight: "800", fontSize: 17 },
          headerBackVisible: false,
          headerLeft: () => <BotaoVoltar />,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="item/[id]" options={{ title: "Detalhe" }} />

        <Stack.Protected guard={!jaViu}>
          <Stack.Screen
            name="boas-vindas"
            options={{ headerShown: false, gestureEnabled: false, animation: "fade" }}
          />
        </Stack.Protected>

        <Stack.Protected guard={!usuario}>
          <Stack.Screen
            name="login"
            options={{ presentation: "modal", title: "Entrar" }}
          />
          <Stack.Screen
            name="cadastro"
            options={{ presentation: "modal", title: "Criar conta" }}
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
      <StatusBar style="dark" />
      <BoasVindasProvider>
        <AuthProvider>
          <ItensProvider>
            <Rotas />
          </ItensProvider>
        </AuthProvider>
      </BoasVindasProvider>
    </SafeAreaProvider>
  );
}
