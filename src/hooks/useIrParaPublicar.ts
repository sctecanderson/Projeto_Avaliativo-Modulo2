import { useRouter } from "expo-router";
import { useCallback } from "react";
import { useAuth } from "../contexts/AuthContext";

const ROTA_DE_PUBLICAR = "/novo";

// Quem está logado vai direto para Publicar. Quem não está passa pelo login
// e é levado para Publicar assim que entrar.
export function useIrParaPublicar() {
  const router = useRouter();
  const { usuario, definirDestinoAposLogin } = useAuth();

  return useCallback(() => {
    if (usuario) {
      router.push(ROTA_DE_PUBLICAR);
      return;
    }

    definirDestinoAposLogin(ROTA_DE_PUBLICAR);
    router.push("/login");
  }, [usuario, router, definirDestinoAposLogin]);
}
