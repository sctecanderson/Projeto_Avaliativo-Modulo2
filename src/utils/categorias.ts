import type { Ionicons } from "@expo/vector-icons";
import type { Categoria } from "../types";

type NomeIcone = keyof typeof Ionicons.glyphMap;

// Ícone mostrado quando o item não tem foto.
export const ICONE_DA_CATEGORIA: Record<Categoria, NomeIcone> = {
  Documentos: "document-text-outline",
  Eletrônicos: "phone-portrait-outline",
  Chaves: "key-outline",
  Pets: "paw-outline",
  Roupas: "shirt-outline",
  Outros: "cube-outline",
};
