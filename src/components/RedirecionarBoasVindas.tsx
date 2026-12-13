import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useBoasVindas } from "../contexts/BoasVindasContext";

// Fica dentro do layout raiz: abre a apresentação na primeira vez que o app
// roda e sempre que a pessoa pedir para rever.
export default function RedirecionarBoasVindas() {
  const router = useRouter();
  const { carregando, jaViu } = useBoasVindas();

  useEffect(() => {
    if (!carregando && !jaViu) {
      router.push("/boas-vindas");
    }
  }, [carregando, jaViu, router]);

  return null;
}
