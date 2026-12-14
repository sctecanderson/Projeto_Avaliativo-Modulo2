import { File } from "expo-file-system";

import { supabase } from "./supabase";

const PASTA_DAS_FOTOS = "fotos";

export function ehEnderecoDaWeb(foto: string): boolean {
  return foto.startsWith("http://") || foto.startsWith("https://");
}

// Envia uma foto do celular (arquivo local) para o Supabase Storage e devolve
// o endereço público dela. O parâmetro "caminho" começa pelo id de quem envia,
// que é o que as regras de segurança exigem.
export async function enviarFoto(caminho: string, uriLocal: string): Promise<string> {
  // Lê o arquivo direto do aparelho. Com fetch() o Expo Go devolvia o texto
  // "File not found", que era enviado no lugar da foto. Se a leitura falhar,
  // isto lança um erro e nada é enviado.
  const arquivo = await new File(uriLocal).arrayBuffer();

  const { error } = await supabase.storage
    .from(PASTA_DAS_FOTOS)
    .upload(caminho, arquivo, { contentType: "image/jpeg", upsert: true });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(PASTA_DAS_FOTOS).getPublicUrl(caminho);

  // O "?v=" evita mostrar a foto antiga guardada em cache quando a pessoa troca.
  return `${data.publicUrl}?v=${Date.now()}`;
}
