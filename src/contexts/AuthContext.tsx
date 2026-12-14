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
  autenticar,
  cadastrar,
  DadosDoCadastro,
  lerUsuarioLogado,
  sairDaConta,
  salvarFotoDoPerfil,
} from "../services/auth";
import { supabase } from "../services/supabase";
import type { Usuario } from "../types";

type AuthContextType = {
  usuario: Usuario | null;
  carregandoSessao: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  criarConta: (dados: DadosDoCadastro) => Promise<void>;
  sair: () => Promise<void>;
  // Troca a foto do perfil (arquivo local) ou remove com null.
  atualizarFoto: (foto: string | null) => Promise<void>;
  // Rota para abrir logo depois do login (ex.: "/novo" quando a pessoa
  // tocou em "+ Publicar" sem estar logada).
  destinoAposLogin: string | null;
  definirDestinoAposLogin: (rota: string | null) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregandoSessao, setCarregandoSessao] = useState(true);
  const [destinoAposLogin, setDestinoAposLogin] = useState<string | null>(null);

  useEffect(() => {
    async function recuperarSessao() {
      try {
        setUsuario(await lerUsuarioLogado());
      } catch {
        setUsuario(null);
      } finally {
        setCarregandoSessao(false);
      }
    }

    recuperarSessao();

    // Se a sessão acabar (ex.: sair, ou o token vencer), volta para o login.
    const { data } = supabase.auth.onAuthStateChange((evento) => {
      if (evento === "SIGNED_OUT") {
        setUsuario(null);
      }
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const entrar = useCallback(async (email: string, senha: string) => {
    setUsuario(await autenticar(email, senha));
  }, []);

  const criarConta = useCallback(async (dados: DadosDoCadastro) => {
    setUsuario(await cadastrar(dados));
  }, []);

  const sair = useCallback(async () => {
    await sairDaConta();
    setUsuario(null);
  }, []);

  const atualizarFoto = useCallback(
    async (foto: string | null) => {
      if (!usuario) {
        return;
      }

      const endereco = await salvarFotoDoPerfil(usuario.id, foto);
      setUsuario({ ...usuario, foto: endereco });
    },
    [usuario],
  );

  const valor = useMemo(
    () => ({
      usuario,
      carregandoSessao,
      entrar,
      criarConta,
      sair,
      atualizarFoto,
      destinoAposLogin,
      definirDestinoAposLogin: setDestinoAposLogin,
    }),
    [usuario, carregandoSessao, entrar, criarConta, sair, atualizarFoto, destinoAposLogin],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error("useAuth precisa estar dentro do AuthProvider");
  }

  return contexto;
}
