export type TipoItem = "perdido" | "achado";

export type StatusItem = "aberto" | "resolvido";

export const CATEGORIAS = [
  "Documentos",
  "Eletrônicos",
  "Chaves",
  "Pets",
  "Roupas",
  "Outros",
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

export type Coordenada = {
  latitude: number;
  longitude: number;
};

export type Item = {
  id: string;
  tipo: TipoItem;
  titulo: string;
  descricao: string;
  categoria: Categoria;
  local: string;
  coordenada: Coordenada | null;
  foto: string;
  status: StatusItem;
  criadoEm: string;
  usuarioId: string;
  nomeContato: string;
  whatsapp: string;
};

export type NovoItem = Omit<Item, "id">;

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  whatsapp: string;
  // Foto do perfil em data URL (base64). Fica no servidor, não na sessão.
  foto?: string;
};
