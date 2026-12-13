import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  esquecerBoasVindas,
  guardarBoasVindasVistas,
  leuBoasVindas,
} from "../services/preferencias";

type BoasVindasContextType = {
  carregando: boolean;
  jaViu: boolean;
  concluir: () => Promise<void>;
  rever: () => Promise<void>;
};

const BoasVindasContext = createContext<BoasVindasContextType | null>(null);

export function BoasVindasProvider({ children }: { children: ReactNode }) {
  // Começa como "já viu" para a apresentação não piscar antes de ler o aparelho.
  const [jaViu, setJaViu] = useState(true);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function lerPreferencia() {
      try {
        setJaViu(await leuBoasVindas());
      } catch {
        setJaViu(true);
      } finally {
        setCarregando(false);
      }
    }

    lerPreferencia();
  }, []);

  const concluir = useCallback(async () => {
    try {
      await guardarBoasVindasVistas();
    } catch {
      // Se não conseguir guardar, a pessoa só verá a apresentação de novo.
    }

    setJaViu(true);
  }, []);

  const rever = useCallback(async () => {
    try {
      await esquecerBoasVindas();
    } catch {
      // O estado em memória já basta para mostrar a apresentação agora.
    }

    setJaViu(false);
  }, []);

  const valor = useMemo(
    () => ({ carregando, jaViu, concluir, rever }),
    [carregando, jaViu, concluir, rever],
  );

  return (
    <BoasVindasContext.Provider value={valor}>
      {children}
    </BoasVindasContext.Provider>
  );
}

export function useBoasVindas() {
  const contexto = useContext(BoasVindasContext);

  if (!contexto) {
    throw new Error("useBoasVindas precisa estar dentro do BoasVindasProvider");
  }

  return contexto;
}
