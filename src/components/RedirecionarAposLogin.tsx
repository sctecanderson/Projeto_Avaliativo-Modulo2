import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

// Fica dentro do layout raiz. Quando a pessoa termina de entrar e existe um
// destino guardado (ex.: Publicar), abre essa tela uma única vez.
export default function RedirecionarAposLogin() {
  const router = useRouter();
  const { usuario, destinoAposLogin, definirDestinoAposLogin } = useAuth();

  useEffect(() => {
    if (usuario && destinoAposLogin) {
      definirDestinoAposLogin(null);
      router.push(destinoAposLogin);
    }
  }, [usuario, destinoAposLogin, definirDestinoAposLogin, router]);

  return null;
}
