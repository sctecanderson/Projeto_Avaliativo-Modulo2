import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

// Endereço e chave pública do projeto ficam no .env (veja .env_example).
// A chave "anon" é feita para ir dentro do app: quem protege os dados são as
// regras de segurança (RLS) criadas em supabase/schema.sql.
const endereco = process.env.EXPO_PUBLIC_SUPABASE_URL ?? "";
const chave = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigurado = endereco !== "" && chave !== "";

export const supabase = createClient(
  supabaseConfigurado ? endereco : "https://sem-configuracao.supabase.co",
  supabaseConfigurado ? chave : "sem-chave",
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
