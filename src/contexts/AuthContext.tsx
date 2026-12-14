import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { autenticar, buscarFotoDoPerfil, salvarFotoDoPerfil } from "../services/auth";
import { apagarSessao, guardarSessao, lerSessao } from "../services/sessao";
import type { Usuario } from "../types";

type AuthContextType = {
  usuario: Usuario | null;
  carregandoSessao: boolean;
  entrar: (email: string, senha: string) => Promise<void>;
  sair: () => Promise<void>;
  // Troca a foto do perfil (data URL) ou remove com null.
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
        const salvo = await lerSessao();
        setUsuario(salvo);

        // A foto não fica na sessão: busca no servidor, se der.
        if (salvo) {
          buscarFotoDoPerfil(salvo.id)
            .then((foto) => setUsuario((atual) => (atual ? { ...atual, foto } : atual)))
            .catch(() => undefined);
        }
      } finally {
        setCarregandoSessao(false);
      }
    }

    recuperarSessao();
  }, []);

  const entrar = useCallback(async (email: string, senha: string) => {
    const logado = await autenticar(email, senha);
    await guardarSessao(logado);
    setUsuario(logado);
  }, []);

  const sair = useCallback(async () => {
    await apagarSessao();
    setUsuario(null);
  }, []);

  const atualizarFoto = useCallback(
    async (foto: string | null) => {
      if (!usuario) {
        return;
      }

      await salvarFotoDoPerfil(usuario.id, foto);
      setUsuario({ ...usuario, foto: foto ?? undefined });
    },
    [usuario],
  );

  const valor = useMemo(
    () => ({
      usuario,
      carregandoSessao,
      entrar,
      sair,
      atualizarFoto,
      destinoAposLogin,
      definirDestinoAposLogin: setDestinoAposLogin,
    }),
    [usuario, carregandoSessao, entrar, sair, atualizarFoto, destinoAposLogin],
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
