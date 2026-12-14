import * as ImagePicker from "expo-image-picker";

// Foto quadrada e leve (qualidade 0.35) para caber no json-server sem pesar.
const OPCOES = {
  allowsEditing: true,
  aspect: [1, 1] as [number, number],
  quality: 0.35,
  base64: true,
  mediaTypes: ["images"] as ImagePicker.MediaType[],
};

function paraDataUrl(resultado: ImagePicker.ImagePickerResult): string | null {
  const imagem = resultado.assets?.[0];

  if (resultado.canceled || !imagem?.base64) {
    return null;
  }

  return `data:image/jpeg;base64,${imagem.base64}`;
}

export async function escolherDaGaleria(): Promise<string | null> {
  return paraDataUrl(await ImagePicker.launchImageLibraryAsync(OPCOES));
}

export async function tirarComACamera(): Promise<string | null> {
  const permissao = await ImagePicker.requestCameraPermissionsAsync();

  if (!permissao.granted) {
    throw new Error("Sem permissão da câmera");
  }

  return paraDataUrl(await ImagePicker.launchCameraAsync(OPCOES));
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
