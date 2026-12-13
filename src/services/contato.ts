import { Alert, Linking } from "react-native";
import type { Item } from "../types";
import { montarLinkWhatsApp } from "../utils/whatsapp";

export async function abrirWhatsApp(item: Item) {
  try {
    await Linking.openURL(montarLinkWhatsApp(item));
  } catch {
    Alert.alert("WhatsApp", "Não foi possível abrir o WhatsApp.");
  }
}
