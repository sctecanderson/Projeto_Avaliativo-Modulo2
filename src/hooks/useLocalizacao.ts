import * as Location from "expo-location";
import { useCallback, useState } from "react";
import type { Coordenada } from "../types";

const AVISO_SEM_PERMISSAO =
  "Sem permissão de localização. Você ainda pode publicar sem o ponto no mapa.";
const AVISO_DE_FALHA = "Não foi possível pegar a sua localização. Tente de novo.";

export function useLocalizacao(inicial: Coordenada | null = null) {
  const [coordenada, setCoordenada] = useState<Coordenada | null>(inicial);
  const [buscando, setBuscando] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);

  const marcarLocalizacao = useCallback(async () => {
    setBuscando(true);
    setAviso(null);

    try {
      const permissao = await Location.requestForegroundPermissionsAsync();

      if (!permissao.granted) {
        setAviso(AVISO_SEM_PERMISSAO);
        return;
      }

      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoordenada({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
      });
    } catch {
      setAviso(AVISO_DE_FALHA);
    } finally {
      setBuscando(false);
    }
  }, []);

  const removerLocalizacao = useCallback(() => {
    setCoordenada(null);
    setAviso(null);
  }, []);

  return { coordenada, buscando, aviso, marcarLocalizacao, removerLocalizacao };
}
