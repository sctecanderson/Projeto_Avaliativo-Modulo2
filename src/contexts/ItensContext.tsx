import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { lerMural, salvarMural } from "../services/cache";
import { listarItens } from "../services/itens";
import type { Item } from "../types";

type ItensContextType = {
  itens: Item[];
  carregando: boolean;
  erro: string | null;
  offline: boolean;
  recarregar: () => Promise<void>;
};

const MENSAGEM_DE_ERRO = "Não foi possível carregar o mural.";

const ItensContext = createContext<ItensContextType | null>(null);

async function lerCopiaSalva(): Promise<Item[]> {
  try {
    return await lerMural();
  } catch {
    return [];
  }
}

export function ItensProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<Item[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);

  const recarregar = useCallback(async () => {
    setCarregando(true);

    try {
      const daApi = await listarItens();
      setItens(daApi);
      setErro(null);
      setOffline(false);

      try {
        await salvarMural(daApi);
      } catch {
        // Falhar ao guardar a cópia não pode quebrar o mural que já carregou.
      }
    } catch {
      const salvos = await lerCopiaSalva();

      if (salvos.length > 0) {
        setItens(salvos);
        setErro(null);
        setOffline(true);
      } else {
        setItens([]);
        setErro(MENSAGEM_DE_ERRO);
        setOffline(false);
      }
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  const valor = useMemo(
    () => ({ itens, carregando, erro, offline, recarregar }),
    [itens, carregando, erro, offline, recarregar],
  );

  return <ItensContext.Provider value={valor}>{children}</ItensContext.Provider>;
}

export function useItens() {
  const contexto = useContext(ItensContext);

  if (!contexto) {
    throw new Error("useItens precisa estar dentro do ItensProvider");
  }

  return contexto;
}
