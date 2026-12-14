import * as ImagePicker from "expo-image-picker";

// Foto quadrada e leve. Devolve só o endereço do arquivo no celular;
// o envio para o Supabase Storage acontece ao salvar.
const OPCOES = {
  allowsEditing: true,
  aspect: [1, 1] as [number, number],
  quality: 0.5,
  mediaTypes: ["images"] as ImagePicker.MediaType[],
};

function paraUri(resultado: ImagePicker.ImagePickerResult): string | null {
  return resultado.canceled ? null : (resultado.assets?.[0]?.uri ?? null);
}

export async function escolherDaGaleria(): Promise<string | null> {
  return paraUri(await ImagePicker.launchImageLibraryAsync(OPCOES));
}

export async function tirarComACamera(): Promise<string | null> {
  const permissao = await ImagePicker.requestCameraPermissionsAsync();

  if (!permissao.granted) {
    throw new Error("Sem permissão da câmera");
  }

  return paraUri(await ImagePicker.launchCameraAsync(OPCOES));
}

// Foto de um anúncio: só o endereço do arquivo, sem base64.
export async function escolherFotoDoItem(): Promise<string | null> {
  const resultado = await ImagePicker.launchImageLibraryAsync({
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.5,
    mediaTypes: ["images"],
  });

  return resultado.canceled ? null : (resultado.assets?.[0]?.uri ?? null);
}
