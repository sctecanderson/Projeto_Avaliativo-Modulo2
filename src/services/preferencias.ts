import * as SecureStore from "expo-secure-store";

const CHAVE_DAS_BOAS_VINDAS = "bruscando_boas_vindas_vistas";

export async function leuBoasVindas(): Promise<boolean> {
  return (await SecureStore.getItemAsync(CHAVE_DAS_BOAS_VINDAS)) === "sim";
}

export async function guardarBoasVindasVistas() {
  await SecureStore.setItemAsync(CHAVE_DAS_BOAS_VINDAS, "sim");
}

export async function esquecerBoasVindas() {
  await SecureStore.deleteItemAsync(CHAVE_DAS_BOAS_VINDAS);
}
